import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  FaUsers, FaTicketAlt, FaCalendarAlt, FaRupeeSign, 
  FaEye, FaDownload, FaSearch, FaPlane, FaUser,
  FaCheckCircle, FaClock, FaTimesCircle, FaChartLine
} from "react-icons/fa";
import "../../../styles/owner.css";

function OwnerBookings() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, statsRes] = await Promise.all([
        axios.get("http://localhost:4142/owner/my-flight-bookings", {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get("http://localhost:4142/owner/my-flight-stats", {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      setBookings(bookingsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case "CONFIRMED": return <span className="status-badge confirmed"><FaCheckCircle /> Confirmed</span>;
      case "PENDING": return <span className="status-badge pending"><FaClock /> Pending</span>;
      case "CANCELLED": return <span className="status-badge cancelled"><FaTimesCircle /> Cancelled</span>;
      default: return <span className="status-badge">{status}</span>;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (statusFilter !== "ALL" && booking.status !== statusFilter) return false;
    if (searchTerm) {
      return booking.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
             booking.userUsername?.toLowerCase().includes(searchTerm.toLowerCase()) ||
             booking.flightName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
             booking.bookingId?.toString().includes(searchTerm);
    }
    return true;
  });

  const downloadReport = () => {
    const reportData = filteredBookings.map(b => ({
      "Booking ID": b.bookingId,
      "User": b.userName,
      "Username": b.userUsername,
      "Email": b.userEmail,
      "Phone": b.userPhone,
      "Flight": b.flightName,
      "Flight Number": b.flightNumber,
      "Route": `${b.origin} → ${b.destination}`,
      "Departure Date": b.departureDate,
      "Trip Type": b.tripType,
      "Seats": b.seatNumbers?.join(", "),
      "Passengers": b.passengers?.map(p => p.name).join(", "),
      "Total Amount": b.totalAmount,
      "Status": b.status
    }));
    
    const csvContent = [Object.keys(reportData[0] || {}).join(","), 
      ...reportData.map(row => Object.values(row).join(","))].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `flight_bookings_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="owner-loading">Loading bookings...</div>;
  }

  return (
    <div className="owner-bookings-container">
      {/* Header */}
      <div className="owner-bookings-header">
        <button className="back-btn" onClick={() => navigate("/flightOwnerDashboard")}>
          ← Back to Dashboard
        </button>
        <h1>✈ Customer Bookings</h1>
        <p>View all passengers who booked your flights</p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="booking-stats-grid">
          <div className="stat-card">
            <FaTicketAlt className="stat-icon" />
            <div className="stat-info">
              <h3>{stats.totalBookings}</h3>
              <p>Total Bookings</p>
            </div>
          </div>
          <div className="stat-card confirmed">
            <FaCheckCircle className="stat-icon" />
            <div className="stat-info">
              <h3>{stats.confirmedBookings}</h3>
              <p>Confirmed</p>
            </div>
          </div>
          <div className="stat-card pending">
            <FaClock className="stat-icon" />
            <div className="stat-info">
              <h3>{stats.pendingBookings}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card revenue">
            <FaRupeeSign className="stat-icon" />
            <div className="stat-info">
              <h3>₹{stats.totalRevenue?.toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
          <div className="stat-card passengers">
            <FaUsers className="stat-icon" />
            <div className="stat-info">
              <h3>{stats.totalPassengers}</h3>
              <p>Passengers</p>
            </div>
          </div>
          <div className="stat-card flights">
            <FaPlane className="stat-icon" />
            <div className="stat-info">
              <h3>{stats.totalFlights}</h3>
              <p>Active Flights</p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bookings-filters">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by user, flight or booking ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="PENDING">Pending</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button className="export-btn" onClick={downloadReport}>
          <FaDownload /> Export CSV
        </button>
      </div>

      {/* Bookings Table */}
      <div className="bookings-table-container">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Flight</th>
              <th>Route</th>
              <th>Date</th>
              <th>Passengers</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="9" className="no-data">No bookings found</td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td>#{booking.bookingId}</td>
                  <td className="customer-cell">
                    <div className="customer-info">
                      <FaUser className="customer-icon" />
                      <div>
                        <div className="customer-name">{booking.userName || booking.userUsername}</div>
                        <div className="customer-contact">{booking.userEmail}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flight-info-cell">
                      <strong>{booking.flightName}</strong>
                      <small>{booking.flightNumber}</small>
                    </div>
                  </td>
                  <td>
                    <div className="route-cell">
                      {booking.origin} → {booking.destination}
                    </div>
                  </td>
                  <td>
                    <div className="date-cell">
                      <FaCalendarAlt />
                      {booking.departureDate}
                      {booking.tripType === "ROUND_TRIP" && (
                        <small className="return-date">Return: {booking.returnDate}</small>
                      )}
                    </div>
                  </td>
                  <td className="passengers-cell">
                    <div className="passengers-list">
                      {booking.passengers?.slice(0, 2).map((p, idx) => (
                        <div key={idx} className="passenger-tooltip">
                          {p.name} ({p.seatNumber})
                        </div>
                      ))}
                      {booking.passengers?.length > 2 && (
                        <span className="more-passengers">
                          +{booking.passengers.length - 2} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="amount-cell">₹{booking.totalAmount}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td>
                    <button 
                      className="view-details-btn"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <FaEye /> View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="booking-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Booking Details #{selectedBooking.bookingId}</h3>
              <button className="modal-close" onClick={() => setSelectedBooking(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="details-section">
                <h4>Customer Information</h4>
                <div className="details-grid">
                  <div><strong>Name:</strong> {selectedBooking.userName}</div>
                  <div><strong>Username:</strong> {selectedBooking.userUsername}</div>
                  <div><strong>Email:</strong> {selectedBooking.userEmail}</div>
                  <div><strong>Phone:</strong> {selectedBooking.userPhone || "N/A"}</div>
                </div>
              </div>
              
              <div className="details-section">
                <h4>Flight Information</h4>
                <div className="details-grid">
                  <div><strong>Flight:</strong> {selectedBooking.flightName} ({selectedBooking.flightNumber})</div>
                  <div><strong>Route:</strong> {selectedBooking.origin} → {selectedBooking.destination}</div>
                  <div><strong>Departure:</strong> {selectedBooking.departureTime}</div>
                  <div><strong>Date:</strong> {selectedBooking.departureDate}</div>
                  {selectedBooking.tripType === "ROUND_TRIP" && (
                    <div><strong>Return Date:</strong> {selectedBooking.returnDate}</div>
                  )}
                  <div><strong>Trip Type:</strong> {selectedBooking.tripType}</div>
                  <div><strong>Status:</strong> {selectedBooking.status}</div>
                  <div><strong>Total Amount:</strong> ₹{selectedBooking.totalAmount}</div>
                </div>
              </div>
              
              <div className="details-section">
                <h4>Passenger & Seat Details</h4>
                <table className="passenger-table">
                  <thead>
                    <tr><th>Name</th><th>Type</th><th>Class</th><th>Departure Seat</th>{selectedBooking.tripType === "ROUND_TRIP" && <th>Return Seat</th>}</tr></thead>
                  <tbody>
                    {selectedBooking.passengers?.map((p, idx) => (
                      <tr key={idx}>
                        <td>{p.name}</td>
                        <td>{p.type}</td>
                        <td>{p.travelClass}</td>
                        <td className="seat-cell">{p.seatNumber || p.seatId}</td>
                        {selectedBooking.tripType === "ROUND_TRIP" && (
                          <td className="seat-cell">{p.returnSeatNumber || "—"}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button className="close-btn" onClick={() => setSelectedBooking(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerBookings;