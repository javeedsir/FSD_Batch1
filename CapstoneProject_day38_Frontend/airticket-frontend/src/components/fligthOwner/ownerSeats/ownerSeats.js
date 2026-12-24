import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/booking.css";

function OwnerSeats() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [flights, setFlights] = useState([]);
  const [seats, setSeats] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState("");
  const [totalSeatsToGenerate, setTotalSeatsToGenerate] = useState(60); // Default 60
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/flights/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setFlights(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSeats = async (flightId) => {
    try {
      const response = await axios.get(
        `http://localhost:4142/seats/flight/${flightId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setSeats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const generateSeats = async () => {
    if (!selectedFlight) {
      alert("Select flight first");
      return;
    }

    if (!totalSeatsToGenerate || totalSeatsToGenerate < 1) {
      alert("Please enter valid number of seats");
      return;
    }

    try {
      await axios.post(
        `http://localhost:4142/seats/generate?flightId=${selectedFlight}&totalSeats=${totalSeatsToGenerate}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(`${totalSeatsToGenerate} seats generated successfully!`);
      setShowGenerateModal(false);
      fetchSeats(selectedFlight);

    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Seat generation failed");
    }
  };

  const totalSeats = seats.length;
  const bookedSeats = seats.filter(seat => seat.booked).length;
  const availableSeats = totalSeats - bookedSeats;

  return (
    <div className="container mt-4">
      <button
        className="btn btn-dark mb-3"
        onClick={() => navigate("/flightOwnerDashboard")}
      >
        ← Back Dashboard
      </button>

      <h2 className="mb-4">✈ Seat Operations</h2>

      {/* Flight Dropdown */}
      <select
        className="form-control mb-3"
        value={selectedFlight}
        onChange={(e) => {
          setSelectedFlight(e.target.value);
          fetchSeats(e.target.value);
        }}
      >
        <option value="">Select Flight</option>
        {flights.map((flight) => (
          <option key={flight.flightId} value={flight.flightId}>
            {flight.flightName} ({flight.flightNumber})
          </option>
        ))}
      </select>

      {/* Generate Seats Button */}
      <button
        className="btn btn-primary mb-4"
        onClick={() => setShowGenerateModal(true)}
      >
        Generate Seats
      </button>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h4>{totalSeats}</h4>
            <p>Total Seats</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h4>{bookedSeats}</h4>
            <p>Booked Seats</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <h4>{availableSeats}</h4>
            <p>Available Seats</p>
          </div>
        </div>
      </div>

      {/* Seat Map */}
      <div className="plane-layout">
        <div className="plane-front mb-4">✈ Flight Front</div>
        <div className="seat-layout">
          {seats.map((seat, index) => (
            <React.Fragment key={seat.seatId}>
              <button
                className={`flight-seat ${
                  seat.booked ? "booked-seat" : "available-seat"
                }`}
              >
                {seat.seatNumber}
              </button>
              {(index + 1) % 3 === 0 && <div className="aisle-gap"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Generate Seats Modal */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <div className="generate-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Generate Seats</h3>
              <button className="modal-close" onClick={() => setShowGenerateModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Flight: <strong>{flights.find(f => f.flightId === parseInt(selectedFlight))?.flightName}</strong></p>
              <div className="form-group">
                <label>Number of Seats to Generate</label>
                <input
                  type="number"
                  className="form-control"
                  value={totalSeatsToGenerate}
                  onChange={(e) => setTotalSeatsToGenerate(parseInt(e.target.value))}
                  min="1"
                  max="300"
                  placeholder="Enter seat count"
                />
                <small className="text-muted">Recommended: 60-180 seats per flight</small>
              </div>
              <div className="seat-preview">
                <p>Preview: Will generate seats like:</p>
                <div className="preview-seats">
                  <span className="badge bg-secondary">A1</span>
                  <span className="badge bg-secondary">B1</span>
                  <span className="badge bg-secondary">C1</span>
                  <span className="badge bg-secondary">...</span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowGenerateModal(false)}>Cancel</button>
              <button className="save-btn" onClick={generateSeats}>Generate Seats</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .generate-modal {
          background: white;
          border-radius: 16px;
          width: 450px;
          max-width: 90%;
          overflow: hidden;
        }
        .seat-preview {
          margin-top: 15px;
          padding: 10px;
          background: #f8f9fa;
          border-radius: 8px;
        }
        .preview-seats {
          margin-top: 8px;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
      `}</style>
    </div>
  );
}

export default OwnerSeats;