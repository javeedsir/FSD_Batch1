package com.hexaware.simplyfly.model;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "bookings")
@AllArgsConstructor
@NoArgsConstructor
@Getter 
@Setter
public class Booking {
	

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int bookingId;

    private LocalDateTime bookingDate;
    private int numberOfSeats;
    private double totalAmount;
    @Enumerated(EnumType.STRING)
    private BookingStatus status;
    
    private String tripType;           // "ONE_WAY" or "ROUND_TRIP"
    private LocalDate departureDate;   // Departure date
    private LocalDate returnDate;      // Return date (null for one-way)
    private Integer returnFlightId;  
    // Return flight ID (null for one-way)
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name="flight_id")
    private Flight flight;

    @ManyToMany
    @JoinTable(
        name = "booking_seats",
        joinColumns = @JoinColumn(name = "booking_id"),
        inverseJoinColumns = @JoinColumn(name = "seat_id")
    )
    private List<Seat> seats;
    @Column(columnDefinition = "TEXT")
    private String passengerDetailsJson;
}
