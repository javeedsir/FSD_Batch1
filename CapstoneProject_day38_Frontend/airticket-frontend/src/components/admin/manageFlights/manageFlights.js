import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/admin.css";

function ManageFlights() {
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [routeFilter, setRouteFilter] = useState("ALL");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchFlights();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [flights, searchTerm, routeFilter]);

  const fetchFlights = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/flights",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setFlights(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch flights");
    }
  };

  const applyFilters = () => {
    let updatedFlights = [...flights];

    if (searchTerm.trim() !== "") {
      updatedFlights = updatedFlights.filter(
        (flight) =>
          flight.flightName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          flight.flightNumber?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (routeFilter !== "ALL") {
      updatedFlights = updatedFlights.filter(
        (flight) =>
          `${flight.route?.origin}-${flight.route?.destination}` === routeFilter
      );
    }

    setFilteredFlights(updatedFlights);
  };

  const uniqueRoutes = [
    ...new Set(
      flights.map(
        (flight) => `${flight.route?.origin}-${flight.route?.destination}`
      )
    )
  ];

  return (
    <div className="admin-table-page">
      <div className="admin-table-header">
        <div>
          <h2>✈ Flight Management</h2>
          <p className="text-muted">Total Flights: {filteredFlights.length}</p>
        </div>
        <button className="btn btn-dark" onClick={() => navigate("/adminDashboard")}>
          Back Dashboard
        </button>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search flight name or number"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <select
            className="form-control"
            value={routeFilter}
            onChange={(e) => setRouteFilter(e.target.value)}
          >
            <option value="ALL">All Routes</option>
            {uniqueRoutes.map((route, index) => (
              <option key={index} value={route}>
                {route.replace("-", " → ")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="admin-table-container">
        {filteredFlights.length === 0 ? (
          <div className="text-center p-5">
            <h4>No flights found</h4>
            <p className="text-muted">Try changing search/filter options</p>
          </div>
        ) : (
          <table className="table modern-admin-table">
            <thead>
              <tr>
                <th>Flight Name</th>
                <th>Flight Number</th>
                <th>Route</th>
                <th>Economy Fare</th>
                <th>Premium Fare</th>
                <th>Business Fare</th>
                <th>First Class</th>
                <th>Departure</th>
                <th>Arrival</th>
              </tr>
            </thead>
            <tbody>
              {filteredFlights.map((flight) => (
                <tr key={flight.flightId}>
                  <td>{flight.flightName}</td>
                  <td>
                    <span className="badge bg-primary">{flight.flightNumber}</span>
                  </td>
                  <td>
                    {flight.route?.origin} → {flight.route?.destination}
                  </td>
                  <td className="text-success fw-bold">₹{flight.economyFare || 0}</td>
                  <td>₹{flight.premiumFare || 0}</td>
                  <td>₹{flight.businessFare || 0}</td>
                  <td>₹{flight.firstClassFare || 0}</td>
                  <td>{flight.departureTime}</td>
                  <td>{flight.arrivalTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageFlights;