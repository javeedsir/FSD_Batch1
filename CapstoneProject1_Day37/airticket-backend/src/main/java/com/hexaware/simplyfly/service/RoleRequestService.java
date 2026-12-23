package com.hexaware.simplyfly.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.model.Role;
import com.hexaware.simplyfly.model.RoleRequest;
import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.RoleRequestRepository;
import com.hexaware.simplyfly.repository.UserRepository;

@Service
public class RoleRequestService {

    @Autowired
    private RoleRequestRepository requestRepo;

    @Autowired
    private UserRepository userRepo;

    public RoleRequest createRequest(
            String username,
            String requestedRole,
            String reason
    ) {

        RoleRequest req = new RoleRequest();

        req.setUsername(username);
        req.setRequestedRole(requestedRole);
        req.setReason(reason);
        req.setStatus("PENDING");

        return requestRepo.save(req);
    }

    public List<RoleRequest> getAllRequests() {
        return requestRepo.findAll();
    }

    public String approveRequest(int requestId) {

        RoleRequest request =
                requestRepo.findById(requestId)
                        .orElseThrow();

        User user =
                userRepo.findByUsername(
                        request.getUsername()
                ).orElseThrow();

        user.setRole(
                Role.valueOf(
                        request.getRequestedRole()
                )
        );

        userRepo.save(user);

        request.setStatus("APPROVED");
        requestRepo.save(request);

        return "Role Updated Successfully";
    }

    public String rejectRequest(int requestId) {

        RoleRequest request =
                requestRepo.findById(requestId)
                        .orElseThrow();

        request.setStatus("REJECTED");

        requestRepo.save(request);

        return "Request Rejected";
    }
}
