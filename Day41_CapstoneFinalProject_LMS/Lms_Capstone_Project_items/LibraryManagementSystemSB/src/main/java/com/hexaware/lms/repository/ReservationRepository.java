package com.hexaware.lms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.lms.entity.Reservation;
import com.hexaware.lms.entity.ReservationStatus;

public interface ReservationRepository extends JpaRepository<Reservation, Integer> {

    Optional<Reservation> findByUserUserIdAndBookBookIdAndStatus(
            int userId,
            int bookId,
            ReservationStatus status);

    List<Reservation> findByUserUserId(int userId);
}