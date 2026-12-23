package com.hexaware.simplyfly.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.simplyfly.model.Booking;


public interface BookingRepository extends JpaRepository<Booking, Integer> {

    List<Booking> findByUserUsername(String username);
    List<Booking> findByFlightFlightId(int flightId);
   
}