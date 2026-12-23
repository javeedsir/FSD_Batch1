package com.hexaware.simplyfly.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.simplyfly.model.Feedback;
import com.hexaware.simplyfly.model.User;

import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Integer> {
    List<Feedback> findByUser(User user);
    List<Feedback> findByStatus(String status);
    List<Feedback> findByOrderByCreatedAtDesc();
    List<Feedback> findByBookingBookingId(int bookingId);
}