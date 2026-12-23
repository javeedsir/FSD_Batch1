package com.hexaware.simplyfly.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.dto.request.BookingRequest;
import com.hexaware.simplyfly.dto.request.UpdateBookingRequest;
import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.service.BookingService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/bookings")
public class BookingController {

    @Autowired
    private BookingService service;

    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(service.getAll());
    }
    
    @GetMapping("/my")
    public ResponseEntity<List<Booking>> getMyBookings(Authentication authentication) {

        String username = authentication.getName();
        return ResponseEntity.ok(service.getMyBookings(username));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getById(@PathVariable int id) {
        return ResponseEntity.ok(service.getById(id));
    }

    //BOOKING API
    @PostMapping
    public ResponseEntity<Booking> book(
            @RequestBody BookingRequest request,
            Authentication authentication) {

        String username = authentication.getName();

        return new ResponseEntity<>(
                service.bookSeats(username, request),
                HttpStatus.CREATED
        );
    }

    
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<String> delete(@PathVariable int id) {
        return ResponseEntity.ok(service.delete(id));
    }

    
    @PutMapping("/update-seats")
    public ResponseEntity<Booking> updateSeats(
            @RequestBody UpdateBookingRequest request,
            Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(
                service.updateBookingSeats(username, request)
        );
    }
    @PutMapping("/cancel/{id}")
    public ResponseEntity<String> cancelTicket(
            @PathVariable int id,
            Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(service.cancelTicket(id, username));
    }
}
