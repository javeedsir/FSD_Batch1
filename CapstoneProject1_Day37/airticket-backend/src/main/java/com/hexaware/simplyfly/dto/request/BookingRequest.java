package com.hexaware.simplyfly.dto.request;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class BookingRequest {

    private int routeId;
    private int flightId;
    private int returnFlightId;
    private String tripType; 
    private LocalDate departureDate;  
    private LocalDate returnDate;
    private List<PassengerInput> passengers;
    //private List<Integer> seatIds;
}