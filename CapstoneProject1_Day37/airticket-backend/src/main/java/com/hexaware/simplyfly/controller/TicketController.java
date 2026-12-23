package com.hexaware.simplyfly.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.dto.response.TicketResponse;
import com.hexaware.simplyfly.service.BookingService;
import com.hexaware.simplyfly.service.TicketService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/tickets")
public class TicketController {

    @Autowired
    private TicketService service;

    @Autowired
    private BookingService bookingService;

    //USER → my boarding passes
    @GetMapping("/my")
    public ResponseEntity<List<TicketResponse>> getMyTickets(Authentication authentication) {

        String username = authentication.getName();
        return ResponseEntity.ok(service.getMyTickets(username));
    }

    //ADMIN → view any booking tickets
    @GetMapping("/admin/{bookingId}")
    public ResponseEntity<List<TicketResponse>> getAnyTicket(@PathVariable int bookingId) {
        return ResponseEntity.ok(service.getTicketByBookingId(bookingId));
    }

    // Cancel ticket
    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<String> cancelFromTicket(
            @PathVariable int bookingId,
            Principal principal) {

        String username = principal.getName();

        return ResponseEntity.ok(
                bookingService.cancelTicket(bookingId, username)
        );
    }
}