package com.hexaware.simplyfly.dto.response;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class BookingResponse {

    private int bookingId;
    private LocalDateTime bookingDate;
    private int numberOfSeats;
    private double totalAmount;
    private String status;
    private List<String> seatNumbers;
}