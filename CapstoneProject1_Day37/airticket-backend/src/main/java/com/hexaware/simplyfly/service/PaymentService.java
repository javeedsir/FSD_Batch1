package com.hexaware.simplyfly.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hexaware.simplyfly.dto.request.PassengerInput;
import com.hexaware.simplyfly.exception.BusinessException;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

@Service
public class PaymentService {

    @Autowired private PaymentRepository repo;
    @Autowired private BookingRepository bookingRepo;
    @Autowired private TicketRepository ticketRepo;
    @Autowired private FlightRepository flightRepo;
    

    // STEP 1 → CREATE PAYMENT (PENDING)
    @Transactional
    public Payment createPayment(int bookingId, String paymentMode) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BusinessException("Cannot pay for cancelled booking");
        }

        // Check if payment already exists
        List<Payment> existingPayments = repo.findByBookingBookingId(bookingId);
        
        // If payment exists and is PENDING, return it
        for (Payment existing : existingPayments) {
            if (existing.getPaymentStatus() == PaymentStatus.PENDING) {
                System.out.println("Returning existing PENDING payment for booking: " + bookingId);
                return existing;
            }
            if (existing.getPaymentStatus() == PaymentStatus.SUCCESS) {
                throw new BusinessException("Payment already completed for this booking");
            }
        }

        // Create new payment
        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(booking.getTotalAmount());
        payment.setPaymentMode(PaymentMode.valueOf(paymentMode.toUpperCase()));
        payment.setPaymentStatus(PaymentStatus.PENDING);
        payment.setPaymentDate(LocalDateTime.now());

        System.out.println("Creating new payment for booking: " + bookingId);
        return repo.save(payment);
    }
    
    public List<Payment> getAllPayments() {
        return repo.findAll();
    }
    
    // STEP 2 → COMPLETE PAYMENT - FIXED VERSION
    @Transactional
    public Payment completePayment(int paymentId) {
        System.out.println("=== COMPLETING PAYMENT ===");
        System.out.println("Payment ID: " + paymentId);
        
        Payment payment = repo.findById(paymentId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found with ID: " + paymentId));

        System.out.println("Found payment: " + payment);
        System.out.println("Current status: " + payment.getPaymentStatus());

        if (payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
            throw new BusinessException("Payment already completed");
        }

        Booking booking = payment.getBooking();
        System.out.println("Booking ID: " + booking.getBookingId());
        System.out.println("Booking status before: " + booking.getStatus());

        // Mark payment as SUCCESS
        payment.setPaymentStatus(PaymentStatus.SUCCESS);
        System.out.println("Payment status updated to SUCCESS");

        // Confirm booking
        booking.setStatus(BookingStatus.CONFIRMED);
        bookingRepo.save(booking);
        System.out.println("Booking status updated to CONFIRMED");

        // Generate tickets
        generateTickets(booking);
        System.out.println("Tickets generated");

        Payment saved = repo.save(payment);
        System.out.println("Payment saved: " + saved);
        System.out.println("=== PAYMENT COMPLETED ===");
        
        return saved;
    }

    // CLEAN METHOD (separate logic)
    private void generateTickets(Booking booking) {
        System.out.println("Generating tickets for booking: " + booking.getBookingId());
        
        ObjectMapper mapper = new ObjectMapper();
        List<Ticket> tickets = new ArrayList<>();

        try {
            // Parse passenger details
            List<Map<String, Object>> passengers = mapper.readValue(
                    booking.getPassengerDetailsJson(),
                    new com.fasterxml.jackson.core.type.TypeReference<List<Map<String, Object>>>() {}
            );

            // Get departure flight details
            Flight departureFlight = booking.getFlight();
            
            // Get return flight details for round trip
            Flight returnFlight = null;
            if ("ROUND_TRIP".equals(booking.getTripType()) && booking.getReturnFlightId() != null) {
                returnFlight = flightRepo.findById(booking.getReturnFlightId()).orElse(null);
            }

            for (Map<String, Object> p : passengers) {
                String passengerName = (String) p.get("name");
                Integer passengerAge = p.get("age") != null ? ((Number) p.get("age")).intValue() : 25;
                
                // Get departure seat number
                String departureSeat = (String) p.get("seatId");
                if (departureSeat == null) departureSeat = (String) p.get("seatNumber");
                
                // ✅ Generate DEPARTURE ticket
                Ticket departureTicket = new Ticket();
                departureTicket.setBooking(booking);
                departureTicket.setGeneratedAt(LocalDateTime.now());
                departureTicket.setTicketNumber("TKT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
                departureTicket.setFlightName(departureFlight.getFlightName());
                departureTicket.setFlightNumber(departureFlight.getFlightNumber());
                departureTicket.setPassengerName(passengerName);
                departureTicket.setPassengerAge(passengerAge);
                departureTicket.setSeatNumber(departureSeat != null ? departureSeat : "TBD");
                departureTicket.setStatus(TicketStatus.ACTIVE);
                tickets.add(departureTicket);
                System.out.println("✅ Generated DEPARTURE ticket for: " + passengerName + " - Seat: " + departureSeat);
                
                // ✅ Generate RETURN ticket for round trip
                if ("ROUND_TRIP".equals(booking.getTripType()) && returnFlight != null) {
                    String returnSeat = (String) p.get("returnSeatId");
                    if (returnSeat == null) returnSeat = (String) p.get("returnSeatNumber");
                    
                    if (returnSeat != null && !returnSeat.isEmpty()) {
                        Ticket returnTicket = new Ticket();
                        returnTicket.setBooking(booking);
                        returnTicket.setGeneratedAt(LocalDateTime.now());
                        returnTicket.setTicketNumber("TKT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
                        returnTicket.setFlightName(returnFlight.getFlightName());
                        returnTicket.setFlightNumber(returnFlight.getFlightNumber());
                        returnTicket.setPassengerName(passengerName);
                        returnTicket.setPassengerAge(passengerAge);
                        returnTicket.setSeatNumber(returnSeat);
                        returnTicket.setStatus(TicketStatus.ACTIVE);
                        tickets.add(returnTicket);
                        System.out.println("✅ Generated RETURN ticket for: " + passengerName + " - Seat: " + returnSeat);
                    } else {
                        System.out.println("⚠️ WARNING: No return seat found for " + passengerName);
                    }
                }
            }

            ticketRepo.saveAll(tickets);
            System.out.println("✅ Total tickets generated: " + tickets.size());

        } catch (Exception e) {
            System.err.println("Error generating tickets: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Error generating tickets: " + e.getMessage());
        }
    }
}