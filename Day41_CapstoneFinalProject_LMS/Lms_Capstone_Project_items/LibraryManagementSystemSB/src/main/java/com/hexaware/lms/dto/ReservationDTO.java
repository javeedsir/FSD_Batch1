package com.hexaware.lms.dto;

import java.time.LocalDate;

import com.hexaware.lms.entity.ReservationStatus;

import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReservationDTO {

    private int reservationId;

    @Positive(message = "User ID must be positive")
    private int userId;

    @Positive(message = "Book ID must be positive")
    private int bookId;

    private LocalDate reservationDate;

    private ReservationStatus status;
}