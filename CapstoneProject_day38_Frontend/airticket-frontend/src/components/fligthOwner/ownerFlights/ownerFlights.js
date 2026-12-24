import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OwnerFlights() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [flights, setFlights] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [flight, setFlight] = useState({
    flightName: "",
    flightNumber: "",
    departureTime: "",
    arrivalTime: "",
    flightType: "DAILY",
    economyFare: "",
    premiumFare: "",
    businessFare: "",
    firstClassFare: "",
    route: {
      routeId: ""
    }
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchFlights();
    fetchRoutes();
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

  const fetchRoutes = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/routes",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setRoutes(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "routeId") {
      setFlight({
        ...flight,
        route: {
          routeId: value
        }
      });
    } else {
      setFlight({
        ...flight,
        [name]: value
      });
    }
  };

  const addFlight = async () => {
    if (!flight.flightName.trim()) {
  alert("Please enter Flight Name");
  return;
}

if (!flight.flightNumber.trim()) {
  alert("Please enter Flight Number");
  return;
}

if (!flight.route.routeId) {
  alert("Please select a Route");
  return;
}

if (!flight.departureTime || !flight.arrivalTime) {
  alert("Please select Departure and Arrival date & time");
  return;
}
    if (flight.flightType === "SPECIAL") {

  const now = new Date();

  if (new Date(flight.departureTime) < now) {
    alert("Departure date & time cannot be in the past");
    return;
  }

  if (new Date(flight.arrivalTime) <= new Date(flight.departureTime)) {
    alert("Arrival date & time must be after departure");
    return;
  }

} else {

  if (flight.arrivalTime <= flight.departureTime) {
    alert("Arrival time must be after departure time");
    return;
  }

}
    try {
      
      // Convert fare strings to numbers
      const flightData = {
        ...flight,
        economyFare: parseFloat(flight.economyFare) || 0,
        premiumFare: parseFloat(flight.premiumFare) || 0,
        businessFare: parseFloat(flight.businessFare) || 0,
        firstClassFare: parseFloat(flight.firstClassFare) || 0
      };

      await axios.post(
        "http://localhost:4142/flights",
        flightData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Flight Added");
      resetForm();
      fetchFlights();

    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to add flight");
    }
  };

  const updateFlight = async () => {
    if (!flight.flightName.trim()) {
  alert("Please enter Flight Name");
  return;
}

if (!flight.flightNumber.trim()) {
  alert("Please enter Flight Number");
  return;
}

if (!flight.route.routeId) {
  alert("Please select a Route");
  return;
}

if (!flight.departureTime || !flight.arrivalTime) {
  alert("Please select Departure and Arrival date & time");
  return;
}
   if (flight.flightType === "SPECIAL") {

  const now = new Date();

  if (new Date(flight.departureTime) < now) {
    alert("Departure date & time cannot be in the past");
    return;
  }

  if (new Date(flight.arrivalTime) <= new Date(flight.departureTime)) {
    alert("Arrival date & time must be after departure");
    return;
  }

} else {

  if (flight.arrivalTime <= flight.departureTime) {
    alert("Arrival time must be after departure time");
    return;
  }

}
    try {
      
      const flightData = {
        ...flight,
        flightId: editingId,
        economyFare: parseFloat(flight.economyFare) || 0,
        premiumFare: parseFloat(flight.premiumFare) || 0,
        businessFare: parseFloat(flight.businessFare) || 0,
        firstClassFare: parseFloat(flight.firstClassFare) || 0
      };

      await axios.put(
        "http://localhost:4142/flights",
        flightData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Flight Updated");
      resetForm();
      fetchFlights();

    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to update flight");
    }
  };

  const deleteFlight = async (id) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      try {
        await axios.delete(
          `http://localhost:4142/flights/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        alert("Flight Deleted");
        fetchFlights();
      } catch (error) {
        console.log(error);
        alert(error.response?.data || "Failed to delete flight");
      }
    }
  };

  const editFlight = (f) => {
    setFlight({
      flightName: f.flightName,
      flightNumber: f.flightNumber,
      departureTime: f.departureTime
  ? f.departureTime.substring(0, 16)
  : "",

arrivalTime: f.arrivalTime
  ? f.arrivalTime.substring(0, 16)
  : "",
  flightType: f.flightType || "DAILY",
      economyFare: f.economyFare || "",
      premiumFare: f.premiumFare || "",
      businessFare: f.businessFare || "",
      firstClassFare: f.firstClassFare || "",
      route: {
        routeId: f.route?.routeId
      }
    });
    setEditingId(f.flightId);
  };

  const resetForm = () => {
    setFlight({
      flightName: "",
      flightNumber: "",
      departureTime: "",
      arrivalTime: "",
      flightType: "DAILY",
      economyFare: "",
      premiumFare: "",
      businessFare: "",
      firstClassFare: "",
      route: {
        routeId: ""
      }
    });
    setEditingId(null);
  };

  return (
    <div className="container mt-4">
      <button
        className="btn btn-dark mb-3"
        onClick={() => navigate("/flightOwnerDashboard")}
      >
        ← Back Dashboard
      </button>

      <h2>Flight Management</h2>

      {/* Form */}
      <div className="card p-4 mb-4">
        <input
          className="form-control mb-2"
          name="flightName"
          placeholder="Flight Name"
          value={flight.flightName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="flightNumber"
          placeholder="Flight Number"
          value={flight.flightNumber}
          onChange={handleChange}
        />

        <label className="fw-bold">Flight Type</label>

<div className="mb-3">
  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="flightType"
      value="DAILY"
      checked={flight.flightType === "DAILY"}
      onChange={handleChange}
    />
    <label className="form-check-label">
      Daily Flight
    </label>
  </div>

  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="flightType"
      value="SPECIAL"
      checked={flight.flightType === "SPECIAL"}
      onChange={handleChange}
    />
    <label className="form-check-label">
      Special Flight
    </label>
  </div>
</div>

        <label className="fw-bold">
  {flight.flightType === "DAILY"
    ? "Departure Time"
    : "Departure Date & Time"}
</label>

<input
  type={flight.flightType === "DAILY" ? "time" : "datetime-local"}
  className="form-control mb-2"
  name="departureTime"
  value={flight.departureTime}
  min={
    flight.flightType === "SPECIAL"
      ? new Date().toISOString().slice(0, 16)
      : undefined
  }
  onChange={handleChange}
/>

<label className="fw-bold">
  {flight.flightType === "DAILY"
    ? "Arrival Time"
    : "Arrival Date & Time"}
</label>

<input
  type={flight.flightType === "DAILY" ? "time" : "datetime-local"}
  className="form-control mb-2"
  name="arrivalTime"
  value={flight.arrivalTime}
  min={
    flight.flightType === "SPECIAL"
      ? (flight.departureTime || new Date().toISOString().slice(0, 16))
      : undefined
  }
  onChange={handleChange}
/>

        {/* Fare Inputs */}
        <div className="row">
          <div className="col-md-3">
            <input
              type="number"
              className="form-control mb-2"
              name="economyFare"
              placeholder="Economy Fare (₹)"
              value={flight.economyFare}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="number"
              className="form-control mb-2"
              name="premiumFare"
              placeholder="Premium Fare (₹)"
              value={flight.premiumFare}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="number"
              className="form-control mb-2"
              name="businessFare"
              placeholder="Business Fare (₹)"
              value={flight.businessFare}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="number"
              className="form-control mb-2"
              name="firstClassFare"
              placeholder="First Class Fare (₹)"
              value={flight.firstClassFare}
              onChange={handleChange}
            />
          </div>
        </div>

        <select
          className="form-control mb-3"
          name="routeId"
          value={flight.route.routeId}
          onChange={handleChange}
        >
          <option value="">Select Route</option>
          {routes.map((r) => (
            <option key={r.routeId} value={r.routeId}>
              {r.origin} → {r.destination}
            </option>
          ))}
        </select>

        {editingId ? (
          <button className="btn btn-warning" onClick={updateFlight}>
            Update Flight
          </button>
        ) : (
          <button className="btn btn-primary" onClick={addFlight}>
            Add Flight
          </button>
        )}
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Number</th>
            <th>Type</th>
            <th>Route</th>
            <th>Economy</th>
            <th>Premium</th>
            <th>Business</th>
            <th>First Class</th>
            <th>Departure</th>
            <th>Arrival</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr key={f.flightId}>
              <td>{f.flightName}</td>
              <td>{f.flightNumber}</td>
              <td>
  {f.flightType === "DAILY" ? (
    <span className="badge bg-success">Daily</span>
  ) : (
    <span className="badge bg-primary">Special</span>
  )}
</td>
              <td>{f.route?.origin} → {f.route?.destination}</td>
              <td>₹{f.economyFare || 0}</td>
<td>₹{f.premiumFare || 0}</td>
<td>₹{f.businessFare || 0}</td>
<td>₹{f.firstClassFare || 0}</td>
              <td>
  {f.flightType === "DAILY"
    ? f.departureTime
    : new Date(f.departureTime).toLocaleString()}
</td>
<td>
  {f.flightType === "DAILY"
    ? f.arrivalTime
    : new Date(f.arrivalTime).toLocaleString()}
</td>
              <td className="text-nowrap">
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editFlight(f)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteFlight(f.flightId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OwnerFlights;