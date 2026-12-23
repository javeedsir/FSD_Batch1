package com.hexaware.simplyfly.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.dto.response.TicketResponse;
import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.Ticket;
import com.hexaware.simplyfly.repository.TicketRepository;

@Service
public class TicketService {

    @Autowired
    private TicketRepository repo;

    
    public List<TicketResponse> getMyTickets(String username) {

        List<Ticket> tickets = repo.findByBookingUserUsername(username);

        return tickets.stream().map(this::mapToResponse).toList();
    }

    
    public List<TicketResponse> getTicketByBookingId(int bookingId) {

        List<Ticket> tickets = repo.findAllByBookingBookingId(bookingId);

        if (tickets.isEmpty()) {
            throw new ResourceNotFoundException("Ticket not found");
        }

        return tickets.stream().map(this::mapToResponse).toList();
    }

   
    private TicketResponse mapToResponse(Ticket t) {

        TicketResponse res = new TicketResponse();

        res.setTicketNumber(t.getTicketNumber());

        res.setPassengerName(t.getPassengerName());
        res.setPassengerAge(t.getPassengerAge());

        res.setFlightName(t.getFlightName());
        res.setFlightNumber(t.getFlightNumber());

        res.setOrigin(
                t.getBooking()
                .getFlight()
                .getRoute()
                .getOrigin()
        );

        res.setDestination(
                t.getBooking()
                .getFlight()
                .getRoute()
                .getDestination()
        );

        res.setSeatNumber(t.getSeatNumber());

        res.setDepartureTime(
        		t.getBooking()
        		 .getFlight()
        		 .getDepartureTime()
        );

        res.setStatus(t.getStatus().name());

        return res;
    }
}