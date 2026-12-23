package com.hexaware.simplyfly.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.hexaware.simplyfly.model.Seat;

import jakarta.persistence.LockModeType;

public interface SeatRepository extends JpaRepository<Seat, Integer> {

    // all seats of particular flight
    List<Seat> findByFlightFlightId(int flightId);

    // available seats
    List<Seat> findByFlightFlightIdAndBookedFalse(int flightId);

    // booked seats count
    int countByFlightFlightIdAndBookedTrue(int flightId);
    Seat findByFlightFlightIdAndSeatNumber(int flightId, String seatNumber);
    
    // ADD THIS METHOD - Find by seat number only (as fallback)
    @Query("SELECT s FROM Seat s WHERE s.seatNumber = :seatNumber AND s.flight.flightId = :flightId")
    Seat findSeatByNumberAndFlight(@Param("flightId") int flightId, @Param("seatNumber") String seatNumber);

    // total seats count
    int countByFlightFlightId(int flightId);
   
    // lock seats while booking
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM Seat s WHERE s.seatId IN :ids")
    List<Seat> findSeatsForUpdate(
            @Param("ids") List<Integer> ids
    );
}