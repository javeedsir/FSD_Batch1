package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.Seat;
import com.hexaware.simplyfly.repository.FlightRepository;
import com.hexaware.simplyfly.repository.SeatRepository;
import com.hexaware.simplyfly.service.SeatService;

@ExtendWith(MockitoExtension.class)
class SeatServiceTest {

    @InjectMocks
    private SeatService service;

    @Mock
    private SeatRepository repo;

    @Mock
    private FlightRepository flightRepo;

    @Test
    void testGetSeatsByFlight() {
        when(repo.findByFlightFlightId(1))
                .thenReturn(List.of(new Seat()));

        assertEquals(
                1,
                service.getSeatsByFlight(1).size()
        );
    }

    @Test
    void testAvailableSeats() {
        when(repo.findByFlightFlightIdAndBookedFalse(1))
                .thenReturn(List.of(new Seat()));

        assertEquals(
                1,
                service.getAvailableSeats(1).size()
        );
    }

    @Test
    void testDeleteSeat() {
        String result = service.delete(1);

        verify(repo).deleteById(1);

        assertEquals(
                "Seat Deleted",
                result
        );
    }
}
