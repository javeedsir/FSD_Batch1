package com.hexaware.simplyfly.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.model.Seat;
import com.hexaware.simplyfly.service.SeatService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/seats")
public class SeatController {

    @Autowired
    private SeatService service;
    
    @GetMapping("/debug/{flightId}")
    public ResponseEntity<?> debugSeats(@PathVariable int flightId) {
        List<Seat> allSeats = service.getSeatsByFlight(flightId);
        List<Seat> availableSeats = service.getAvailableSeats(flightId);
        
        Map<String, Object> debug = new HashMap<>();
        debug.put("flightId", flightId);
        debug.put("totalSeats", allSeats.size());
        debug.put("availableSeats", availableSeats.size());
        debug.put("allSeats", allSeats.stream().map(s -> s.getSeatNumber()).collect(Collectors.toList()));
        debug.put("availableSeatNumbers", availableSeats.stream().map(s -> s.getSeatNumber()).collect(Collectors.toList()));
        
        return ResponseEntity.ok(debug);
    }
    // Get all seats for a flight
    @GetMapping("/flight/{flightId}")
    public ResponseEntity<List<Seat>> getSeatsByFlight(
            @PathVariable int flightId
    ) {
        return ResponseEntity.ok(
                service.getSeatsByFlight(flightId)
        );
    }

    // Get available seats for booking
    @GetMapping("/available/{flightId}")
    public ResponseEntity<List<Seat>> getAvailable(
            @PathVariable int flightId
    ) {
        return ResponseEntity.ok(
                service.getAvailableSeats(flightId)
        );
    }

    // Flight owner generates seats for a flight
    @PostMapping("/generate")
    public ResponseEntity<String> generateSeats(
            @RequestParam int flightId,
            @RequestParam int totalSeats
    ) {
        return ResponseEntity.ok(
                service.generateSeats(
                        flightId,
                        totalSeats
                )
        );
    }

    // Delete seat
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(
            @PathVariable int id
    ) {
        return ResponseEntity.ok(
                service.delete(id)
        );
    }
}