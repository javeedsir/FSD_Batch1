package com.hexaware.simplyfly.controller;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.model.Payment;
import com.hexaware.simplyfly.service.PaymentService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/payments")
public class PaymentController {

    @Autowired
    private PaymentService service;
    
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(service.getAllPayments());
    }
    
    // STEP 1 → create payment
    @PostMapping
    public ResponseEntity<Payment> create(
            @RequestParam int bookingId,
            @RequestParam String paymentMode) {
        
        System.out.println("=== CREATE PAYMENT ===");
        System.out.println("Booking ID: " + bookingId);
        System.out.println("Payment Mode: " + paymentMode);
        
        Payment payment = service.createPayment(bookingId, paymentMode);
        
        System.out.println("Created payment with ID: " + payment.getPaymentId());
        
        return new ResponseEntity<>(payment, HttpStatus.CREATED);
    }

    // STEP 2 → complete payment
    @PutMapping("/complete/{paymentId}")
    public ResponseEntity<Payment> complete(@PathVariable int paymentId) {
        
        System.out.println("=== COMPLETE PAYMENT API ===");
        System.out.println("Payment ID received: " + paymentId);
        
        Payment payment = service.completePayment(paymentId);
        
        System.out.println("Payment completed: " + payment.getPaymentStatus());
        
        return ResponseEntity.ok(payment);
    }
}