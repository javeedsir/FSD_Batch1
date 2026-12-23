package com.hexaware.simplyfly.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.hexaware.simplyfly.dto.request.RoleRequestDto;
import com.hexaware.simplyfly.model.RoleRequest;
import com.hexaware.simplyfly.service.RoleRequestService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/role-request")
public class RoleRequestController {

    @Autowired
    private RoleRequestService service;

    @PostMapping
    public RoleRequest createRequest(
            @RequestBody RoleRequestDto request,
            Authentication authentication
    )
    {
        return service.createRequest(
                authentication.getName(),
                request.getRequestedRole(),
                request.getReason()
        );
    }

    @GetMapping
    public List<RoleRequest> getAllRequests() {
        return service.getAllRequests();
    }

    @PutMapping("/approve/{id}")
    public String approve(@PathVariable int id) {
        return service.approveRequest(id);
    }

    @PutMapping("/reject/{id}")
    public String reject(@PathVariable int id) {
        return service.rejectRequest(id);
    }
}