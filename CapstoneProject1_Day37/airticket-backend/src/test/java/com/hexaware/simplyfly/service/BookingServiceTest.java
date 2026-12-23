package com.hexaware.simplyfly.service;

import com.hexaware.simplyfly.dto.request.BookingRequest;
import com.hexaware.simplyfly.dto.request.PassengerInput;
import com.hexaware.simplyfly.exception.BusinessException;
import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;
import com.hexaware.simplyfly.service.BookingService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import java.time.LocalDate;
import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @InjectMocks
    private BookingService bookingService;

    @Mock private BookingRepository bookingRepo;
    @Mock private UserRepository userRepo;
    @Mock private RouteRepository routeRepo;
    @Mock private SeatRepository seatRepo;
    @Mock private FlightRepository flightRepo;
    @Mock private TicketRepository ticketRepo;
    @Mock private PaymentRepository paymentRepo;

    @Test
    void testBookingSuccess() {
        User user = new User();
        user.setUsername("test");
        when(userRepo.findByUsername("test")).thenReturn(Optional.of(user));

        Route route = new Route();
        route.setRouteId(1);
        route.setOrigin("Chennai");
        route.setDestination("Bangalore");

        Flight flight = new Flight();
        flight.setFlightId(1);
        flight.setFlightName("Indigo");
        flight.setFlightNumber("6E101");
        flight.setEconomyFare(1000);
        flight.setPremiumFare(2000);
        flight.setBusinessFare(3000);
        flight.setFirstClassFare(5000);
        flight.setRoute(route);
        when(flightRepo.findById(1)).thenReturn(Optional.of(flight));

        Seat seat = new Seat();
        seat.setSeatId(1);
        seat.setSeatNumber("A1");
        seat.setBooked(false);
        seat.setFlight(flight);
        when(seatRepo.findByFlightFlightIdAndSeatNumber(1, "A1")).thenReturn(seat);
        when(seatRepo.findSeatsForUpdate(anyList())).thenReturn(List.of(seat));

        when(seatRepo.countByFlightFlightIdAndBookedTrue(1)).thenReturn(0);
        when(seatRepo.countByFlightFlightId(1)).thenReturn(50);

        when(bookingRepo.save(any(Booking.class))).thenAnswer(invocation -> invocation.getArgument(0));

        PassengerInput passenger = new PassengerInput();
        passenger.setName("John");
        passenger.setAge(25);
        passenger.setSeatId("A1");
        passenger.setType(PassengerType.ADULT);
        passenger.setTravelClass(TravelClass.ECONOMY);

        BookingRequest request = new BookingRequest();
        request.setFlightId(1);
        request.setPassengers(List.of(passenger));

        Booking booking = bookingService.bookSeats("test", request);

        assertNotNull(booking);
        assertEquals(1, booking.getNumberOfSeats());
        assertEquals(1000, booking.getTotalAmount());
        assertEquals(BookingStatus.PENDING, booking.getStatus());

        verify(seatRepo).saveAll(anyList());
        verify(bookingRepo).save(any(Booking.class));
    }

    @Test
    void testBookingFailsWhenSeatAlreadyBooked() {
        User user = new User();
        user.setUsername("test");
        when(userRepo.findByUsername("test")).thenReturn(Optional.of(user));

        Flight flight = new Flight();
        flight.setFlightId(1);
        flight.setEconomyFare(1000);
        when(flightRepo.findById(1)).thenReturn(Optional.of(flight));

        Seat seat = new Seat();
        seat.setSeatId(1);
        seat.setSeatNumber("A1");
        seat.setBooked(true);
        seat.setFlight(flight);
        when(seatRepo.findByFlightFlightIdAndSeatNumber(1, "A1")).thenReturn(seat);

        PassengerInput passenger = new PassengerInput();
        passenger.setName("John");
        passenger.setAge(25);
        passenger.setSeatId("A1");
        passenger.setType(PassengerType.ADULT);
        passenger.setTravelClass(TravelClass.ECONOMY);

        BookingRequest request = new BookingRequest();
        request.setFlightId(1);
        request.setPassengers(List.of(passenger));

        assertThrows(BusinessException.class, () -> {
            bookingService.bookSeats("test", request);
        });
    }

    @Test
    void testBookingFailsWhenDuplicateSeatsSelected() {
        User user = new User();
        user.setUsername("test");
        when(userRepo.findByUsername("test")).thenReturn(Optional.of(user));

        Flight flight = new Flight();
        flight.setFlightId(1);
        flight.setEconomyFare(1000);
        when(flightRepo.findById(1)).thenReturn(Optional.of(flight));

        PassengerInput passenger1 = new PassengerInput();
        passenger1.setName("John");
        passenger1.setAge(25);
        passenger1.setSeatId("A1");
        passenger1.setType(PassengerType.ADULT);
        passenger1.setTravelClass(TravelClass.ECONOMY);

        PassengerInput passenger2 = new PassengerInput();
        passenger2.setName("Jane");
        passenger2.setAge(30);
        passenger2.setSeatId("A1");
        passenger2.setType(PassengerType.ADULT);
        passenger2.setTravelClass(TravelClass.ECONOMY);

        BookingRequest request = new BookingRequest();
        request.setFlightId(1);
        request.setPassengers(List.of(passenger1, passenger2));

        assertThrows(BusinessException.class, () -> {
            bookingService.bookSeats("test", request);
        });
    }

    @Test
    void testBookingFailsWhenPassengerCountMismatch() {
        User user = new User();
        user.setUsername("test");
        when(userRepo.findByUsername("test")).thenReturn(Optional.of(user));

        Flight flight = new Flight();
        flight.setFlightId(1);
        flight.setEconomyFare(1000);
        when(flightRepo.findById(1)).thenReturn(Optional.of(flight));

        PassengerInput passenger1 = new PassengerInput();
        passenger1.setName("John");
        passenger1.setAge(25);
        passenger1.setSeatId("A1");
        passenger1.setType(PassengerType.ADULT);
        passenger1.setTravelClass(TravelClass.ECONOMY);

        PassengerInput passenger2 = new PassengerInput();
        passenger2.setName("Jane");
        passenger2.setAge(30);
        passenger2.setSeatId("A2");
        passenger2.setType(PassengerType.ADULT);
        passenger2.setTravelClass(TravelClass.ECONOMY);

        BookingRequest request = new BookingRequest();
        request.setFlightId(1);
        request.setPassengers(List.of(passenger1, passenger2));

        // This will fail because only 1 seat is mocked
        assertThrows(BusinessException.class, () -> {
            bookingService.bookSeats("test", request);
        });
    }

    @Test
    void testRoundTripBookingSuccess() {

        // USER
        User user = new User();
        user.setUsername("test");

        when(userRepo.findByUsername("test"))
                .thenReturn(Optional.of(user));

        // ROUTE
        Route route = new Route();
        route.setRouteId(1);
        route.setOrigin("Chennai");
        route.setDestination("Bangalore");

        // DEPARTURE FLIGHT
        Flight departureFlight = new Flight();
        departureFlight.setFlightId(1);
        departureFlight.setFlightName("Indigo");
        departureFlight.setFlightNumber("6E101");
        departureFlight.setEconomyFare(1000);
        departureFlight.setPremiumFare(2000);
        departureFlight.setBusinessFare(3000);
        departureFlight.setFirstClassFare(5000);
        departureFlight.setRoute(route);

        when(flightRepo.findById(1))
                .thenReturn(Optional.of(departureFlight));

        // DEPARTURE SEAT
        Seat departureSeat = new Seat();
        departureSeat.setSeatId(1);
        departureSeat.setSeatNumber("A1");
        departureSeat.setBooked(false);
        departureSeat.setFlight(departureFlight);

        when(seatRepo.findByFlightFlightIdAndSeatNumber(1, "A1"))
                .thenReturn(departureSeat);

        // LOCK SEATS
        when(seatRepo.findSeatsForUpdate(anyList()))
                .thenReturn(List.of(departureSeat));

        // SAVE SEATS
        when(seatRepo.saveAll(anyList()))
                .thenReturn(List.of(departureSeat));

        // SAVE BOOKING
        when(bookingRepo.save(any(Booking.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        // PASSENGER
        PassengerInput passenger = new PassengerInput();
        passenger.setName("John");
        passenger.setAge(25);
        passenger.setSeatId("A1");
        passenger.setReturnSeatId("B2");
        passenger.setType(PassengerType.ADULT);
        passenger.setTravelClass(TravelClass.ECONOMY);

        // REQUEST
        BookingRequest request = new BookingRequest();
        request.setFlightId(1);
        request.setReturnFlightId(2);
        request.setTripType("ROUND_TRIP");
        request.setDepartureDate(LocalDate.now());
        request.setReturnDate(LocalDate.now().plusDays(7));
        request.setPassengers(List.of(passenger));

        // CALL SERVICE
        Booking booking =
                bookingService.bookSeats("test", request);

        // ASSERTIONS
        assertNotNull(booking);

        assertEquals(
                "ROUND_TRIP",
                booking.getTripType()
        );

        assertEquals(
                950.0,
                booking.getTotalAmount()
        );

        assertEquals(
                BookingStatus.PENDING,
                booking.getStatus()
        );
    }

    @Test
    void testCancelBookingSuccess() {
        User user = new User();
        user.setUsername("test");

        Flight flight = new Flight();
        flight.setFlightId(1);

        Seat seat = new Seat();
        seat.setSeatId(1);
        seat.setSeatNumber("A1");
        seat.setBooked(true);
        seat.setFlight(flight);

        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setUser(user);
        booking.setFlight(flight);
        booking.setSeats(new ArrayList<>(List.of(seat)));
        booking.setStatus(BookingStatus.PENDING);

        when(bookingRepo.findById(1)).thenReturn(Optional.of(booking));
        when(paymentRepo.findByBookingBookingId(1)).thenReturn(new ArrayList<>());
        when(ticketRepo.findAllByBookingBookingId(1)).thenReturn(new ArrayList<>());

        String result = bookingService.cancelTicket(1, "test");

        assertEquals("Booking cancelled successfully", result);
        assertEquals(BookingStatus.CANCELLED, booking.getStatus());
        assertFalse(seat.isBooked());
        verify(bookingRepo).save(booking);
    }

    @Test
    void testCancelBookingFailsWhenNotOwner() {
        User owner = new User();
        owner.setUsername("owner");

        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setUser(owner);

        when(bookingRepo.findById(1)).thenReturn(Optional.of(booking));

        assertThrows(BusinessException.class, () -> {
            bookingService.cancelTicket(1, "wrong_user");
        });
    }
}