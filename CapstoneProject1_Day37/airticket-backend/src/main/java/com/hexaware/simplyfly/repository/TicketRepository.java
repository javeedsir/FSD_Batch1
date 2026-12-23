package com.hexaware.simplyfly.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.simplyfly.model.Ticket;

import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Integer> {

    Optional<Ticket> findByBookingBookingId(int bookingId);
    List<Ticket> findAllByBookingBookingId(int bookingId);
    List<Ticket> findByBookingUserUsername(String username);
 
}
