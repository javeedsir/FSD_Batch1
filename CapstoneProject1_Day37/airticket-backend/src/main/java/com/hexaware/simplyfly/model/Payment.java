package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@AllArgsConstructor 
@NoArgsConstructor
@Getter 
@Setter
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int paymentId;

    private double amount;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;

    @Enumerated(EnumType.STRING)
    private PaymentMode paymentMode;

    private LocalDateTime paymentDate;
    
    @OneToOne
    @JoinColumn(name = "booking_id", unique = true)
    private Booking booking;
}