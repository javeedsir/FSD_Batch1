package com.hexaware.simplyfly.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.simplyfly.exception.ResourceNotFoundException;
import com.hexaware.simplyfly.model.Flight;
import com.hexaware.simplyfly.model.User;
import com.hexaware.simplyfly.repository.FlightRepository;
import com.hexaware.simplyfly.repository.UserRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.stream.Collectors;


@Service
public class FlightService {

    @Autowired
    private FlightRepository repo;
    @Autowired
    private UserRepository userRepo;
    public List<Flight> getAll() {
        return repo.findAll();
    }
    public List<Flight> getMyFlights(String username){
        return repo.findByOwnerUsername(username);
    }
    public Flight getById(int id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));
    }

    public Flight add(Flight f, String username){
        User owner = userRepo.findByUsername(username)
                .orElseThrow();
        f.setOwner(owner);
        return repo.save(f);
    }

    public Flight update(Flight flight) {
        Flight existingFlight = repo.findById(flight.getFlightId())
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        existingFlight.setFlightName(flight.getFlightName());
        existingFlight.setFlightNumber(flight.getFlightNumber());
        existingFlight.setNumberOfSeats(flight.getNumberOfSeats());
        existingFlight.setDepartureTime(flight.getDepartureTime());
        existingFlight.setArrivalTime(flight.getArrivalTime());
        existingFlight.setRoute(flight.getRoute());
        
        
        existingFlight.setEconomyFare(flight.getEconomyFare());
        existingFlight.setPremiumFare(flight.getPremiumFare());
        existingFlight.setBusinessFare(flight.getBusinessFare());
        existingFlight.setFirstClassFare(flight.getFirstClassFare());
        
        return repo.save(existingFlight);
    }
    public List<Flight> searchFlights(
            String origin,
            String destination,
            String travelDate
    ) {

        List<Flight> flights =
                repo.findByRouteOriginAndRouteDestination(origin, destination);

        LocalDate selectedDate = LocalDate.parse(travelDate);
        LocalDate today = LocalDate.now();
        LocalTime now = LocalTime.now();

        return flights.stream().filter(f -> {

            // DAILY FLIGHT
            if ("DAILY".equalsIgnoreCase(f.getFlightType())) {

                // Future date-na show pannalam
                if (selectedDate.isAfter(today)) {
                    return true;
                }

                // Past date-na show panna koodathu
                if (selectedDate.isBefore(today)) {
                    return false;
                }

                // Today-na time mattum compare pannu
                LocalTime departure =
                        LocalTime.parse(f.getDepartureTime());

                return departure.isAfter(now);
            }

            // SPECIAL FLIGHT
         // SPECIAL FLIGHT
            else {

                LocalDateTime departure =
                        LocalDateTime.parse(f.getDepartureTime());

                // User selected date-ku match aaganum
                if (!departure.toLocalDate().equals(selectedDate)) {
                    return false;
                }

                // Today-na current time-ku apram irukkanum
                if (selectedDate.equals(today)) {
                    return departure.toLocalTime().isAfter(now);
                }

                // Future selected date-na show pannalam
                return true;
            }

        }).collect(Collectors.toList());
    }

    public String delete(int id) {
        repo.deleteById(id);
        return "Flight Deleted";
    }
}

