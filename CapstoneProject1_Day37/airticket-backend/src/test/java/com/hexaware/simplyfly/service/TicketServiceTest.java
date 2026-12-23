package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.Booking;
import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.model.Route;
import com.hexaware.simplyfly.model.Ticket;
import com.hexaware.simplyfly.model.TicketStatus;
import com.hexaware.simplyfly.repository.TicketRepository;
import com.hexaware.simplyfly.service.TicketService;

@ExtendWith(MockitoExtension.class)
class TicketServiceTest {

    @InjectMocks
    private TicketService service;

    @Mock
    private TicketRepository repo;

    @Test
    void testGetMyTickets() {

        Ticket ticket = new Ticket();

        Booking booking = new Booking();
        Flight flight = new Flight();
        Route route = new Route();

        route.setOrigin("Chennai");
        route.setDestination("Delhi");

        flight.setRoute(route);
        flight.setDepartureTime("10:30 AM");

        booking.setFlight(flight);

        ticket.setBooking(booking);

        ticket.setTicketNumber("TKT123");
        ticket.setPassengerName("John");
        ticket.setPassengerAge(25);
        ticket.setFlightName("Indigo");
        ticket.setFlightNumber("6E101");
        ticket.setSeatNumber("A1");
        ticket.setStatus(TicketStatus.ACTIVE);

        when(repo.findByBookingUserUsername("john"))
                .thenReturn(List.of(ticket));

        assertEquals(
                1,
                service.getMyTickets("john").size()
        );
    }
}
