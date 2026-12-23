package com.hexaware.simplyfly.dto.response;

import lombok.Data;

@Data
public class TicketResponse {

    private String ticketNumber;

    private String passengerName;
    private int passengerAge;

    private String flightName;
    private String flightNumber;

    private String origin;
    private String destination;

    private String seatNumber;

    private String departureTime;

    private String status;
}