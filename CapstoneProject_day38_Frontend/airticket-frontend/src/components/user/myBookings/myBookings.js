import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaPlaneDeparture,
  FaCalendarAlt,
  FaChair,
  FaRupeeSign,
  FaStar,
  FaExchangeAlt,
  FaPlane,
  FaCreditCard
} from "react-icons/fa";
import "../../../styles/booking.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/bookings/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      console.log("Raw Bookings data:", response.data);
      
      const processedBookings = response.data.map(booking => {
        let passengerSeats = [];
        let departureSeatsList = [];
        let returnSeatsList = [];
        
        const tripType = booking.tripType || "ONE_WAY";
        
        // Parse passenger details JSON
        if (booking.passengerDetailsJson) {
          try {
            const passengers = JSON.parse(booking.passengerDetailsJson);
            console.log(`Booking ${booking.bookingId} passengers:`, passengers);
            
            passengerSeats = passengers.map((p, idx) => {
              // Get departure seat (seatId or seatNumber)
              const departureSeat = p.seatId || p.seatNumber || p.departureSeatId;
              // Get return seat (returnSeatId or returnSeatNumber)
              const returnSeat = p.returnSeatId || p.returnSeatNumber;
              
              if (departureSeat) departureSeatsList.push(departureSeat);
              if (returnSeat) returnSeatsList.push(returnSeat);
              
              return {
                name: p.name || `Passenger ${idx + 1}`,
                type: p.type || "ADULT",
                departureSeat: departureSeat,
                returnSeat: returnSeat
              };
            });
          } catch (e) {
            console.error("Error parsing passenger details:", e);
          }
        }
        
        // Also check seats array from booking (fallback)
        if (booking.seats && booking.seats.length > 0) {
          booking.seats.forEach(seat => {
            if (seat.seatNumber && !departureSeatsList.includes(seat.seatNumber)) {
              departureSeatsList.push(seat.seatNumber);
            }
          });
        }
        
        return { 
          ...booking, 
          tripType: tripType,
          passengerSeats,
          departureSeats: departureSeatsList.join(", "),
          returnSeats: returnSeatsList.join(", ")
        };
      });
      
      console.log("Processed bookings:", processedBookings);
      setBookings(processedBookings);
    } catch (error) {
      console.log("Error fetching bookings:", error);
    }
  };

  const cancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await axios.put(
          `http://localhost:4142/bookings/cancel/${bookingId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        alert("Booking Cancelled Successfully");
        fetchBookings();
      } catch (error) {
        console.log(error);
        alert("Cancellation Failed");
      }
    }
  };

  const getStatusClass = (status) => {
    if (status === "CONFIRMED") return "confirmed-badge";
    if (status === "PENDING") return "pending-badge";
    return "cancelled-badge";
  };

  const getStatusText = (status) => {
    if (status === "CONFIRMED") return "✅ Confirmed";
    if (status === "PENDING") return "⏳ Pending Payment";
    return "❌ Cancelled";
  };

  const getTripTypeIcon = (tripType) => {
    return tripType === "ROUND_TRIP" ? <FaExchangeAlt /> : <FaPlane />;
  };

  return (
    <div className="booking-page">
      <div className="container py-5">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="fw-bold text-primary">
              ✈ My Bookings
            </h2>
            <p className="text-muted">
              Manage your upcoming journeys
            </p>
          </div>
          <button
            className="btn btn-dark px-4"
            onClick={() => navigate("/search")}
          >
            ← Search Flights
          </button>
        </div>

        {/* Empty State */}
        {bookings.length === 0 ? (
          <div className="text-center mt-5">
            <img
              src="https://www.pngall.com/wp-content/uploads/2/Airplane-PNG-Pic.png"
              alt="plane"
              className="plane-image"
            />
            <h4 className="mt-4">No Bookings Found</h4>
            <p className="text-muted">Book your next adventure ✈</p>
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking.bookingId} className="premium-booking-card mb-4">
              {/* Trip Type Badge */}
              <div className="trip-type-badge mb-3">
                <span className={`trip-badge ${booking.tripType === "ROUND_TRIP" ? "round-trip" : "one-way"}`}>
                  {getTripTypeIcon(booking.tripType)} {booking.tripType === "ROUND_TRIP" ? "Round Trip" : "One Way"}
                </span>
                {booking.tripType === "ROUND_TRIP" && (
                  <span className="discount-badge">✨ 5% Discount Applied</span>
                )}
                <span className={`status-badge ${getStatusClass(booking.status)} ms-auto`}>
                  {getStatusText(booking.status)}
                </span>
              </div>

              {/* Departure Flight Section */}
              <div className="flight-segment departure-segment">
                <div className="segment-header">
                  <h5 className="text-primary">
                    <FaPlaneDeparture /> Departure Flight
                  </h5>
                  <p className="flight-number">Flight: {booking.flight?.flightNumber}</p>
                </div>
                
                <div className="route-section mb-3">
                  <div className="route-city">{booking.flight?.route?.origin}</div>
                  <div className="route-plane-line">
                    <FaPlaneDeparture />
                    <div className="line"></div>
                  </div>
                  <div className="route-city">{booking.flight?.route?.destination}</div>
                </div>

                {/* Fare Information */}
                <div className="fare-info mb-3">
                  <div className="row text-center">
                    <div className="col-3">
                      <small>Economy</small>
                      <p className="fw-bold text-success">₹{booking.flight?.economyFare || 0}</p>
                    </div>
                    <div className="col-3">
                      <small>Premium</small>
                      <p className="fw-bold text-success">₹{booking.flight?.premiumFare || 0}</p>
                    </div>
                    <div className="col-3">
                      <small>Business</small>
                      <p className="fw-bold text-success">₹{booking.flight?.businessFare || 0}</p>
                    </div>
                    <div className="col-3">
                      <small>First Class</small>
                      <p className="fw-bold text-success">₹{booking.flight?.firstClassFare || 0}</p>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="info-card">
                      <FaCalendarAlt className="info-icon" />
                      <div>
                        <span className="info-label">Departure Date</span>
                        <p className="info-value">{booking.departureDate || booking.bookingDate?.substring(0,10)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="info-card">
                      <FaChair className="info-icon" />
                      <div>
                        <span className="info-label">Seat Numbers</span>
                        <p className="info-value" style={{ color: '#28a745', fontWeight: 'bold' }}>
                          {booking.departureSeats || "Not assigned"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Return Flight Section (ONLY for Round Trip) */}
              {booking.tripType === "ROUND_TRIP" && (
                <div className="flight-segment return-segment mt-4">
                  <div className="segment-header">
                    <h5 className="text-success">
                      <FaPlane /> Return Flight
                    </h5>
                    <p className="flight-number">Flight: {booking.returnFlightId || booking.flight?.flightNumber}</p>
                  </div>
                  
                  <div className="route-section mb-3">
                    <div className="route-city">{booking.flight?.route?.destination}</div>
                    <div className="route-plane-line">
                      <FaPlane />
                      <div className="line"></div>
                    </div>
                    <div className="route-city">{booking.flight?.route?.origin}</div>
                  </div>

                  {/* Return Fare Information */}
                  <div className="fare-info mb-3">
                    <div className="row text-center">
                      <div className="col-3">
                        <small>Economy</small>
                        <p className="fw-bold text-success">₹{booking.flight?.economyFare || 0}</p>
                      </div>
                      <div className="col-3">
                        <small>Premium</small>
                        <p className="fw-bold text-success">₹{booking.flight?.premiumFare || 0}</p>
                      </div>
                      <div className="col-3">
                        <small>Business</small>
                        <p className="fw-bold text-success">₹{booking.flight?.businessFare || 0}</p>
                      </div>
                      <div className="col-3">
                        <small>First Class</small>
                        <p className="fw-bold text-success">₹{booking.flight?.firstClassFare || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="info-card">
                        <FaCalendarAlt className="info-icon" />
                        <div>
                          <span className="info-label">Return Date</span>
                          <p className="info-value">{booking.returnDate || "N/A"}</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="info-card">
                        <FaChair className="info-icon" />
                        <div>
                          <span className="info-label">Seat Numbers</span>
                          <p className="info-value" style={{ color: '#28a745', fontWeight: 'bold' }}>
                            {booking.returnSeats || "Not assigned"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Passenger Details Table */}
              {booking.passengerSeats && booking.passengerSeats.length > 0 && (
                <div className="passenger-details-table mt-4">
                  <h6>Passenger Details</h6>
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Passenger Name</th>
                        <th>Type</th>
                        <th>Departure Seat</th>
                        {booking.tripType === "ROUND_TRIP" && <th>Return Seat</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {booking.passengerSeats.map((passenger, idx) => (
                        <tr key={idx}>
                          <td>{passenger.name || `Passenger ${idx + 1}`}</td>
                          <td>{passenger.type || "ADULT"}</td>
                          <td className="seat-cell">{passenger.departureSeat || "❌"}</td>
                          {booking.tripType === "ROUND_TRIP" && (
                            <td className="seat-cell">{passenger.returnSeat || "❌"}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Total Amount */}
              <div className="total-amount-section mt-3 pt-3 border-top">
                <strong>Total Amount: </strong>
                <span className="total-price">₹{booking.totalAmount?.toLocaleString() || 0}</span>
              </div>

              {/* Action Buttons */}
              <div className="d-flex justify-content-end gap-2 mt-3">
                {booking.status === "PENDING" && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => navigate("/payment", { 
                      state: { 
                        bookingId: booking.bookingId, 
                        amount: booking.totalAmount 
                      } 
                    })}
                  >
                    <FaCreditCard className="me-1" /> Pay Now
                  </button>
                )}
                
                <button
                  className="btn btn-outline-info btn-sm"
                  onClick={() => navigate("/tickets", { state: { bookingId: booking.bookingId } })}
                >
                  View Tickets
                </button>
                
                {booking.status !== "CANCELLED" && booking.status !== "PENDING" && (
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => cancelBooking(booking.bookingId)}
                  >
                    Cancel Booking
                  </button>
                )}
                
                {booking.status === "CONFIRMED" && (
                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => navigate("/submitfeedback", { 
                      state: { bookingId: booking.bookingId } 
                    })}
                  >
                    <FaStar /> Give Feedback
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyBookings;