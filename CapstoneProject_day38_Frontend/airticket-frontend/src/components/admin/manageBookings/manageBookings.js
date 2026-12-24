import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/admin.css";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    applyFilters();
  }, [bookings, searchTerm, statusFilter]);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBookings(response.data);

    } catch (error) {
      console.log(error);
      alert("Failed to fetch bookings");
    }
  };

  const applyFilters = () => {
    let updatedBookings = [...bookings];

    // Search filter
    if (searchTerm.trim() !== "") {
      updatedBookings = updatedBookings.filter(
        (booking) =>
          booking.user?.username
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          booking.flight?.flightName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== "ALL") {
      updatedBookings = updatedBookings.filter(
        (booking) =>
          booking.status === statusFilter
      );
    }

    setFilteredBookings(updatedBookings);
  };

  const getStatusBadge = (status) => {
    if (status === "CONFIRMED") {
      return "badge bg-success";
    }

    if (status === "PENDING") {
      return "badge bg-warning text-dark";
    }

    return "badge bg-danger";
  };

  return (
    <div className="admin-table-page">

      {/* Header */}
      <div className="admin-table-header">
        <div>
          <h2>🎟 Booking Management</h2>
          <p className="text-muted">
            Total Bookings: {filteredBookings.length}
          </p>
        </div>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/adminDashboard")}
        >
          Back Dashboard
        </button>
      </div>

      {/* Filters */}
      <div className="row mb-4">

        {/* Search */}
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search user or flight"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        {/* Status Filter */}
        <div className="col-md-6">
          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="ALL">
              All Status
            </option>
            <option value="PENDING">
              Pending
            </option>
            <option value="CONFIRMED">
              Confirmed
            </option>
            <option value="CANCELLED">
              Cancelled
            </option>
          </select>
        </div>

      </div>

      {/* Table */}
      <div className="admin-table-container">

        {filteredBookings.length === 0 ? (
          <div className="text-center p-5">
            <h4>No bookings found</h4>
            <p className="text-muted">
              Try changing filters
            </p>
          </div>
        ) : (
          <table className="table modern-admin-table">

            <thead>
              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Flight</th>
                <th>Seats</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td>
                    #{booking.bookingId}
                  </td>

                  <td>
                    {booking.user?.username}
                  </td>

                  <td>
                    {booking.flight?.flightName}
                  </td>

                  <td>
                    {booking.numberOfSeats}
                  </td>

                  <td>
                    ₹{booking.totalAmount}
                  </td>

                  <td>
                    <span
                      className={getStatusBadge(
                        booking.status
                      )}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>
    </div>
  );
}

export default ManageBookings;