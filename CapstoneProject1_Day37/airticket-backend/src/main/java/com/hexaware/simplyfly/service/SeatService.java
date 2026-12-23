package com.hexaware.simplyfly.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.exception.BusinessException;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.model.Seat;
import com.hexaware.simplyfly.repository.FlightRepository;
import com.hexaware.simplyfly.repository.SeatRepository;

@Service
public class SeatService {

    @Autowired
    private SeatRepository repo;

    @Autowired
    private FlightRepository flightRepo;
    

    public List<Seat> getAll() {
        return repo.findAll();
    }

    public Seat getById(int id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));
    }

    public List<Seat> getSeatsByFlight(int flightId) {
        return repo.findByFlightFlightId(flightId);
    }
   
    public List<Seat> getAvailableSeats(int flightId) {
    	List<Seat> seats = repo.findByFlightFlightIdAndBookedFalse(flightId);
        
        // Debug log
        System.out.println("=== Available seats for flight " + flightId + " ===");
        for (Seat seat : seats) {
            System.out.println("Seat: " + seat.getSeatNumber() + " (ID: " + seat.getSeatId() + ")");
        }
        
        return seats;
        
    }

    // AUTO GENERATE SEATS
    public String generateSeats(int flightId, int totalSeats) {

        Flight flight = flightRepo.findById(flightId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Flight not found")
                );

        // CHECK if seats already exist
        List<Seat> existingSeats =
                repo.findByFlightFlightId(flightId);

        if (!existingSeats.isEmpty()) {
            throw new BusinessException(
                "Seats already generated for this flight"
            );
        }

        String[] columns = {"A","B","C","D","E","F"};

        int totalRows =
                (int) Math.ceil(
                    (double) totalSeats / columns.length
                );

        int seatCount = 1;

        for (int row = 1; row <= totalRows; row++) {

            for (String col : columns) {

                if (seatCount > totalSeats) {
                    break;
                }

                Seat seat = new Seat();
                seat.setSeatNumber(col + row);
                seat.setBooked(false);
                seat.setFlight(flight);

                repo.save(seat);

                seatCount++;
            }
        }

        return "Seats generated successfully";
    }

    public String delete(int id) {
        repo.deleteById(id);
        return "Seat Deleted";
    }
}
