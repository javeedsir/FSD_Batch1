package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.FlightRepository;
import com.hexaware.simplyfly.repository.UserRepository;
import com.hexaware.simplyfly.service.FlightService;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FlightServiceTest {

    @InjectMocks
    private FlightService service;

    @Mock
    private FlightRepository repo;

    @Mock
    private UserRepository userRepo;

    @Test
    void testGetAllFlights() {
        when(repo.findAll()).thenReturn(List.of(new Flight()));

        List<Flight> result = service.getAll();

        assertEquals(1, result.size());
    }

    @Test
    void testGetFlightById() {
        Flight flight = new Flight();
        flight.setFlightId(1);

        when(repo.findById(1))
                .thenReturn(Optional.of(flight));

        Flight result = service.getById(1);

        assertEquals(1, result.getFlightId());
    }

    @Test
    void testAddFlight() {
        User user = new User();
        user.setUsername("owner");

        Flight flight = new Flight();

        when(userRepo.findByUsername("owner"))
                .thenReturn(Optional.of(user));

        when(repo.save(any()))
                .thenReturn(flight);

        Flight result = service.add(flight, "owner");

        assertNotNull(result);
        verify(repo).save(flight);
    }

    @Test
    void testDeleteFlight() {
        String result = service.delete(1);

        verify(repo).deleteById(1);
        assertEquals("Flight Deleted", result);
    }
}
