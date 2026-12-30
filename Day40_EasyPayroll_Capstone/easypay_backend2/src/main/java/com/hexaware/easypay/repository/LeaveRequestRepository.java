package com.hexaware.easypay.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.easypay.entity.LeaveRequest;
import com.hexaware.easypay.enums.LeaveStatus;

public interface LeaveRequestRepository
        extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByEmployeeEmployeeId(
            Long employeeId);
    
    long countByStatus(LeaveStatus status);
}