package com.hexaware.simplyfly.service;

import java.time.LocalDate;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hexaware.simplyfly.dto.request.BookingRequest;
import com.hexaware.simplyfly.dto.request.PassengerInput;
import com.hexaware.simplyfly.dto.request.UpdateBookingRequest;
import com.hexaware.simplyfly.exception.BusinessException;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

@Service
public class BookingService {
	
	private static final Logger logger = LogManager.getLogger(BookingService.class);
	
    @Autowired private BookingRepository bookingRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private SeatRepository seatRepo;
    @Autowired private TicketRepository ticketRepo;
    @Autowired private PaymentRepository paymentRepo;
    @Autowired private FlightRepository flightRepo;

    public List<Booking> getAll() {
        return bookingRepo.findAll();
    }

    public List<Booking> getMyBookings(String username) {
        return bookingRepo.findByUserUsername(username);
    }

    public Booking getById(int id) {
        return bookingRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
    }

    // ================== BOOK ==================
    @Transactional
    public Booking bookSeats(String username, BookingRequest request) {
    	
    	logger.info("=== BOOKING REQUEST STARTED ===");
        logger.info("User: {}, Flight ID: {}, Trip Type: {}", username, request.getFlightId(), request.getTripType());
        
        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        logger.debug("User found: {}", user.getUsername());
        
        Flight flight = flightRepo.findById(request.getFlightId())
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));
        
        logger.debug("Flight found: {} ({})", flight.getFlightName(), flight.getFlightNumber());

        if (request.getPassengers() == null || request.getPassengers().isEmpty()) {
            throw new BusinessException("Passengers required");
        }

        String tripType = request.getTripType() != null ? request.getTripType() : "ONE_WAY";
        
        LocalDate departureDate = request.getDepartureDate();
        if (departureDate == null) {
            departureDate = LocalDate.now();
        }

        // Collect seat numbers (strings like "A1", "B2")
        List<String> seatNumbers = new ArrayList<>();
        for (PassengerInput p : request.getPassengers()) {
            if (p.getSeatId() != null && !p.getSeatId().isEmpty()) {
                seatNumbers.add(p.getSeatId());
            }
        }

        if (seatNumbers.isEmpty()) {
        	logger.warn("No seats selected for booking by user: {}", username);
            throw new BusinessException("No seats selected");
        }

        // Check for duplicate seat numbers
        Set<String> uniqueSeatNumbers = new HashSet<>(seatNumbers);
        if (uniqueSeatNumbers.size() != seatNumbers.size()) {
            throw new BusinessException("Duplicate seats selected");
        }

        // Get seats by flight and seat number
        List<Seat> seats = new ArrayList<>();
        for (String seatNumber : seatNumbers) {
            // Trim and uppercase to avoid formatting issues
            String cleanSeatNumber = seatNumber.trim().toUpperCase();
            
            Seat seat = seatRepo.findByFlightFlightIdAndSeatNumber(flight.getFlightId(), cleanSeatNumber);
            
            // If not found, try to find by seat number only (fallback)
            if (seat == null) {
                System.out.println("Seat " + cleanSeatNumber + " not found, trying fallback...");
                seat = seatRepo.findSeatByNumberAndFlight(flight.getFlightId(), cleanSeatNumber);
            }
            
            if (seat == null) {
                // Print all available seats for debugging
                List<Seat> allSeats = seatRepo.findByFlightFlightId(flight.getFlightId());
                System.out.println("Available seats for flight " + flight.getFlightId() + ":");
                for (Seat s : allSeats) {
                    System.out.println("  - " + s.getSeatNumber());
                }
                throw new BusinessException("Seat " + cleanSeatNumber + " not found for this flight. Available seats: " + 
                    allSeats.stream().map(Seat::getSeatNumber).collect(Collectors.joining(", ")));
            }
            seats.add(seat);
        }

        // Lock seats for update
        List<Integer> seatIds = seats.stream().map(Seat::getSeatId).collect(Collectors.toList());
        List<Seat> lockedSeats = seatRepo.findSeatsForUpdate(seatIds);

        if (request.getPassengers().size() != lockedSeats.size()) {
            throw new BusinessException("Passenger count must match seat count");
        }

        // Validate and book seats
        List<Seat> bookedSeats = new ArrayList<>();
        for (int i = 0; i < lockedSeats.size(); i++) {
            Seat seat = lockedSeats.get(i);
            PassengerInput passenger = request.getPassengers().get(i);
            
            if (seat.isBooked()) {
                throw new BusinessException("Seat already booked: " + seat.getSeatNumber());
            }
            if (seat.getFlight().getFlightId() != flight.getFlightId()) {
                throw new BusinessException("Invalid seat for passenger " + (i + 1));
            }
            
            seat.setBooked(true);
            bookedSeats.add(seat);
        }
        
        seatRepo.saveAll(bookedSeats);
        logger.info("{} seats booked successfully for flight: {}", bookedSeats.size(), flight.getFlightName());

     // Build passenger details JSON
        List<Map<String, Object>> passengerDetailsList = new ArrayList<>();
        for (int i = 0; i < request.getPassengers().size(); i++) {
            PassengerInput passenger = request.getPassengers().get(i);
            Seat departureSeat = lockedSeats.get(i);
            
            Map<String, Object> passengerDetail = new HashMap<>();
            passengerDetail.put("name", passenger.getName());
            passengerDetail.put("age", passenger.getAge());
            passengerDetail.put("type", passenger.getType().toString());
            passengerDetail.put("travelClass", passenger.getTravelClass().toString());
            passengerDetail.put("seatId", departureSeat.getSeatNumber());
            passengerDetail.put("seatNumber", departureSeat.getSeatNumber());
            
            // ✅ IMPORTANT: Add return seat for round trip
            if ("ROUND_TRIP".equals(tripType)) {
                String returnSeatId = passenger.getReturnSeatId();
                if (returnSeatId != null && !returnSeatId.isEmpty()) {
                    passengerDetail.put("returnSeatId", returnSeatId);
                    passengerDetail.put("returnSeatNumber", returnSeatId);
                    System.out.println("✅ Adding return seat: " + returnSeatId + " for " + passenger.getName());
                } else {
                    System.out.println("⚠️ WARNING: No return seat found for " + passenger.getName());
                }
            }
            
            passengerDetailsList.add(passengerDetail);
        }

        // Calculate total amount
        double total = 0;
        for (PassengerInput passenger : request.getPassengers()) {
            double price = calculatePriceForPassenger(flight, passenger);
            total += price;
        }

        if ("ROUND_TRIP".equals(tripType)) {
            total = total * 0.95;
        }

        // Create booking
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setFlight(flight);
        booking.setSeats(bookedSeats);
        booking.setNumberOfSeats(request.getPassengers().size());
        booking.setTripType(tripType);
        booking.setDepartureDate(departureDate);
        booking.setTotalAmount(total);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(BookingStatus.PENDING);
        
        if ("ROUND_TRIP".equals(tripType) && request.getReturnDate() != null) {
            booking.setReturnDate(request.getReturnDate());
            if (request.getReturnFlightId() > 0) {
                booking.setReturnFlightId(request.getReturnFlightId());
            }
        }

        try {
            ObjectMapper mapper = new ObjectMapper();
            booking.setPassengerDetailsJson(mapper.writeValueAsString(passengerDetailsList));
        } catch (Exception e) {
        	logger.error("Error booking seats for user: {}", username, e);
            throw new RuntimeException("Error saving passenger data: " + e.getMessage());
        }

        Booking saved = bookingRepo.save(booking);
        logger.info("Booking created successfully with ID: {}, Total Amount: ₹{}", saved.getBookingId(), saved.getTotalAmount());
        updateAvailableSeats(flight);

        return saved;
    }

    private double calculatePriceForPassenger(Flight flight, PassengerInput passenger) {
        TravelClass travelClass = passenger.getTravelClass() != null 
                ? passenger.getTravelClass() 
                : TravelClass.ECONOMY;
        
        double price;
        switch (travelClass) {
            case BUSINESS:
                price = flight.getBusinessFare();
                break;
            case FIRST_CLASS:
                price = flight.getFirstClassFare();
                break;
            case PREMIUM_ECONOMY:
                price = flight.getPremiumFare();
                break;
            default:
                price = flight.getEconomyFare();
        }
        
        if (passenger.getType() == PassengerType.CHILD) {
            price *= 0.75;
        }
        if (passenger.getType() == PassengerType.INFANT) {
            price *= 0.10;
        }
        return price;
    }

    // ================== UPDATE ==================
    @Transactional
    public Booking updateBookingSeats(String username, UpdateBookingRequest request) {
        
        logger.info("=== UPDATE BOOKING SEATS ===");
        logger.info("User: {}, Booking ID: {}", username, request.getBookingId());
        
        Booking booking = bookingRepo.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        
        logger.debug("Current seats: {}", booking.getSeats().stream().map(Seat::getSeatNumber).collect(Collectors.toList()));
        
        if (!booking.getUser().getUsername().equals(username)) {
            throw new BusinessException("Not allowed");
        }

        if (booking.getStatus() == BookingStatus.CONFIRMED) {
            throw new BusinessException("Cannot update after payment");
        }

        if (request.getPassengers() == null || request.getPassengers().isEmpty()) {
            throw new BusinessException("Passengers required");
        }

        // Release old seats
        for (Seat seat : booking.getSeats()) {
            seat.setBooked(false);
        }
        seatRepo.saveAll(booking.getSeats());

        // Get new seat numbers
        List<String> seatNumbers = new ArrayList<>();
        for (PassengerInput p : request.getPassengers()) {
            if (p.getSeatId() != null && !p.getSeatId().isEmpty()) {
                seatNumbers.add(p.getSeatId());
            }
        }

        Set<String> uniqueSeats = new HashSet<>(seatNumbers);
        if (uniqueSeats.size() != seatNumbers.size()) {
            throw new BusinessException("Duplicate seats selected");
        }

        // Get new seats by flight and seat number
        List<Seat> newSeats = new ArrayList<>();
        for (String seatNumber : seatNumbers) {
            Seat seat = seatRepo.findByFlightFlightIdAndSeatNumber(booking.getFlight().getFlightId(), seatNumber);
            if (seat == null) {
                throw new BusinessException("Seat " + seatNumber + " not found");
            }
            newSeats.add(seat);
        }

        // Lock and validate new seats
        List<Integer> newSeatIds = newSeats.stream().map(Seat::getSeatId).collect(Collectors.toList());
        List<Seat> lockedNewSeats = seatRepo.findSeatsForUpdate(newSeatIds);

        if (request.getPassengers().size() != lockedNewSeats.size()) {
            throw new BusinessException("Passenger count must match seat count");
        }

        for (Seat seat : lockedNewSeats) {
            if (seat.isBooked()) {
                throw new BusinessException("Seat already booked: " + seat.getSeatNumber());
            }
            if (seat.getFlight().getFlightId() != booking.getFlight().getFlightId()) {
                throw new BusinessException("Invalid seat for route");
            }
        }

        // Book new seats
        for (Seat seat : lockedNewSeats) {
            seat.setBooked(true);
        }
        seatRepo.saveAll(lockedNewSeats);

        booking.setSeats(lockedNewSeats);
        booking.setNumberOfSeats(lockedNewSeats.size());

        // ✅ FIXED: Calculate new total using FLIGHT fares (not Route)
        double total = 0;
        Flight flight = booking.getFlight();
        
        for (PassengerInput p : request.getPassengers()) {
            if (p.getType() == null) {
                throw new BusinessException("Passenger type required");
            }

            TravelClass travelClass = p.getTravelClass() != null ? p.getTravelClass() : TravelClass.ECONOMY;
            double price;
            switch (travelClass) {
                case BUSINESS:
                    price = flight.getBusinessFare();  // Now from Flight
                    break;
                case FIRST_CLASS:
                    price = flight.getFirstClassFare();  // Now from Flight
                    break;
                case PREMIUM_ECONOMY:
                    price = flight.getPremiumFare();  // Now from Flight
                    break;
                default:
                    price = flight.getEconomyFare();  // Now from Flight
            }

            if (p.getType() == PassengerType.CHILD) price *= 0.75;
            if (p.getType() == PassengerType.INFANT) price *= 0.10;
            total += price;
        }

        booking.setTotalAmount(total);

        try {
            ObjectMapper mapper = new ObjectMapper();
            booking.setPassengerDetailsJson(mapper.writeValueAsString(request.getPassengers()));
        } catch (Exception e) {
            throw new RuntimeException("Error updating passenger data");
        }

        Booking saved = bookingRepo.save(booking);
        updateAvailableSeats(booking.getFlight());
        logger.info("Booking seats updated successfully for Booking ID: {}", saved.getBookingId());
        
        return saved;
    }

    // ================== CANCEL ==================
    @Transactional
    public String cancelTicket(int bookingId, String username) {
    	
    	logger.info("=== CANCEL BOOKING ===");
        logger.info("User: {}, Booking ID: {}", username, bookingId);
        
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        
        logger.debug("Booking status before cancel: {}", booking.getStatus());

        if (!booking.getUser().getUsername().equals(username)) {
            throw new BusinessException("Not allowed to cancel this booking");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BusinessException("Already cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);

        // Release seats
        for (Seat seat : booking.getSeats()) {
            seat.setBooked(false);
            seatRepo.save(seat);
        }

        // Refund payment
        List<Payment> payments = paymentRepo.findByBookingBookingId(bookingId);
        for (Payment payment : payments) {
            payment.setPaymentStatus(PaymentStatus.REFUNDED);
            paymentRepo.save(payment);
        }

        // Cancel tickets
        List<Ticket> tickets = ticketRepo.findAllByBookingBookingId(bookingId);
        for (Ticket ticket : tickets) {
            ticket.setStatus(TicketStatus.CANCELLED);
        }
        ticketRepo.saveAll(tickets);

        updateAvailableSeats(booking.getFlight());
        booking.getSeats().clear();
        bookingRepo.save(booking);
        
        logger.info("Booking {} cancelled successfully by user: {}", bookingId, username);
        
        return "Booking cancelled successfully";
    }

    // ================== DELETE ==================
    public String delete(int id) {
    	
    	logger.info("=== DELETE BOOKING ===");
        logger.info("Deleting booking ID: {}", id);
        
        Booking booking = bookingRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        logger.debug("Booking found: {}, User: {}", booking.getBookingId(), booking.getUser().getUsername());
        
        List<Ticket> tickets = ticketRepo.findAllByBookingBookingId(id);
        ticketRepo.deleteAll(tickets);

        List<Payment> payments = paymentRepo.findByBookingBookingId(id);
        paymentRepo.deleteAll(payments);

        bookingRepo.delete(booking);
        logger.info("Booking {} deleted successfully", id);
        return "Booking deleted successfully";
    }

    // ================== AVAILABLE SEATS FIX ==================
    private void updateAvailableSeats(Flight flight) {
        int bookedSeats = seatRepo.countByFlightFlightIdAndBookedTrue(flight.getFlightId());
        int totalSeats = seatRepo.countByFlightFlightId(flight.getFlightId());
        flight.setNumberOfSeats(totalSeats - bookedSeats);
        flightRepo.save(flight);
    }
}