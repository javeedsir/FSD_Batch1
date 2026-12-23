package com.hexaware.simplyfly.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hexaware.simplyfly.model.RoleRequest;

public interface RoleRequestRepository 
        extends JpaRepository<RoleRequest, Integer> {

}
