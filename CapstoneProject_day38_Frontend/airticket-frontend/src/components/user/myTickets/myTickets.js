import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlane, FaQrcode, FaDownload, FaEnvelope, FaExchangeAlt } from "react-icons/fa";
import "../../../styles/booking.css";

function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/tickets/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      console.log("Tickets data:", response.data);
      setTickets(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTicket = (ticket) => {
    const ticketContent = `
      SIMPLYFLY BOARDING PASS
      ========================
      
      Passenger: ${ticket.passengerName}
      Ticket No: ${ticket.ticketNumber}
      Flight: ${ticket.flightName} (${ticket.flightNumber})
      Route: ${ticket.origin} → ${ticket.destination}
      Date: ${ticket.departureTime}
      Seat: ${ticket.seatNumber}
      Status: ${ticket.status}
      
      Thank you for flying with SimplyFly! ✈
    `;
    
    const blob = new Blob([ticketContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ticket_${ticket.ticketNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="tickets-page">
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tickets-page">
      <div className="container py-5">
        {/* Header */}
        <div className="d-flex justify-content-between mb-4">
          <div>
            <h2>🎫 My Tickets</h2>
            <p className="text-muted">Your boarding passes for upcoming flights</p>
          </div>
          <button className="btn btn-light" onClick={() => navigate("/search")}>
            ← Back to Search
          </button>
        </div>

        {tickets.length === 0 ? (
          <div className="text-center mt-5">
            <img
              src="https://www.pngall.com/wp-content/uploads/2/Airplane-PNG-Pic.png"
              alt="no tickets"
              style={{ width: "150px", opacity: 0.5 }}
            />
            <h4 className="mt-4">No tickets found</h4>
            <p className="text-muted">Book a flight to generate tickets ✈</p>
            <button className="btn btn-primary mt-2" onClick={() => navigate("/search")}>
              Search Flights
            </button>
          </div>
        ) : (
          <div className="row">
            {tickets.map((ticket, idx) => (
              <div key={idx} className="col-md-6 col-lg-4 mb-4">
                <div className="ticket-card premium">
                  {/* Airline Header */}
                  <div className="ticket-airline">
                    <h3>✈ SimplyFly</h3>
                    <div className="ticket-status">{ticket.status}</div>
                  </div>

                  {/* Trip Type Indicator */}
                  <div className="trip-type-indicator">
                    {ticket.tripType === "ROUND_TRIP" ? (
                      <span className="round-trip-badge"><FaExchangeAlt /> Round Trip</span>
                    ) : (
                      <span className="one-way-badge">One Way</span>
                    )}
                  </div>

                  {/* Passenger Info */}
                  <div className="ticket-passenger">
                    <div className="passenger-name">
                      <span className="label">Passenger</span>
                      <strong>{ticket.passengerName}</strong>
                    </div>
                    <div className="passenger-age">
                      <span className="label">Age</span>
                      <span>{ticket.passengerAge}</span>
                    </div>
                  </div>

                  {/* Flight Info */}
                  <div className="ticket-flight">
                    <div className="flight-number">
                      <span className="label">Flight</span>
                      <strong>{ticket.flightName}</strong>
                      <small>({ticket.flightNumber})</small>
                    </div>
                    <div className="flight-route">
                      <div className="origin">{ticket.origin}</div>
                      <div className="flight-line">
                        <FaPlane />
                        <div className="dotted-line"></div>
                      </div>
                      <div className="destination">{ticket.destination}</div>
                    </div>
                    <div className="flight-datetime">
                      <span className="label">Departure</span>
                      <strong>{ticket.departureTime}</strong>
                    </div>
                  </div>

                  {/* Seat & Boarding */}
                  <div className="ticket-seat">
                    <div className="seat-number">
                      <span className="label">Seat</span>
                      <h2>{ticket.seatNumber}</h2>
                    </div>
                    <div className="boarding-status">
                      <div className="boarding-time">Boarding: 30 min before</div>
                      <div className="gate">Gate: A12</div>
                    </div>
                  </div>

                  {/* Barcode */}
                  <div className="ticket-barcode">
                    <FaQrcode className="barcode-icon" />
                    <div className="barcode-line">
                      {ticket.ticketNumber?.split('-')[1] || "XXXXXX"}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="ticket-actions">
                    <button className="action-btn" onClick={() => downloadTicket(ticket)}>
                      <FaDownload /> Download
                    </button>
                    <button className="action-btn" onClick={() => {
                      navigator.clipboard.writeText(ticket.ticketNumber);
                      alert("Ticket number copied!");
                    }}>
                      <FaEnvelope /> Share
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyTickets;