package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;


import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;


import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.RoleRequest;
import com.hexaware.simplyfly.repository.RoleRequestRepository;
import com.hexaware.simplyfly.repository.UserRepository;
import com.hexaware.simplyfly.service.RoleRequestService;

@ExtendWith(MockitoExtension.class)
class RoleRequestServiceTest {

    @InjectMocks
    private RoleRequestService service;

    @Mock
    private RoleRequestRepository repo;

    @Mock
    private UserRepository userRepo;

    @Test
    void testCreateRequest() {
        RoleRequest req = new RoleRequest();

        when(repo.save(any()))
                .thenReturn(req);

        RoleRequest result =
                service.createRequest(
                        "john",
                        "FLIGHT_OWNER",
                        "Need access"
                );

        assertNotNull(result);
    }
}
