package com.hexaware.simplyfly.service;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.Route;
import com.hexaware.simplyfly.repository.RouteRepository;


@Service
public class RouteService {

    @Autowired
    private RouteRepository repo;


    public List<Route> getAll() {
        return repo.findAll();
    }

    public Route getById(int id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Route not found"));
    }

    

    public Route add(Route r) {
        return repo.save(r);
    }

    public Route update(Route r) {

        Route existing = repo.findById(r.getRouteId())
                .orElseThrow(() ->
                    new ResourceNotFoundException("Route not found")
                );

        existing.setOrigin(r.getOrigin());
        existing.setDestination(r.getDestination());


        return repo.save(existing);
    }

    public String delete(int id) {
        repo.deleteById(id);
        return "Route Deleted";
    }
}