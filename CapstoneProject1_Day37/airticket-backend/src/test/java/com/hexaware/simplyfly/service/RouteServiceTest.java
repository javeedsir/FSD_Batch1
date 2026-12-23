package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.Route;
import com.hexaware.simplyfly.repository.RouteRepository;
import com.hexaware.simplyfly.service.RouteService;

@ExtendWith(MockitoExtension.class)
class RouteServiceTest {

    @InjectMocks
    private RouteService service;

    @Mock
    private RouteRepository repo;

    @Test
    void testGetAllRoutes() {
        when(repo.findAll())
                .thenReturn(List.of(new Route()));

        assertEquals(
                1,
                service.getAll().size()
        );
    }

    @Test
    void testAddRoute() {
        Route route = new Route();

        when(repo.save(route))
                .thenReturn(route);

        assertNotNull(service.add(route));
    }
}
