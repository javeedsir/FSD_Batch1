package com.hexaware.lms.dto;

import java.time.LocalDate;

import com.hexaware.lms.entity.BorrowStatus;

import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordDTO {

    private int borrowId;

    @Positive(message = "User ID must be positive")
    private int userId;

    @Positive(message = "Book ID must be positive")
    private int bookId;

    private LocalDate borrowDate;

    private LocalDate dueDate;

    private LocalDate returnDate;

    private double fineAmount;

    private BorrowStatus status;
}