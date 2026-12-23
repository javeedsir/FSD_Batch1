package com.hexaware.simplyfly.dto.request;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.hexaware.simplyfly.model.PassengerType;
import com.hexaware.simplyfly.model.TravelClass;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class PassengerInput {
    private String name;
    private int age;
    private String seatId;            // Departure seat ID
    private String returnSeatId;
    private PassengerType type;       // ADULT / CHILD / INFANT
    private TravelClass travelClass;  // ECONOMY / BUSINESS
}
