package com.hexaware.simplyfly.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import java.time.LocalDateTime;
import java.util.*;

import org.mockito.junit.jupiter.MockitoExtension;

import com.hexaware.simplyfly.model.*;
import com.hexaware.simplyfly.repository.*;
import com.hexaware.simplyfly.service.PaymentService;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @InjectMocks
    private PaymentService service;

    @Mock private PaymentRepository repo;
    @Mock private BookingRepository bookingRepo;
    @Mock private TicketRepository ticketRepo;
    @Mock private SeatRepository seatRepo;

    @Test
    void testCreatePayment() {
        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setTotalAmount(5000);
        booking.setStatus(BookingStatus.PENDING);

        when(bookingRepo.findById(1)).thenReturn(Optional.of(booking));
        when(repo.findByBookingBookingId(1)).thenReturn(new ArrayList<>());

        Payment payment = new Payment();
        payment.setPaymentId(1);
        payment.setBooking(booking);
        payment.setAmount(5000);
        payment.setPaymentStatus(PaymentStatus.PENDING);
        payment.setPaymentMode(PaymentMode.UPI);
        payment.setPaymentDate(LocalDateTime.now());

        when(repo.save(any(Payment.class))).thenReturn(payment);

        Payment result = service.createPayment(1, "UPI");

        assertNotNull(result);
        assertEquals(1, result.getPaymentId());
        assertEquals(PaymentStatus.PENDING, result.getPaymentStatus());
    }

    @Test
    void testCompletePayment() {
        // Route
        Route route = new Route();
        route.setOrigin("Chennai");
        route.setDestination("Delhi");

        // Flight
        Flight flight = new Flight();
        flight.setFlightId(1);
        flight.setFlightName("Indigo");
        flight.setFlightNumber("6E101");
        flight.setRoute(route);
        flight.setEconomyFare(1000);

        // Booking
        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setStatus(BookingStatus.PENDING);
        booking.setFlight(flight);
        booking.setTotalAmount(5000);

        booking.setPassengerDetailsJson("""
            [
              {
                "name":"John",
                "age":25,
                "seatId":"A1",
                "type":"ADULT",
                "travelClass":"ECONOMY"
              }
            ]
        """);

        // Payment
        Payment payment = new Payment();
        payment.setPaymentId(1);
        payment.setBooking(booking);
        payment.setPaymentStatus(PaymentStatus.PENDING);
        payment.setAmount(5000);

        when(repo.findById(1)).thenReturn(Optional.of(payment));
        when(repo.save(any(Payment.class))).thenReturn(payment);
        when(ticketRepo.saveAll(anyList())).thenReturn(List.of(new Ticket()));

        Payment result = service.completePayment(1);

        assertEquals(PaymentStatus.SUCCESS, result.getPaymentStatus());
        assertEquals(BookingStatus.CONFIRMED, booking.getStatus());
        verify(ticketRepo).saveAll(anyList());
    }

    @Test
    void testCreatePaymentFailsWhenBookingNotFound() {
        when(bookingRepo.findById(999)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> {
            service.createPayment(999, "UPI");
        });
    }

    @Test
    void testCreatePaymentFailsWhenBookingCancelled() {
        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setStatus(BookingStatus.CANCELLED);

        when(bookingRepo.findById(1)).thenReturn(Optional.of(booking));

        assertThrows(RuntimeException.class, () -> {
            service.createPayment(1, "UPI");
        });
    }

    @Test
    void testCreatePaymentReturnsExistingPayment() {
        Booking booking = new Booking();
        booking.setBookingId(1);
        booking.setStatus(BookingStatus.PENDING);

        Payment existingPayment = new Payment();
        existingPayment.setPaymentId(1);
        existingPayment.setPaymentStatus(PaymentStatus.PENDING);

        when(bookingRepo.findById(1)).thenReturn(Optional.of(booking));
        when(repo.findByBookingBookingId(1)).thenReturn(List.of(existingPayment));

        Payment result = service.createPayment(1, "UPI");

        assertNotNull(result);
        assertEquals(1, result.getPaymentId());
        assertEquals(PaymentStatus.PENDING, result.getPaymentStatus());
    }

    @Test
    void testCompletePaymentFailsWhenPaymentNotFound() {
        when(repo.findById(999)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> {
            service.completePayment(999);
        });
    }

    @Test
    void testCompletePaymentFailsWhenPaymentAlreadyCompleted() {
        Payment payment = new Payment();
        payment.setPaymentId(1);
        payment.setPaymentStatus(PaymentStatus.SUCCESS);

        when(repo.findById(1)).thenReturn(Optional.of(payment));

        assertThrows(RuntimeException.class, () -> {
            service.completePayment(1);
        });
    }
}