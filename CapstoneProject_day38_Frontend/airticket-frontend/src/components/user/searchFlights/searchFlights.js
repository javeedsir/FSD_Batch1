import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/user.css";

function SearchFlights() {
  const navigate = useNavigate();

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState("ONE_WAY");
  const today = new Date().toISOString().split("T")[0];
  const [flights, setFlights] = useState([]);
  const [returnFlights, setReturnFlights] = useState([]);
  const [selectedDeparture, setSelectedDeparture] = useState(null);

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const logoutUser = () => {
    localStorage.clear();
    navigate("/");
  };

  const formatDateTime = (dateTime) => {
  if (!dateTime) return "";

  return new Date(dateTime).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
};

const formatTime = (time) => {
  if (!time) return "";

  const [hour, minute] = time.split(":");

  const date = new Date();
  date.setHours(hour, minute);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
};

  const searchFlights = async () => {
    setFlights([]);
setReturnFlights([]);
setSelectedDeparture(null);
    if (!origin || !destination || !date) {
      alert("Please select origin, destination and date");
      return;
    }
    if (origin === destination) {
  alert("Origin and Destination cannot be the same!");
  return;
}

    // 👇 ADD THIS BLOCK HERE
  
  if (date < today) {
    alert("Past departure dates are not allowed!");
    return;
  }

  if (tripType === "ROUND_TRIP" && returnDate < date) {
    alert("Return date cannot be before departure date!");
    return;
  }


    if (tripType === "ROUND_TRIP" && !returnDate) {
      alert("Please select return date for round trip");
      return;
    }

    try {
      const response = await axios.get(
        "http://localhost:4142/flights/search",
        {
          params: {
            origin: origin,
            destination: destination,
            travelDate: date
          },
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setFlights(response.data);

      if (tripType === "ROUND_TRIP") {
        const returnResponse = await axios.get(
          "http://localhost:4142/flights/search",
          {
            params: {
              origin: destination,
              destination: origin,
              travelDate: returnDate
            },
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setReturnFlights(returnResponse.data);
      } else {
        setReturnFlights([]);
      }

      if (response.data.length === 0) {
        alert("No flights found");
      }
    } catch (error) {
      console.error("Search error:", error);
      alert("Error searching flights");
    }
  };

  const bookFlight = (flight, isReturn = false, returnFlightData = null) => {
    if (tripType === "ROUND_TRIP" && !isReturn) {
      alert("Please select your return flight first");
      return;
    }
    
    navigate("/bookFlight", {
      state: {
        flightData: flight,
        departureDate: date,
        returnDate: returnDate,
        tripType: tripType,
        returnFlightData: returnFlightData
      }
    });
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar px-4">
        <span className="navbar-brand fw-bold fs-4">✈ SimplyFly</span>
        <div className="ms-auto">
          <button className="btn btn-outline-light m-1" onClick={() => navigate("/profile")}>Profile</button>
          <button className="btn btn-outline-light m-1" onClick={() => navigate("/bookings")}>My Bookings</button>
          <button className="btn btn-outline-light m-1" onClick={() => navigate("/tickets")}>My Tickets</button>
          <button className="btn btn-outline-light m-1" onClick={() => navigate("/wallet")}>Wallet</button>
          <button className="btn btn-outline-light m-1" onClick={() => navigate("/roleRequest")}>Upgrade Role</button>
          <button className="btn btn-danger m-1" onClick={logoutUser}>Logout</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="dashboard-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="hero-title">Welcome {username}</h1>
              <h2>Lets have a new adventure..!</h2>
            </div>
            <div className="col-md-6 text-center">
              
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH BOX */}
      <div className="container search-box-container">
        <div className="search-home-card shadow-lg">
          <h3 className="text-center mb-4">Search Flights</h3>

          {/* TRIP TYPE SELECTOR */}
          <div className="row mb-4">
            <div className="col-md-12">
              <div className="trip-type-selector">
                <button
                  className={`trip-btn ${tripType === "ONE_WAY" ? "active" : ""}`}
                  onClick={() => {
                    setTripType("ONE_WAY");
                    setReturnDate("");
                  }}
                >
                  ✈ One Way
                </button>
                <button
                  className={`trip-btn ${tripType === "ROUND_TRIP" ? "active" : ""}`}
                  onClick={() => setTripType("ROUND_TRIP")}
                >
                  🔄 Round Trip
                </button>
              </div>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-md-3">
              <label className="fw-bold mb-2">From</label>
              <select
                className="form-control"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
              >
                <option value="">Select Origin</option>
                <option value="Chennai">Chennai</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>

            <div className="col-md-1 text-center mt-4">
              <button
                className="btn btn-primary rounded-circle"
                onClick={() => {
                  const temp = origin;
                  setOrigin(destination);
                  setDestination(temp);
                }}
              >
                ⇄
              </button>
            </div>

            <div className="col-md-3">
              <label className="fw-bold mb-2">To</label>
              <select
                className="form-control"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                <option value="">Select Destination</option>
                <option value="Chennai">Chennai</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>

            <div className="col-md-2">
  <label className="fw-bold mb-2">Departure Date</label>
  <input
    type="date"
    className="form-control"
    value={date}
    min={today}
    onChange={(e) => setDate(e.target.value)}
  />
</div>

            {tripType === "ROUND_TRIP" && (
              <div className="col-md-2">
                <label className="fw-bold mb-2">Return Date</label>
                <input
  type="date"
  className="form-control"
  value={returnDate}
  min={date || today}
  onChange={(e) => setReturnDate(e.target.value)}
/>
              </div>
            )}

            <div className={`${tripType === "ROUND_TRIP" ? "col-md-1" : "col-md-3"} mt-4`}>
              <button className="btn btn-primary w-100" onClick={searchFlights}>
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DEPARTURE FLIGHTS RESULTS */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">
          {tripType === "ROUND_TRIP" ? "✈ Departure Flights" : "Available Flights"}
        </h2>

        {flights.length === 0 && (
          <p className="text-center">Search flights to see results</p>
        )}

        {flights.map((flight) => (
          <div key={flight.flightId} className="flight-result-card mb-4">
            <div className="row align-items-center">
              <div className="col-md-3 text-center">

  <span
    className={`badge ${
      flight.flightType === "DAILY"
        ? "bg-success"
        : "bg-primary"
    }`}
  >
    {flight.flightType === "DAILY"
      ? "🟢 Daily Flight"
      : "🔵 Special Flight"}
  </span>

  <h4 className="mt-2">{flight.flightName}</h4>

  <p>{flight.flightNumber}</p>

</div>
              <div className="col-md-3 text-center">
                <h5>{flight.route?.origin}</h5>
                <p>✈</p>
                <h5>{flight.route?.destination}</h5>
              </div>
              <div className="col-md-2 text-center">

  <p className="mb-1">🛫 Departure</p>

  <strong>
  {flight.flightType === "DAILY"
    ? `Everyday • ${formatTime(flight.departureTime)}`
    : formatDateTime(flight.departureTime)}
</strong>
  <br />

  <p className="mb-1 mt-2">🛬 Arrival</p>

  <strong>
  {flight.flightType === "DAILY"
    ? `Everyday • ${formatTime(flight.arrivalTime)}`
    : formatDateTime(flight.arrivalTime)}
</strong>

</div>
              <div className="col-md-2 text-center">

  <p className="text-muted mb-1 fw-semibold">
    Starting From
  </p>

  <h3 className="fw-bold mb-0" style={{ color: "#0A3D91" }}>
    ₹{flight.economyFare}
  </h3>

  <p
  className="fw-bold mb-0 mt-1"
  style={{
    color: "#0A3D91",
    letterSpacing: "0.5px"
  }}
>
  💺 Economy Class
</p>

</div>
              <div className="col-md-2 text-center">
                <button
  className={
    selectedDeparture?.flightId === flight.flightId
      ? "btn btn-success"
      : "btn btn-primary"
  }
  onClick={() => {

    if (tripType === "ROUND_TRIP") {

      setSelectedDeparture(flight);

      document
        .getElementById("returnFlights")
        ?.scrollIntoView({
          behavior: "smooth"
        });

    } else {

      bookFlight(flight);

    }

  }}
>
  {selectedDeparture?.flightId === flight.flightId
    ? "✓ Selected"
    : tripType === "ROUND_TRIP"
    ? "Select Departure"
    : "Book Now"}
</button>
              </div>
            </div>
            <hr />

<div
  className="text-center fw-bold fs-4 py-2"
  style={{ color: "#0b3d91" }}
>
  💺 Economy ₹{flight.economyFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  ⭐ Premium ₹{flight.premiumFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  💼 Business ₹{flight.businessFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  👑 First ₹{flight.firstClassFare}

</div>
          </div>
        ))}
      </div>

      {/* RETURN FLIGHTS RESULTS - Only show for round trip */}
      {tripType === "ROUND_TRIP" && returnFlights.length > 0 && (
        <div
  className="container mt-5"
  id="returnFlights"
>
          <h2 className="text-center mb-4">🔄 Return Flights</h2>
          {returnFlights.map((flight) => (
            <div key={flight.flightId} className="flight-result-card mb-4" style={{ borderColor: "#28a745" }}>
              <div className="row align-items-center">
                <div className="col-md-3 text-center">

  <span
    className={`badge ${
      flight.flightType === "DAILY"
        ? "bg-success"
        : "bg-primary"
    }`}
  >
    {flight.flightType === "DAILY"
      ? "🟢 Daily Flight"
      : "🔵 Special Flight"}
  </span>

  <h4 className="mt-2">{flight.flightName}</h4>

  <p>{flight.flightNumber}</p>

</div>
                <div className="col-md-3 text-center">
                  <h5>{flight.route?.origin}</h5>
                  <p>✈</p>
                  <h5>{flight.route?.destination}</h5>
                </div>
                <div className="col-md-2 text-center">

  <p className="mb-1">🛫 Departure</p>

  <strong>
    {flight.flightType === "DAILY"
      ? `Everyday • ${formatTime(flight.departureTime)}`
      : formatDateTime(flight.departureTime)}
  </strong>

  <br />

  <p className="mb-1 mt-2">🛬 Arrival</p>

  <strong>
    {flight.flightType === "DAILY"
      ? `Everyday • ${formatTime(flight.arrivalTime)}`
      : formatDateTime(flight.arrivalTime)}
  </strong>

</div>
                <div className="col-md-2 text-center">

  <p className="text-muted mb-1 fw-semibold">
    Starting From
  </p>

  <h3 className="fw-bold mb-0" style={{ color: "#0A3D91" }}>
    ₹{flight.economyFare}
  </h3>

  <p
    className="fw-bold mb-0 mt-1"
    style={{
      color: "#0A3D91",
      letterSpacing: "0.5px"
    }}
  >
    💺 Economy Class
  </p>

</div>
                <div className="col-md-2 text-center">
                  <button
                    className="btn btn-success"
                    onClick={() => {
                      if (!selectedDeparture) {
    alert("Please select a departure flight first.");
    return;
  }
                      navigate("/bookFlight", {
                        state: {
                          flightData: selectedDeparture,
                          returnFlightData: flight,
                          departureDate: date,
                          returnDate: returnDate,
                          tripType: "ROUND_TRIP"
                        }
                      });
                    }}
                  >
                    Select Return
                  </button>
                </div>
              </div>
              <hr />

<div
  className="text-center fw-bold fs-4 py-2"
  style={{ color: "#0b3d91" }}
>
  💺 Economy ₹{flight.economyFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  ⭐ Premium ₹{flight.premiumFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  💼 Business ₹{flight.businessFare}
  &nbsp;&nbsp;|&nbsp;&nbsp;

  👑 First ₹{flight.firstClassFare}
</div>
            </div>
          ))}
        </div>
      )}

      {/* FEATURES */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-4"><div className="card text-center p-4 shadow"><h1>💸</h1><h4>Best Prices</h4></div></div>
          <div className="col-md-4"><div className="card text-center p-4 shadow"><h1>🔒</h1><h4>Secure Booking</h4></div></div>
          <div className="col-md-4"><div className="card text-center p-4 shadow"><h1>🕒</h1><h4>24/7 Support</h4></div></div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer-section text-white p-4 text-center">
        <h4>SimplyFly ✈</h4>
        
      </footer>
    </div>
  );
}

export default SearchFlights;