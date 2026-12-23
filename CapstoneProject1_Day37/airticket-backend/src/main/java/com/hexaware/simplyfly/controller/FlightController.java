package com.hexaware.simplyfly.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.service.FlightService;


@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/flights")
public class FlightController {

    @Autowired
    private FlightService service;

    @GetMapping
    public ResponseEntity<List<Flight>> getAll() {
        return new ResponseEntity<>(service.getAll(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Flight> getById(@PathVariable int id) {
        return new ResponseEntity<>(service.getById(id), HttpStatus.OK);
    }
    @GetMapping("/search")
    public ResponseEntity<List<Flight>> searchFlights(
            @RequestParam String origin,
            @RequestParam String destination,
            @RequestParam String travelDate
    ) {
        List<Flight> flights = service.searchFlights(origin, destination, travelDate);

        return ResponseEntity.ok(flights);
    }
    @PostMapping
    public ResponseEntity<Flight> add(
            @RequestBody Flight f,
            Authentication auth
    ) {
        return new ResponseEntity<>(
            service.add(f, auth.getName()),
            HttpStatus.CREATED
        );
    }
    
    @PutMapping
    public ResponseEntity<Flight> update(
            @RequestBody Flight flight
    ) {
        return ResponseEntity.ok(
                service.update(flight)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable int id) {
        return new ResponseEntity<>(service.delete(id), HttpStatus.OK);
    }
    
    @GetMapping("/my")
    public ResponseEntity<List<Flight>> getMyFlights(
            Authentication auth
    ) {
        return ResponseEntity.ok(
            service.getMyFlights(auth.getName())
        );
    }
}
