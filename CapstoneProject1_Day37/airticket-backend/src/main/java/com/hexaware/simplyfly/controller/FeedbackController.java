package com.hexaware.simplyfly.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepo;
    
    @Autowired
    private UserRepository userRepo;
    
    @Autowired
    private BookingRepository bookingRepo;

    // USER: Submit feedback
    @PostMapping("/submit")
    public ResponseEntity<?> submitFeedback(
            @RequestParam int bookingId,
            @RequestParam int rating,
            @RequestParam String comment,
            Authentication auth) {
        
        User user = userRepo.findByUsername(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Check if feedback already exists
        List<Feedback> existing = feedbackRepo.findByBookingBookingId(bookingId);
        if (!existing.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Feedback already submitted for this booking");
            return ResponseEntity.badRequest().body(error);
        }
        
        Feedback feedback = new Feedback();
        feedback.setUser(user);
        feedback.setBooking(booking);
        feedback.setRating(rating);
        feedback.setComment(comment);
        feedback.setCreatedAt(LocalDateTime.now());
        feedback.setStatus(FeedbackStatus.PENDING);
        
        Feedback saved = feedbackRepo.save(feedback);
        
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Feedback submitted successfully");
        response.put("feedbackId", saved.getFeedbackId());
        
        return ResponseEntity.ok(response);
    }
    
    // ADMIN: Get all feedback
    @GetMapping("/admin/all")
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        // Get all feedback without filtering by status
        List<Feedback> feedbacks = feedbackRepo.findByOrderByCreatedAtDesc();
        
        // Debug log
        System.out.println("===== FEEDBACK DEBUG =====");
        System.out.println("Total feedback found: " + feedbacks.size());
        for (Feedback fb : feedbacks) {
            System.out.println("ID: " + fb.getFeedbackId() + 
                               ", Rating: " + fb.getRating() + 
                               ", Status: " + fb.getStatus() +
                               ", User: " + (fb.getUser() != null ? fb.getUser().getUsername() : "null"));
        }
        
        return ResponseEntity.ok(feedbacks);
    }
    
    
    // ADMIN: Get feedback statistics
    @GetMapping("/admin/stats")
    public ResponseEntity<Map<String, Object>> getFeedbackStats() {
        List<Feedback> all = feedbackRepo.findAll();
        
        long pending = all.stream().filter(f -> f.getStatus() == FeedbackStatus.PENDING).count();
        long approved = all.stream().filter(f -> f.getStatus() == FeedbackStatus.APPROVED).count();
        long rejected = all.stream().filter(f -> f.getStatus() == FeedbackStatus.REJECTED).count();
        double avgRating = all.stream().filter(f -> f.getStatus() == FeedbackStatus.APPROVED)
                .mapToInt(Feedback::getRating).average().orElse(0);
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", all.size());
        stats.put("pending", pending);
        stats.put("approved", approved);
        stats.put("rejected", rejected);
        stats.put("averageRating", Math.round(avgRating * 10) / 10.0);
        
        return ResponseEntity.ok(stats);
    }
    
    // ADMIN: Approve feedback
    @PutMapping("/admin/approve/{id}")
    public ResponseEntity<?> approveFeedback(@PathVariable int id) {
        Feedback feedback = feedbackRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));
        feedback.setStatus(FeedbackStatus.APPROVED);
        return ResponseEntity.ok(feedbackRepo.save(feedback));
    }
    
    // ADMIN: Reject feedback
    @PutMapping("/admin/reject/{id}")
    public ResponseEntity<?> rejectFeedback(@PathVariable int id) {
        Feedback feedback = feedbackRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));
        feedback.setStatus(FeedbackStatus.REJECTED);
        return ResponseEntity.ok(feedbackRepo.save(feedback));
    }
    
    // ADMIN: Delete feedback
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<?> deleteFeedback(@PathVariable int id) {
        feedbackRepo.deleteById(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Feedback deleted successfully");
        return ResponseEntity.ok(response);
    }
}
