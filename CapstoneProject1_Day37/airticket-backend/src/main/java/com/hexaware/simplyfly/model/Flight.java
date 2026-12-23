package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "flights")
@Getter 
@Setter
@NoArgsConstructor 
@AllArgsConstructor
public class Flight {

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int flightId;

    private String flightName;
    private String flightNumber;

    private int numberOfSeats;

    private String departureTime;
    private String arrivalTime;
    private String flightType;
    
    private double economyFare;
    private double premiumFare;
    private double businessFare;
    private double firstClassFare;

    @ManyToOne
    @JoinColumn(name = "route_id")
    private Route route;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;
}