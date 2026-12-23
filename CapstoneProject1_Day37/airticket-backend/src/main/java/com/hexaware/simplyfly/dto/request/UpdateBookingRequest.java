package com.hexaware.simplyfly.dto.request;

import lombok.Data;
import java.util.List;

@Data
public class UpdateBookingRequest {

    private int bookingId;
    private List<PassengerInput> passengers;
}