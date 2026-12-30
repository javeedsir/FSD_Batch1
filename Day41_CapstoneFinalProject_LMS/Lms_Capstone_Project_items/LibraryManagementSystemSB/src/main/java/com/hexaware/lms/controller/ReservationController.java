package com.hexaware.lms.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.Reservation;
import com.hexaware.lms.service.ILibraryService;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/reservations")
public class ReservationController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<Reservation> reserveBook(
            @Valid @RequestBody Reservation reservation) {

        Reservation savedReservation =
                libraryService.reserveBook(reservation);

        return ResponseEntity.status(HttpStatus.CREATED)
                             .body(savedReservation);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Reservation>> getReservationsByUser(
            @PathVariable int userId) {

        return ResponseEntity.ok(
                libraryService.getReservationsByUser(userId));
    }
    
    @PutMapping("/cancel/{reservationId}")
    public ResponseEntity<Reservation> cancelReservation(
            @PathVariable int reservationId) {

        System.out.println("Inside cancelReservation controller. ID = " + reservationId);

        return ResponseEntity.ok(
                libraryService.cancelReservation(reservationId));
    }
    
    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {
    	System.out.println("Inside getSllrese");
        return ResponseEntity.ok(
                libraryService.getAllReservations());
    }
}