package com.hexaware.easypay.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.easypay.entity.Payment;
import com.hexaware.easypay.enums.PaymentStatus;

public interface PaymentRepository
        extends JpaRepository<Payment, Long> {

    Optional<Payment> findByPayrollPayrollId(
            Long payrollId);
    
    long countByStatus(PaymentStatus status);
}