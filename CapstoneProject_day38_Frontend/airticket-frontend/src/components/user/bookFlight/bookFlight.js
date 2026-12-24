import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { FaPlane, FaWifi, FaChargingStation, FaUtensils, FaTv, FaFemale, FaMale, FaTrash, FaUserPlus, FaCheckCircle } from "react-icons/fa";
import "../../../styles/booking.css";

function BookFlight() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const departureFlight = location.state?.flightData;
  const returnFlight = location.state?.returnFlightData;
  const departureDate = location.state?.departureDate;
  const returnDate = location.state?.returnDate;
  const tripType = location.state?.tripType || "ONE_WAY";

  const token = localStorage.getItem("token");

  const [departureSeats, setDepartureSeats] = useState([]);
  const [returnSeats, setReturnSeats] = useState([]);
  const [passengers, setPassengers] = useState([
    {
      id: 1,
      name: "",
      age: "",
      gender: "male",
      departureSeatId: "",
      returnSeatId: "",
      travelClass: "ECONOMY",
      type: "ADULT"
    }
  ]);

  const [currentPassengerIndex, setCurrentPassengerIndex] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [activeFlight, setActiveFlight] = useState("departure");
  const [showPassengerModal, setShowPassengerModal] = useState(false);

  useEffect(() => {
    if (!departureFlight) {
      navigate("/search");
      return;
    }
    fetchSeats();
  }, [departureFlight]);

  useEffect(() => {
    calculateTotal();
  }, [passengers, departureFlight, returnFlight, tripType]);

  // ✅ FIXED: Fetch ALL seats (including booked) so they show as red
  const fetchSeats = async () => {
    try {
      // Changed from /seats/available/ to /seats/flight/ to get ALL seats
      const depResponse = await axios.get(
        `http://localhost:4142/seats/flight/${departureFlight.flightId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("All departure seats (booked will show as red):", depResponse.data);
      setDepartureSeats(depResponse.data);

      if (tripType === "ROUND_TRIP" && returnFlight) {
        const retResponse = await axios.get(
          `http://localhost:4142/seats/flight/${returnFlight.flightId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setReturnSeats(retResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      {
        id: passengers.length + 1,
        name: "",
        age: "",
        gender: "male",
        departureSeatId: "",
        returnSeatId: "",
        travelClass: "ECONOMY",
        type: "ADULT"
      }
    ]);
    setCurrentPassengerIndex(passengers.length);
    setShowPassengerModal(true);
  };

  const removePassenger = (index) => {
    if (passengers.length === 1) {
      alert("You need at least one passenger");
      return;
    }
    const updated = [...passengers];
    updated.splice(index, 1);
    setPassengers(updated);
    if (currentPassengerIndex >= updated.length) {
      setCurrentPassengerIndex(Math.max(0, updated.length - 1));
    }
  };

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

// 👇 FIRST paste this
const isSeatAllowed = (seatNumber) => {
  const passenger = passengers[currentPassengerIndex];
  const row = parseInt(seatNumber.match(/\d+/)[0]);

  switch (passenger.travelClass) {
    case "FIRST_CLASS":
      return row >= 1 && row <= 2;

    case "BUSINESS":
      return row >= 3 && row <= 6;

    case "ECONOMY":
    case "PREMIUM_ECONOMY":
      return row >= 7;

    default:
      return false;
  }
};

// 👇 THEN only one selectSeat function
const selectSeat = (seatNumber, flightType) => {

  if (!isSeatAllowed(seatNumber)) {
    alert("Please select a seat from your selected travel class.");
    return;
  }

  const updated = [...passengers];
  const currentPassenger = updated[currentPassengerIndex];

  const isTaken = passengers.some(
    (p, idx) =>
      idx !== currentPassengerIndex &&
      (flightType === "departure"
        ? p.departureSeatId
        : p.returnSeatId) === seatNumber
  );

  if (isTaken) {
    alert("This seat is already selected by another passenger!");
    return;
  }

  if (flightType === "departure") {
    currentPassenger.departureSeatId = seatNumber;
  } else {
    currentPassenger.returnSeatId = seatNumber;
  }

  setPassengers(updated);
};

  const calculateTotal = () => {
    let total = 0;
    passengers.forEach((p) => {
      let departurePrice = departureFlight?.economyFare || 0;
      if (p.travelClass === "PREMIUM_ECONOMY") departurePrice = departureFlight?.premiumFare || 0;
      else if (p.travelClass === "BUSINESS") departurePrice = departureFlight?.businessFare || 0;
      else if (p.travelClass === "FIRST_CLASS") departurePrice = departureFlight?.firstClassFare || 0;
      
      if (p.type === "CHILD") departurePrice *= 0.75;
      if (p.type === "INFANT") departurePrice *= 0.10;
      total += departurePrice;

      if (tripType === "ROUND_TRIP" && returnFlight) {
        let returnPrice = returnFlight?.economyFare || 0;
        if (p.travelClass === "PREMIUM_ECONOMY") returnPrice = returnFlight?.premiumFare || 0;
        else if (p.travelClass === "BUSINESS") returnPrice = returnFlight?.businessFare || 0;
        else if (p.travelClass === "FIRST_CLASS") returnPrice = returnFlight?.firstClassFare || 0;
        
        if (p.type === "CHILD") returnPrice *= 0.75;
        if (p.type === "INFANT") returnPrice *= 0.10;
        total += returnPrice;
      }
    });
    if (tripType === "ROUND_TRIP") total = total * 0.95;
    setTotalAmount(Math.round(total));
  };

  const bookFlight = async () => {
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name) {
        alert(`Please enter name for passenger ${i + 1}`);
        setCurrentPassengerIndex(i);
        setShowPassengerModal(true);
        return;
      }
      if (!p.departureSeatId) {
        alert(`Please select departure seat for passenger ${i + 1}`);
        return;
      }
      if (tripType === "ROUND_TRIP" && !p.returnSeatId) {
        alert(`Please select return seat for passenger ${i + 1}`);
        return;
      }
    }

    try {
      const passengersForBackend = passengers.map(p => ({
        name: p.name,
        age: parseInt(p.age),
        seatId: p.departureSeatId,
        travelClass: p.travelClass,
        type: p.type
      }));

      const requestBody = {
        flightId: departureFlight.flightId,
        tripType: tripType,
        departureDate: departureDate,
        passengers: passengersForBackend
      };
      
      if (tripType === "ROUND_TRIP" && returnFlight) {
        requestBody.returnFlightId = returnFlight.flightId;
        requestBody.returnDate = returnDate;
        passengersForBackend.forEach((p, idx) => {
          p.returnSeatId = passengers[idx].returnSeatId;
        });
      }

      console.log("Request body:", requestBody);
      
      const response = await axios.post(
        "http://localhost:4142/bookings",
        requestBody,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigate("/payment", {
        state: {
          bookingId: response.data.bookingId,
          amount: response.data.totalAmount
        }
      });

    } catch (error) {
      console.log("Error response:", error.response);
      console.log("Error data:", error.response?.data);
      alert("Booking Failed: " + (error.response?.data?.message || error.response?.data || "Unknown error"));
    }
  };

  const currentSeats = activeFlight === "departure" ? departureSeats : returnSeats;
  const currentFlight = activeFlight === "departure" ? departureFlight : returnFlight;

  const seatsByRow = {};
  currentSeats.forEach(seat => {
    const rowMatch = seat.seatNumber?.match(/([A-Z]+)(\d+)/);
    if (rowMatch) {
      const row = rowMatch[2];
      const col = rowMatch[1];
      if (!seatsByRow[row]) seatsByRow[row] = [];
      seatsByRow[row].push({ ...seat, col });
    }
  });

  const sortedRows = Object.keys(seatsByRow).sort((a, b) => parseInt(a) - parseInt(b));

  const isSeatSelected = (seatNumber) => {
    return passengers.some(p => 
      (activeFlight === "departure" ? p.departureSeatId : p.returnSeatId) === seatNumber
    );
  };

  const isSeatTakenByOther = (seatNumber) => {
    return passengers.some((p, idx) => 
      idx !== currentPassengerIndex && 
      (activeFlight === "departure" ? p.departureSeatId : p.returnSeatId) === seatNumber
    );
  };

  const getSeatClass = (seat) => {
    if (seat.booked) return "seat-booked";
    if (isSeatSelected(seat.seatNumber)) return "seat-selected";
    if (isSeatTakenByOther(seat.seatNumber)) return "seat-taken";
    return "seat-available";
  };

  return (
    <div className="booking-container">
      {/* Header */}
      <div className="booking-header">
        <button className="back-btn" onClick={() => navigate("/search")}>
          ← Back to Search
        </button>
        <div className="flight-info">
          <div className="flight-route">
            <span>{currentFlight?.route?.origin}</span>
            <FaPlane className="plane-icon" />
            <span>{currentFlight?.route?.destination}</span>
          </div>
          <div className="flight-date">
            📅 {activeFlight === "departure" ? departureDate : returnDate}
          </div>
        </div>
      </div>

      {/* Fare Info Display */}
      <div className="fare-info-container">
        <div className="fare-info-card">
          <h4>✈ Fare Details</h4>
          <div className="row text-center">
            <div className="col-3">
              <small>Economy</small>
              <p className="fw-bold text-success">₹{departureFlight?.economyFare}</p>
            </div>
            <div className="col-3">
              <small>Premium</small>
              <p className="fw-bold text-success">₹{departureFlight?.premiumFare}</p>
            </div>
            <div className="col-3">
              <small>Business</small>
              <p className="fw-bold text-success">₹{departureFlight?.businessFare}</p>
            </div>
            <div className="col-3">
              <small>First Class</small>
              <p className="fw-bold text-success">₹{departureFlight?.firstClassFare}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="booking-main">
        {/* Passenger Sidebar */}
        <div className="passenger-sidebar">
          <h3>👥 Travellers</h3>
          <div className="passenger-list">
            {passengers.map((p, idx) => (
              <div 
                key={idx} 
                className={`passenger-item ${currentPassengerIndex === idx ? "active" : ""}`}
                onClick={() => {
                  setCurrentPassengerIndex(idx);
                  setShowPassengerModal(true);
                }}
              >
                <div className="passenger-avatar">
                  {p.gender === "male" ? <FaMale /> : <FaFemale />}
                </div>
                <div className="passenger-info">
                  <div className="passenger-name">{p.name || `Passenger ${idx + 1}`}</div>
                  <div className="passenger-details">
                    {p.type} • {p.age || "?"} yrs
                  </div>
                  <div className="passenger-seat-info">
                    Seat: {activeFlight === "departure" ? (p.departureSeatId || "❌") : (p.returnSeatId || "❌")}
                  </div>
                </div>
                {passengers.length > 1 && (
                  <button 
                    className="remove-passenger-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePassenger(idx);
                    }}
                  >
                    <FaTrash />
                  </button>
                )}
                {p.departureSeatId && <FaCheckCircle className="completed-icon" />}
              </div>
            ))}
          </div>
          
          <button className="add-passenger-btn" onClick={addPassenger}>
            <FaUserPlus /> Add Passenger
          </button>

          <div className="price-summary">
            <h4>Total Amount</h4>
            <div className="total-amount">₹{totalAmount.toLocaleString()}</div>
            {tripType === "ROUND_TRIP" && <small>✨ 5% round trip discount applied</small>}
          </div>
        </div>

        {/* Passenger Details Modal */}
        {showPassengerModal && (
          <div className="modal-overlay" onClick={() => setShowPassengerModal(false)}>
            <div className="passenger-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Passenger {currentPassengerIndex + 1} Details</h3>
                <button className="modal-close" onClick={() => setShowPassengerModal(false)}>×</button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    placeholder="Enter passenger's full name"
                    value={passengers[currentPassengerIndex]?.name || ""}
                    onChange={(e) => handlePassengerChange(currentPassengerIndex, "name", e.target.value)}
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      placeholder="Age"
                      value={passengers[currentPassengerIndex]?.age || ""}
                      onChange={(e) => handlePassengerChange(currentPassengerIndex, "age", e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Gender</label>
                    <div className="gender-selector">
                      <button 
                        className={`gender-btn ${passengers[currentPassengerIndex]?.gender === "male" ? "active" : ""}`}
                        onClick={() => handlePassengerChange(currentPassengerIndex, "gender", "male")}
                      >
                        <FaMale /> Male
                      </button>
                      <button 
                        className={`gender-btn ${passengers[currentPassengerIndex]?.gender === "female" ? "active" : ""}`}
                        onClick={() => handlePassengerChange(currentPassengerIndex, "gender", "female")}
                      >
                        <FaFemale /> Female
                      </button>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Passenger Type</label>
                    <select
                      value={passengers[currentPassengerIndex]?.type || "ADULT"}
                      onChange={(e) => handlePassengerChange(currentPassengerIndex, "type", e.target.value)}
                    >
                      <option value="ADULT">Adult (12+ years)</option>
                      <option value="CHILD">Child (2-11 years)</option>
                      <option value="INFANT">Infant (0-2 years)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Travel Class</label>
                    <select
                      value={passengers[currentPassengerIndex]?.travelClass || "ECONOMY"}
                      onChange={(e) => handlePassengerChange(currentPassengerIndex, "travelClass", e.target.value)}
                    >
                      <option value="ECONOMY">Economy</option>
                      <option value="PREMIUM_ECONOMY">Premium Economy</option>
                      <option value="BUSINESS">Business</option>
                      <option value="FIRST_CLASS">First Class</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="cancel-btn" onClick={() => setShowPassengerModal(false)}>Cancel</button>
                <button className="save-btn" onClick={() => setShowPassengerModal(false)}>Save & Continue</button>
              </div>
            </div>
          </div>
        )}

        {/* Seat Map */}
        <div className="seat-map-container">
          <div className="flight-switch">
            <button 
              className={`switch-btn ${activeFlight === "departure" ? "active" : ""}`}
              onClick={() => setActiveFlight("departure")}
            >
              ✈ Departure: {departureFlight?.flightNumber}
            </button>
            {tripType === "ROUND_TRIP" && returnFlight && (
              <button 
                className={`switch-btn ${activeFlight === "return" ? "active" : ""}`}
                onClick={() => setActiveFlight("return")}
              >
                🔄 Return: {returnFlight?.flightNumber}
              </button>
            )}
          </div>

          <div className="seat-map">
            <div className="aircraft-header">
              <div className="aircraft-type">Airbus A320</div>
              <div className="aircraft-features">
                <span><FaWifi /> WiFi</span>
                <span><FaChargingStation /> Power</span>
                <span><FaUtensils /> Meal</span>
                <span><FaTv /> Entertainment</span>
              </div>
            </div>

            <div className="seat-legend">
              <div className="legend-item"><div className="legend-box available"></div><span>Available</span></div>
              <div className="legend-item"><div className="legend-box selected"></div><span>Your Seat</span></div>
              <div className="legend-item"><div className="legend-box booked"></div><span>Booked</span></div>
              <div className="legend-item"><div className="legend-box taken"></div><span>Taken by other</span></div>
            </div>

            <div className="aircraft-cabin">
              {/* First Class */}
              <div className="cabin-section first-class">
                <div className="cabin-label">FIRST CLASS</div>
                {sortedRows.slice(0, 2).map(rowNum => (
                  <div key={rowNum} className="seat-row">
                    <div className="row-number">{rowNum}</div>
                    {['A', 'B', 'C', 'D'].map(col => {
                      const seat = seatsByRow[rowNum]?.find(s => s.col === col);
                      if (!seat) return <div key={col} className="seat-empty"></div>;
                      return (
                        <div 
                          key={col} 
                          className={`seat ${getSeatClass(seat)}`}
                         onClick={() =>
  !seat.booked &&
  !isSeatTakenByOther(seat.seatNumber) &&
  isSeatAllowed(seat.seatNumber) &&
  selectSeat(seat.seatNumber, activeFlight)
}
                        >
                          {seat.seatNumber}
                          {isSeatSelected(seat.seatNumber) && <div className="seat-check">✓</div>}
                        </div>
                      );
                    })}
                    <div className="row-number">{rowNum}</div>
                  </div>
                ))}
              </div>

              {/* Business Class */}
              <div className="cabin-section business-class">
                <div className="cabin-label">BUSINESS CLASS</div>
                {sortedRows.slice(2, 6).map(rowNum => (
                  <div key={rowNum} className="seat-row">
                    <div className="row-number">{rowNum}</div>
                    {['A', 'B', 'C', 'D', 'E', 'F'].map(col => {
                      const seat = seatsByRow[rowNum]?.find(s => s.col === col);
                      if (!seat) return <div key={col} className="seat-empty"></div>;
                      return (
                        <div 
                          key={col} 
                          className={`seat ${getSeatClass(seat)}`}
                          onClick={() =>
  !seat.booked &&
  !isSeatTakenByOther(seat.seatNumber) &&
  isSeatAllowed(seat.seatNumber) &&
  selectSeat(seat.seatNumber, activeFlight)
}
                        >
                          {seat.seatNumber}
                          {isSeatSelected(seat.seatNumber) && <div className="seat-check">✓</div>}
                        </div>
                      );
                    })}
                    <div className="row-number">{rowNum}</div>
                  </div>
                ))}
              </div>

              {/* Economy Class */}
              <div className="cabin-section economy-class">
                <div className="cabin-label">ECONOMY CLASS</div>
                {sortedRows.slice(6).map(rowNum => (
                  <div key={rowNum} className="seat-row">
                    <div className="row-number">{rowNum}</div>
                    {['A', 'B', 'C', 'D', 'E', 'F'].map(col => {
                      const seat = seatsByRow[rowNum]?.find(s => s.col === col);
                      if (!seat) {
                        if (col === 'C') return <div key={col} className="seat-aisle"></div>;
                        return <div key={col} className="seat-empty"></div>;
                      }
                      return (
                        <div 
                          key={col} 
                          className={`seat ${getSeatClass(seat)}`}
                          onClick={() =>
  !seat.booked &&
  !isSeatTakenByOther(seat.seatNumber) &&
  isSeatAllowed(seat.seatNumber) &&
  selectSeat(seat.seatNumber, activeFlight)
}
                        >
                          {seat.seatNumber}
                          {isSeatSelected(seat.seatNumber) && <div className="seat-check">✓</div>}
                        </div>
                      );
                    })}
                    <div className="row-number">{rowNum}</div>
                  </div>
                ))}
              </div>

              <div className="aircraft-tail">✈ Tail</div>
            </div>
          </div>

          <button className="proceed-btn" onClick={bookFlight}>
            Proceed to Payment → ₹{totalAmount.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookFlight;