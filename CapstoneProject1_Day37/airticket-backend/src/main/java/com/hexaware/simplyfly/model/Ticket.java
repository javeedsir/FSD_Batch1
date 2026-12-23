package com.hexaware.simplyfly.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tickets")
@Getter 
@Setter
@NoArgsConstructor 
@AllArgsConstructor
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int ticketId;
    private String ticketNumber;
    private LocalDateTime generatedAt;
    private String flightName;
    private String flightNumber;
    @Enumerated(EnumType.STRING)
    private TicketStatus status;
    private String passengerName;
    private int passengerAge;
    private String seatNumber;

    @ManyToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;
}
