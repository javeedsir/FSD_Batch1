package com.hexaware.simplyfly.controller;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/owner")
public class FlightOwnerController {

	private static final Logger logger = LogManager.getLogger(FlightOwnerController.class);
	
    @Autowired
    private FlightRepository flightRepo;
    
    @Autowired
    private BookingRepository bookingRepo;
    
    @Autowired
    private SeatRepository seatRepo;
    
    @Autowired
    private PaymentRepository paymentRepo;
    
    @Autowired
    private FeedbackRepository feedbackRepo;
    
    @Autowired
    private UserRepository userRepo;
    
    

    // 1. MONTHLY PERFORMANCE - REAL DATA from database
    @GetMapping("/monthly-performance")
    public ResponseEntity<List<Map<String, Object>>> getMonthlyPerformance(Authentication auth) {
        User owner = userRepo.findByUsername(auth.getName()).orElseThrow();
        List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
        
        List<Map<String, Object>> monthlyData = new ArrayList<>();
        LocalDateTime now = LocalDateTime.now();
        
        // Get last 6 months (including current)
        for (int i = 5; i >= 0; i--) {
            LocalDateTime monthStart = now.minusMonths(i).withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime monthEnd = monthStart.plusMonths(1);
            
            int totalBookings = 0;
            double totalRevenue = 0;
            
            // Calculate for each flight owned by this owner
            for (Flight flight : ownerFlights) {
                // Get bookings for this flight in this month
                List<Booking> bookings = bookingRepo.findByFlightFlightId(flight.getFlightId());
                for (Booking booking : bookings) {
                    if (booking.getBookingDate() != null && 
                        booking.getBookingDate().isAfter(monthStart) && 
                        booking.getBookingDate().isBefore(monthEnd)) {
                        totalBookings += booking.getNumberOfSeats();
                    }
                }
                
                // Get payments for this flight in this month
                List<Payment> allPayments = paymentRepo.findAll();
                for (Payment payment : allPayments) {
                    if (payment.getBooking() != null && 
                        payment.getBooking().getFlight() != null &&
                        payment.getBooking().getFlight().getFlightId() == flight.getFlightId() &&
                        payment.getPaymentStatus() == PaymentStatus.SUCCESS &&
                        payment.getPaymentDate() != null &&
                        payment.getPaymentDate().isAfter(monthStart) &&
                        payment.getPaymentDate().isBefore(monthEnd)) {
                        totalRevenue += payment.getAmount();
                    }
                }
            }
            
            Map<String, Object> month = new HashMap<>();
            month.put("month", monthStart.getMonth().toString().substring(0, 3));
            month.put("bookings", totalBookings);
            month.put("revenue", totalRevenue);
            monthlyData.add(month);
        }
        
        return ResponseEntity.ok(monthlyData);
    }
    
    // 2. ALERTS - REAL DATA from database
    @GetMapping("/alerts")
    public ResponseEntity<List<Map<String, Object>>> getAlerts(Authentication auth) {
        User owner = userRepo.findByUsername(auth.getName()).orElseThrow();
        List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
        
        List<Map<String, Object>> alerts = new ArrayList<>();
        
        for (Flight flight : ownerFlights) {
            // REAL seat data
            int totalSeats = seatRepo.countByFlightFlightId(flight.getFlightId());
            int bookedSeats = seatRepo.countByFlightFlightIdAndBookedTrue(flight.getFlightId());
            int availableSeats = totalSeats - bookedSeats;
            
            // Alert 1: Low seats remaining (REAL)
            if (availableSeats > 0 && availableSeats <= 15) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "warning");
                alert.put("title", "⚠️ Low Seat Alert");
                alert.put("message", flight.getFlightName() + " (" + flight.getFlightNumber() + ") has only " + availableSeats + " seats remaining out of " + totalSeats);
                alert.put("time", getTimeAgo(flight.getDepartureTime()));
                alerts.add(alert);
            }
            
            // Alert 2: Fully booked (REAL)
            if (availableSeats == 0 && totalSeats > 0) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "success");
                alert.put("title", "🎉 Fully Booked!");
                alert.put("message", flight.getFlightName() + " (" + flight.getFlightNumber() + ") is COMPLETELY BOOKED!");
                alert.put("time", getTimeAgo(flight.getDepartureTime()));
                alerts.add(alert);
            }
            
            // Alert 3: Low occupancy (REAL)
            double occupancyRate = totalSeats > 0 ? (bookedSeats * 100.0 / totalSeats) : 0;
            if (occupancyRate < 30 && totalSeats > 0 && availableSeats > 0) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "info");
                alert.put("title", "📊 Low Occupancy");
                alert.put("message", flight.getFlightName() + " has only " + Math.round(occupancyRate) + "% occupancy. " + availableSeats + " seats empty.");
                alert.put("time", getTimeAgo(flight.getDepartureTime()));
                alerts.add(alert);
            }
            
            // Alert 4: High demand (REAL) - occupancy > 80%
            if (occupancyRate > 80 && totalSeats > 0) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "success");
                alert.put("title", "🔥 High Demand!");
                alert.put("message", flight.getFlightName() + " is " + Math.round(occupancyRate) + "% full. Great performance!");
                alert.put("time", getTimeAgo(flight.getDepartureTime()));
                alerts.add(alert);
            }
            
            // Alert 5: Recent bookings in last 24 hours (REAL)
            LocalDateTime yesterday = LocalDateTime.now().minusDays(1);
            List<Booking> recentBookings = bookingRepo.findByFlightFlightId(flight.getFlightId());
            int newBookings = 0;
            for (Booking booking : recentBookings) {
                if (booking.getBookingDate() != null && booking.getBookingDate().isAfter(yesterday)) {
                    newBookings++;
                }
            }
            if (newBookings > 0) {
                Map<String, Object> alert = new HashMap<>();
                alert.put("type", "info");
                alert.put("title", "📅 New Bookings");
                alert.put("message", newBookings + " new booking(s) for " + flight.getFlightName() + " in the last 24 hours!");
                alert.put("time", "Just now");
                alerts.add(alert);
            }
        }
        
        
        // Sort alerts by priority
        alerts.sort((a, b) -> {
            String typeA = (String) a.get("type");
            String typeB = (String) b.get("type");
            if (typeA.equals("warning") && !typeB.equals("warning")) return -1;
            if (typeB.equals("warning") && !typeA.equals("warning")) return 1;
            return 0;
        });
        
        // Limit to top 5 alerts
        return ResponseEntity.ok(alerts.stream().limit(5).collect(Collectors.toList()));
    }
    
    // Helper method to format time
    private String getTimeAgo(String departureTime) {
        // Simple implementation - you can enhance this
        return "Recently";
    }
    
    // 3. EARNINGS - REAL DATA
    @GetMapping("/earnings")
    public ResponseEntity<Map<String, Object>> getEarnings(Authentication auth) {
        User owner = userRepo.findByUsername(auth.getName()).orElseThrow();
        List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
        
        double totalRevenue = 0;
        double monthlyRevenue = 0;
        double weeklyRevenue = 0;
        Map<String, Double> flightEarnings = new HashMap<>();
        
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime monthStart = now.withDayOfMonth(1).withHour(0).withMinute(0);
        LocalDateTime weekStart = now.minusDays(7);
        
        for (Flight flight : ownerFlights) {
            double flightRevenue = 0;
            List<Payment> allPayments = paymentRepo.findAll();
            
            for (Payment payment : allPayments) {
                if (payment.getBooking() != null && 
                    payment.getBooking().getFlight() != null &&
                    payment.getBooking().getFlight().getFlightId() == flight.getFlightId() &&
                    payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
                    
                    flightRevenue += payment.getAmount();
                    totalRevenue += payment.getAmount();
                    
                    if (payment.getPaymentDate() != null) {
                        if (payment.getPaymentDate().isAfter(monthStart)) {
                            monthlyRevenue += payment.getAmount();
                        }
                        if (payment.getPaymentDate().isAfter(weekStart)) {
                            weeklyRevenue += payment.getAmount();
                        }
                    }
                }
            }
            
            if (flightRevenue > 0) {
                flightEarnings.put(flight.getFlightName() + " (" + flight.getFlightNumber() + ")", flightRevenue);
            }
        }
        
        Map<String, Object> earnings = new HashMap<>();
        earnings.put("totalRevenue", totalRevenue);
        earnings.put("monthlyRevenue", monthlyRevenue);
        earnings.put("weeklyRevenue", weeklyRevenue);
        earnings.put("flightEarnings", flightEarnings);
        earnings.put("currency", "INR");
        
        return ResponseEntity.ok(earnings);
    }
    
    // 4. REVIEWS - REAL DATA from feedback table
    @GetMapping("/reviews")
    public ResponseEntity<Map<String, Object>> getReviews(Authentication auth) {
        User owner = userRepo.findByUsername(auth.getName()).orElseThrow();
        List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
        
        List<Map<String, Object>> reviews = new ArrayList<>();
        double totalRating = 0;
        int ratingCount = 0;
        Map<Integer, Integer> ratingDistribution = new HashMap<>();
        
        for (Flight flight : ownerFlights) {
            List<Booking> bookings = bookingRepo.findByFlightFlightId(flight.getFlightId());
            
            for (Booking booking : bookings) {
                List<Feedback> feedbacks = feedbackRepo.findByBookingBookingId(booking.getBookingId());
                
                for (Feedback fb : feedbacks) {
                    if (fb.getStatus() == FeedbackStatus.APPROVED) {
                        Map<String, Object> review = new HashMap<>();
                        review.put("id", fb.getFeedbackId());
                        review.put("user", fb.getUser().getUsername());
                        review.put("flight", flight.getFlightName());
                        review.put("rating", fb.getRating());
                        review.put("comment", fb.getComment());
                        review.put("date", fb.getCreatedAt());
                        reviews.add(review);
                        
                        totalRating += fb.getRating();
                        ratingCount++;
                        ratingDistribution.put(fb.getRating(), ratingDistribution.getOrDefault(fb.getRating(), 0) + 1);
                    }
                }
            }
        }
        
        double avgRating = ratingCount > 0 ? totalRating / ratingCount : 0;
        
        Map<String, Object> response = new HashMap<>();
        response.put("reviews", reviews);
        response.put("averageRating", Math.round(avgRating * 10) / 10.0);
        response.put("totalReviews", ratingCount);
        response.put("ratingDistribution", ratingDistribution);
        
        return ResponseEntity.ok(response);
    }
 // In FlightOwnerController.java - Add this method

 // Get all bookings for owner's flights
 @GetMapping("/my-flight-bookings")
 public ResponseEntity<List<Map<String, Object>>> getMyFlightBookings(Authentication auth) {
     User owner = userRepo.findByUsername(auth.getName())
             .orElseThrow(() -> new ResourceNotFoundException("User not found"));
     
     List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
     
     List<Map<String, Object>> allBookings = new ArrayList<>();
     
     for (Flight flight : ownerFlights) {
         List<Booking> bookings = bookingRepo.findByFlightFlightId(flight.getFlightId());
         
         for (Booking booking : bookings) {
             Map<String, Object> bookingInfo = new HashMap<>();
             bookingInfo.put("bookingId", booking.getBookingId());
             bookingInfo.put("bookingDate", booking.getBookingDate());
             bookingInfo.put("status", booking.getStatus().toString());
             bookingInfo.put("totalAmount", booking.getTotalAmount());
             bookingInfo.put("numberOfSeats", booking.getNumberOfSeats());
             bookingInfo.put("tripType", booking.getTripType());
             bookingInfo.put("departureDate", booking.getDepartureDate());
             bookingInfo.put("returnDate", booking.getReturnDate());
             
             // Flight info
             bookingInfo.put("flightId", flight.getFlightId());
             bookingInfo.put("flightName", flight.getFlightName());
             bookingInfo.put("flightNumber", flight.getFlightNumber());
             bookingInfo.put("origin", flight.getRoute().getOrigin());
             bookingInfo.put("destination", flight.getRoute().getDestination());
             bookingInfo.put("departureTime", flight.getDepartureTime());
             
             // User info
             bookingInfo.put("userId", booking.getUser().getUserId());
             bookingInfo.put("userName", booking.getUser().getName());
             bookingInfo.put("userUsername", booking.getUser().getUsername());
             bookingInfo.put("userEmail", booking.getUser().getEmail());
             bookingInfo.put("userPhone", booking.getUser().getPhoneNumber());
             
             // Passenger details
             List<Map<String, Object>> passengerList = new ArrayList<>();
             if (booking.getPassengerDetailsJson() != null) {
                 try {
                     ObjectMapper mapper = new ObjectMapper();
                     List<Map<String, Object>> passengers = mapper.readValue(
                             booking.getPassengerDetailsJson(),
                             new com.fasterxml.jackson.core.type.TypeReference<List<Map<String, Object>>>() {}
                     );
                     
                     for (Map<String, Object> passenger : passengers) {
                         Map<String, Object> passengerInfo = new HashMap<>();
                         passengerInfo.put("name", passenger.get("name"));
                         passengerInfo.put("age", passenger.get("age"));
                         passengerInfo.put("type", passenger.get("type"));
                         passengerInfo.put("travelClass", passenger.get("travelClass"));
                         passengerInfo.put("seatNumber", passenger.get("seatId"));
                         passengerInfo.put("returnSeatNumber", passenger.get("returnSeatId"));
                         passengerList.add(passengerInfo);
                     }
                 } catch (Exception e) {
                     logger.error("Error parsing passenger details", e);
                 }
             }
             bookingInfo.put("passengers", passengerList);
             
             // Get seats
             List<String> seatNumbers = booking.getSeats().stream()
                     .map(Seat::getSeatNumber)
                     .collect(Collectors.toList());
             bookingInfo.put("seatNumbers", seatNumbers);
             
             allBookings.add(bookingInfo);
         }
     }
     
     logger.info("Owner {} retrieved {} bookings for their flights", owner.getUsername(), allBookings.size());
     return ResponseEntity.ok(allBookings);
 }
//Get booking statistics for owner's flights
 @GetMapping("/my-flight-stats")
 public ResponseEntity<Map<String, Object>> getMyFlightStats(Authentication auth) {
     User owner = userRepo.findByUsername(auth.getName())
             .orElseThrow(() -> new ResourceNotFoundException("User not found"));
     
     List<Flight> ownerFlights = flightRepo.findByOwnerUsername(owner.getUsername());
     
     int totalBookings = 0;
     int confirmedBookings = 0;
     int pendingBookings = 0;
     int cancelledBookings = 0;
     double totalRevenue = 0;
     int totalPassengers = 0;
     
     // Use simple lists instead of maps to avoid issues
     List<String> flightBookingList = new ArrayList<>();
     List<String> routeBookingList = new ArrayList<>();
     
     for (Flight flight : ownerFlights) {
         List<Booking> bookings = bookingRepo.findByFlightFlightId(flight.getFlightId());
         int flightBookingCount = 0;
         
         for (Booking booking : bookings) {
             flightBookingCount++;
             totalBookings++;
             totalPassengers += booking.getNumberOfSeats();
             totalRevenue += booking.getTotalAmount();
             
             switch (booking.getStatus()) {
                 case CONFIRMED:
                     confirmedBookings++;
                     break;
                 case PENDING:
                     pendingBookings++;
                     break;
                 case CANCELLED:
                     cancelledBookings++;
                     break;
             }
         }
         
         if (flightBookingCount > 0) {
             flightBookingList.add(flight.getFlightName() + " (" + flight.getFlightNumber() + "): " + flightBookingCount);
         }
         
         String route = flight.getRoute().getOrigin() + " → " + flight.getRoute().getDestination();
         routeBookingList.add(route);
     }
     
     Map<String, Object> stats = new HashMap<>();
     stats.put("totalBookings", totalBookings);
     stats.put("confirmedBookings", confirmedBookings);
     stats.put("pendingBookings", pendingBookings);
     stats.put("cancelledBookings", cancelledBookings);
     stats.put("totalRevenue", totalRevenue);
     stats.put("totalPassengers", totalPassengers);
     stats.put("totalFlights", ownerFlights.size());
     stats.put("flightBookingsList", flightBookingList);
     stats.put("routeBookingsList", routeBookingList);
     
     return ResponseEntity.ok(stats);
 }
}