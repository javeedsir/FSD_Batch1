package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "seats")
@AllArgsConstructor 
@NoArgsConstructor
@Getter 
@Setter
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int seatId;

    private String seatNumber;
    private boolean booked;

    @ManyToOne
    @JoinColumn(name = "flight_id")
    private Flight flight;
}