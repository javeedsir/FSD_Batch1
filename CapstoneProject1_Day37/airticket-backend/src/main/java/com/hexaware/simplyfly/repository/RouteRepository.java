package com.hexaware.simplyfly.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.simplyfly.model.Route;


@Repository
public interface RouteRepository extends JpaRepository<Route, Integer>{
}