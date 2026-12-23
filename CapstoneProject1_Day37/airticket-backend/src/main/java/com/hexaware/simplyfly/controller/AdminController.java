package com.hexaware.simplyfly.controller;


import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.model.Booking;
import com.hexaware.simplyfly.model.BookingStatus;
import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.model.Payment;
import com.hexaware.simplyfly.model.PaymentStatus;
import com.hexaware.simplyfly.model.RoleRequest;
import com.hexaware.simplyfly.repository.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/admin")
public class AdminController {

	 @Autowired private UserRepository userRepo;
	    @Autowired private FlightRepository flightRepo;
	    @Autowired private RouteRepository routeRepo;
	    @Autowired private BookingRepository bookingRepo;
	    @Autowired private PaymentRepository paymentRepo;
	    @Autowired private RoleRequestRepository requestRepo;
	    @Autowired private TicketRepository ticketRepo;

	    // Existing stats endpoint (modified for real revenue)
	    @GetMapping("/stats")
	    public Map<String, Object> getStats() {
	        Map<String, Object> stats = new HashMap<>();
	        
	        stats.put("users", userRepo.findAll().size());
	        stats.put("flights", flightRepo.findAll().size());
	        stats.put("routes", routeRepo.findAll().size());
	        stats.put("bookings", bookingRepo.findAll().size());
	        
	        // REAL revenue - only SUCCESS payments
	        List<Payment> payments = paymentRepo.findAll();
	        double totalRevenue = payments.stream()
	            .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS)
	            .mapToDouble(Payment::getAmount)
	            .sum();
	        stats.put("revenue", totalRevenue);
	        
	        // Pending requests
	        List<RoleRequest> requests = requestRepo.findAll();
	        long pendingCount = requests.stream()
	            .filter(r -> r.getStatus().equalsIgnoreCase("PENDING"))
	            .count();
	        stats.put("pendingRequests", pendingCount);
	        
	        return stats;
	    }

	    // NEW: Monthly booking trends (real data)
	    @GetMapping("/dashboard/monthly-bookings")
	    public ResponseEntity<List<Map<String, Object>>> getMonthlyBookings() {
	        List<Map<String, Object>> monthlyData = new ArrayList<>();
	        
	        LocalDateTime now = LocalDateTime.now();
	        
	        for (int i = 5; i >= 0; i--) {
	            LocalDateTime start = now.minusMonths(i).withDayOfMonth(1).withHour(0).withMinute(0);
	            LocalDateTime end = start.plusMonths(1);
	            
	            int bookingsCount = bookingRepo.findAll().stream()
	                .filter(b -> b.getBookingDate() != null && 
	                             b.getBookingDate().isAfter(start) && 
	                             b.getBookingDate().isBefore(end))
	                .collect(Collectors.toList())
	                .size();
	            
	            double revenue = paymentRepo.findAll().stream()
	                .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS &&
	                             p.getPaymentDate() != null &&
	                             p.getPaymentDate().isAfter(start) &&
	                             p.getPaymentDate().isBefore(end))
	                .mapToDouble(Payment::getAmount)
	                .sum();
	            
	            Map<String, Object> month = new HashMap<>();
	            month.put("month", start.getMonth().toString().substring(0, 3));
	            month.put("bookings", bookingsCount);
	            month.put("revenue", revenue);
	            monthlyData.add(month);
	        }
	        
	        return ResponseEntity.ok(monthlyData);
	    }

	    // NEW: Popular routes (real data)
	    @GetMapping("/dashboard/popular-routes")
	    public ResponseEntity<List<Map<String, Object>>> getPopularRoutes() {
	        List<Map<String, Object>> routeStats = new ArrayList<>();
	        
	        List<Booking> bookings = bookingRepo.findAll();
	        
	        Map<String, Integer> routeBookings = new HashMap<>();
	        Map<String, Double> routeRevenue = new HashMap<>();
	        
	        for (Booking booking : bookings) {
	            if (booking.getFlight() != null && booking.getFlight().getRoute() != null) {
	                String routeName = booking.getFlight().getRoute().getOrigin() + " → " + 
	                                  booking.getFlight().getRoute().getDestination();
	                
	                routeBookings.put(routeName, routeBookings.getOrDefault(routeName, 0) + booking.getNumberOfSeats());
	                routeRevenue.put(routeName, routeRevenue.getOrDefault(routeName, 0.0) + booking.getTotalAmount());
	            }
	        }
	        
	        // Sort by bookings and get top 5
	        routeBookings.entrySet().stream()
	            .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
	            .limit(5)
	            .forEach(entry -> {
	                Map<String, Object> route = new HashMap<>();
	                route.put("route", entry.getKey());
	                route.put("bookings", entry.getValue());
	                route.put("revenue", routeRevenue.getOrDefault(entry.getKey(), 0.0));
	                routeStats.add(route);
	            });
	        
	        return ResponseEntity.ok(routeStats);
	    }

	    // NEW: Recent bookings with details
	    @GetMapping("/dashboard/recent-bookings")
	    public ResponseEntity<List<Map<String, Object>>> getRecentBookings(@RequestParam(defaultValue = "5") int limit) {
	        List<Booking> bookings = bookingRepo.findAll().stream()
	            .sorted((b1, b2) -> b2.getBookingDate().compareTo(b1.getBookingDate()))
	            .limit(limit)
	            .collect(Collectors.toList());
	        
	        List<Map<String, Object>> recentBookings = new ArrayList<>();
	        
	        for (Booking booking : bookings) {
	            Map<String, Object> b = new HashMap<>();
	            b.put("bookingId", booking.getBookingId());
	            b.put("user", booking.getUser() != null ? booking.getUser().getUsername() : "N/A");
	            b.put("flight", booking.getFlight() != null ? booking.getFlight().getFlightName() : "N/A");
	            b.put("totalAmount", booking.getTotalAmount());
	            b.put("status", booking.getStatus().toString());
	            b.put("bookingDate", booking.getBookingDate());
	            recentBookings.add(b);
	        }
	        
	        return ResponseEntity.ok(recentBookings);
	    }

	    // NEW: Customer feedback/ratings (from bookings/tickets)
	    @GetMapping("/dashboard/feedback")
	    public ResponseEntity<List<Map<String, Object>>> getCustomerFeedback() {
	        // You'll need to add a Feedback entity and repository
	        // For now, using booking data as placeholder
	        List<Booking> bookings = bookingRepo.findAll().stream()
	            .sorted((b1, b2) -> b2.getBookingDate().compareTo(b1.getBookingDate()))
	            .limit(10)
	            .collect(Collectors.toList());
	        
	        List<Map<String, Object>> feedbacks = new ArrayList<>();
	        
	        for (Booking booking : bookings) {
	            Map<String, Object> feedback = new HashMap<>();
	            feedback.put("id", booking.getBookingId());
	            feedback.put("user", booking.getUser() != null ? booking.getUser().getUsername() : "Guest");
	            // Random rating for demo (replace with actual rating from feedback table)
	            feedback.put("rating", 3 + (int)(Math.random() * 3));
	            feedback.put("comment", "Flight was " + (booking.getStatus() == BookingStatus.CONFIRMED ? "good" : "cancelled"));
	            feedback.put("date", booking.getBookingDate());
	            feedbacks.add(feedback);
	        }
	        
	        return ResponseEntity.ok(feedbacks);
	    }

	    // NEW: Occupancy rate
	    @GetMapping("/dashboard/occupancy")
	    public ResponseEntity<Map<String, Object>> getOccupancyRate() {
	        List<Flight> flights = flightRepo.findAll();
	        int totalSeats = 0;
	        int bookedSeats = 0;
	        
	        // You'll need SeatRepository with count methods
	        // For now, calculate from bookings
	        
	        List<Booking> bookings = bookingRepo.findAll();
	        for (Booking booking : bookings) {
	            if (booking.getStatus() == BookingStatus.CONFIRMED) {
	                bookedSeats += booking.getNumberOfSeats();
	            }
	        }
	        
	        Map<String, Object> occupancy = new HashMap<>();
	        occupancy.put("totalSeats", totalSeats);
	        occupancy.put("bookedSeats", bookedSeats);
	        occupancy.put("occupancyRate", totalSeats > 0 ? (bookedSeats * 100.0 / totalSeats) : 0);
	        
	        return ResponseEntity.ok(occupancy);
	    }
	}