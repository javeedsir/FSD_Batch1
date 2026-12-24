import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaPlane, FaRoute, FaChair, FaSignOutAlt,
  FaChartLine, FaCheckCircle, FaMoneyBillWave,
  FaBell, FaCog, FaStar, FaUsers, FaCalendarAlt,
  FaArrowUp, FaArrowDown, FaEye, FaPlus, FaTrash,
  FaUser
} from "react-icons/fa";
import "../../../styles/owner.css";

function FlightOwnerDashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    totalFlights: 0,
    totalRoutes: 0,
    totalSeats: 0,
    bookedSeats: 0,
    availableSeats: 0,
    occupancyRate: 0,
    totalRevenue: 0,
    monthlyGrowth: 12.5,
    avgRating: 4.5
  });

  const [recentFlights, setRecentFlights] = useState([]);
  const [monthlyPerformance, setMonthlyPerformance] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReviewCount, setNewReviewCount] = useState(0);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false); 

  useEffect(() => {
    fetchOwnerStats();
    fetchRecentFlights();
    fetchMonthlyPerformance();
    fetchAlerts();
    fetchNewReviewsCount();
  }, []);

  const fetchOwnerStats = async () => {
      try {
    const flightRes = await axios.get(
      "http://localhost:4142/flights/my",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    let totalSeats = 0;
    let bookedSeats = 0;
    
    // Get total revenue
    const totalRevenue = await fetchTotalRevenue();

    for (let flight of flightRes.data) {
      const seatRes = await axios.get(
        `http://localhost:4142/seats/flight/${flight.flightId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      totalSeats += seatRes.data.length;
      bookedSeats += seatRes.data.filter(seat => seat.booked).length;
    }

    const availableSeats = totalSeats - bookedSeats;
    const occupancyRate = totalSeats > 0 ? (bookedSeats / totalSeats) * 100 : 0;

    setStats({
      totalFlights: flightRes.data.length,
      totalRoutes: flightRes.data.length,
      totalSeats,
      bookedSeats,
      availableSeats,
      occupancyRate: Math.round(occupancyRate),
      totalRevenue,  // ← This now has value
      monthlyGrowth: 15.5,
      avgRating: 4.5
    });

  } catch (error) {
    console.error("Error fetching owner stats:", error);
  } finally {
    setLoading(false);
  }
};

  const fetchTotalRevenue = async () => {
  try {
    // Get all payments
    const paymentsRes = await axios.get(
      "http://localhost:4142/payments",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    let totalRevenue = 0;
    
    // Get owner's flights
    const flightsRes = await axios.get(
      "http://localhost:4142/flights/my",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    const ownerFlightIds = flightsRes.data.map(f => f.flightId);
    
    // Sum payments for owner's flights
    for (let payment of paymentsRes.data) {
      if (ownerFlightIds.includes(payment.booking?.flight?.flightId) && 
          payment.paymentStatus === "SUCCESS") {
        totalRevenue += payment.amount;
      }
    }
    
    return totalRevenue;
  } catch (error) {
    console.error("Error fetching revenue:", error);
    return 0;
  }
};

  const fetchRecentFlights = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/flights/my",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRecentFlights(response.data.slice(0, 4));
    } catch (error) {
      console.error("Error fetching flights:", error);
    }
  };

  const fetchMonthlyPerformance = async () => {
  try {
    const response = await axios.get(
      "http://localhost:4142/owner/monthly-performance",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setMonthlyPerformance(response.data);
  } catch (error) {
    console.log("Monthly performance API not available, calculating from bookings");
    await calculateMonthlyFromBookings();
  }
};
const fetchNewReviewsCount = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/owner/reviews",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Count new reviews (you can customize this logic based on date)
      const newReviews = response.data.reviews?.filter(review => {
        const reviewDate = new Date(review.date);
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        return reviewDate > sevenDaysAgo;
      }).length || 0;
      setNewReviewCount(newReviews);
    } catch (error) {
      console.error("Error fetching reviews count:", error);
    }
  };
const calculateMonthlyFromBookings = async () => {
  try {
    const bookingsRes = await axios.get(
      "http://localhost:4142/bookings",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const flightsRes = await axios.get(
      "http://localhost:4142/flights/my",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const ownerFlightIds = flightsRes.data.map(f => f.flightId);

    const months = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = date.toLocaleString('default', { month: 'short' });

      let monthlyBookings = 0;
      let monthlyRevenue = 0;

      bookingsRes.data.forEach(booking => {
        if (ownerFlightIds.includes(booking.flight?.flightId)) {
          const bookingDate = new Date(booking.bookingDate);
          if (
            bookingDate.getMonth() === date.getMonth() &&
            bookingDate.getFullYear() === date.getFullYear()
          ) {
            monthlyBookings += booking.numberOfSeats || 1;
            monthlyRevenue += booking.totalAmount || 0;
          }
        }
      });

      months.push({
        month: monthName,
        bookings: monthlyBookings,
        revenue: monthlyRevenue
      });
    }

    setMonthlyPerformance(months);
  } catch (error) {
    console.error("Error calculating monthly performance:", error);
  }
};

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const StatCard = ({ icon, title, value, suffix, growth, bgColor }) => (
    <div className="owner-stat-card-pro" style={{ background: bgColor }}>
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-info">
        <p className="stat-title">{title}</p>
        <h2 className="stat-value">{value}{suffix}</h2>
        {growth && (
          <span className={`stat-growth ${growth >= 0 ? 'positive' : 'negative'}`}>
            {growth >= 0 ? <FaArrowUp /> : <FaArrowDown />} {Math.abs(growth)}% from last month
          </span>
        )}
      </div>
    </div>
  );

  const fetchAlerts = async () => {
  try {
    const response = await axios.get(
      "http://localhost:4142/owner/alerts",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setAlerts(response.data);
  } catch (error) {
    console.log("Alerts API not available, generating from data");
    await generateAlertsFromData();
  }
};


const generateAlertsFromData = async () => {
  try {
    const flightsRes = await axios.get(
      "http://localhost:4142/flights/my",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const generatedAlerts = [];

    for (let flight of flightsRes.data) {
      const seatRes = await axios.get(
        `http://localhost:4142/seats/flight/${flight.flightId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const totalSeats = seatRes.data.length;
      const bookedSeats = seatRes.data.filter(s => s.booked).length;
      const availableSeats = totalSeats - bookedSeats;
      const occupancyRate = totalSeats > 0 ? (bookedSeats / totalSeats) * 100 : 0;

      if (availableSeats > 0 && availableSeats <= 15) {
        generatedAlerts.push({
          id: generatedAlerts.length + 1,
          type: "warning",
          message: `${flight.flightName} (${flight.flightNumber}) has only ${availableSeats} seats remaining`,
          time: "Now"
        });
      }

      if (availableSeats === 0 && totalSeats > 0) {
        generatedAlerts.push({
          id: generatedAlerts.length + 1,
          type: "success",
          message: `${flight.flightName} (${flight.flightNumber}) is FULLY BOOKED!`,
          time: "Now"
        });
      }

      if (occupancyRate < 30 && totalSeats > 0) {
        generatedAlerts.push({
          id: generatedAlerts.length + 1,
          type: "info",
          message: `${flight.flightName} has low occupancy (${Math.round(occupancyRate)}%)`,
          time: "Now"
        });
      }
    }

    setAlerts(generatedAlerts.slice(0, 5));
  } catch (error) {
    console.error("Error generating alerts:", error);
  }
};

  const getMaxBookings = () => {
    return Math.max(...monthlyPerformance.map(m => m.bookings), 1);
  };

  if (loading) {
  return (
    <div className="loading-container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
    }}>
      <div style={{
        textAlign: 'center',
        background: 'white',
        padding: '30px 50px',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          margin: '0 auto 20px',
          border: '4px solid #f0f0f0',
          borderTopColor: '#4facfe',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: '#666', margin: 0 }}>Loading dashboard data...</p>
      </div>
    </div>
  );
}
 const getAlertClass = (type) => {
  switch (type) {
    case "warning":
      return "alert-warning";
    case "success":
      return "alert-success";
    case "info":
      return "alert-info";
    default:
      return "alert-secondary";
  }
};
  return (
    <div className="owner-dashboard-pro">
      {/* Sidebar */}
      <div className="owner-sidebar-pro">
        <div className="sidebar-header-pro">
          <h2 className="logo-pro">Owner Operations</h2>
          <p className="user-welcome">Welcome, {username}</p>
        </div>
        
        <nav className="sidebar-nav-pro">
          <button className="nav-item-pro active" onClick={() => navigate("/flightOwnerDashboard")}>
            <FaChartLine /> Dashboard
          </button>
          <button className="nav-item-pro" onClick={() => navigate("/ownerFlights")}>
            <FaPlane /> My Flights
          </button>
          <button className="nav-item-pro" onClick={() => navigate("/ownerRoutes")}>
            <FaRoute /> Routes
          </button>
          <button className="nav-item-pro" onClick={() => navigate("/ownerSeats")}>
            <FaChair /> Seat Manager
          </button>
          <button className="nav-item-pro" onClick={() => navigate("/ownerEarnings")}>
            <FaMoneyBillWave /> Earnings
          </button>
          <button className="nav-item-pro" onClick={() => navigate("/ownerReviews")}>
            <FaStar /> Reviews
          </button>
           <button className="nav-item-pro" onClick={() => navigate("/ownerBookings")}>
          <FaUsers /> My Bookings
          </button>
          {/* ✅ ADDED PROFILE BUTTON */}
          <button className="nav-item-pro" onClick={() => navigate("/ownerProfile")}>
            <FaUser /> Profile
          </button>
        </nav>

        <button className="logout-btn-pro" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="owner-main-pro">
        {/* Header */}
        <div className="header-right" style={{ position: 'relative' }}>
  {/* Notification Bell with Badge */}
  <button className="icon-btn-pro" onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}>
    <FaBell />
    {newReviewCount > 0 && (
      <span className="notification-badge">{newReviewCount}</span>
    )}
  </button>
  
  {/* Notification Dropdown */}
  {showNotificationDropdown && (
    <div className="notification-dropdown">
      <div className="notification-header">
        <h4>Notifications</h4>
        <button onClick={() => setShowNotificationDropdown(false)}>×</button>
      </div>
      <div className="notification-list">
        {newReviewCount > 0 ? (
          <div className="notification-item new">
            <FaStar className="notification-icon" />
            <div>
              <p>You have {newReviewCount} new customer review(s)!</p>
              <small>Click to view</small>
            </div>
          </div>
        ) : (
          <div className="notification-item">
            <p>No new notifications</p>
          </div>
        )}
        {alerts.length > 0 && (
          <div className="notification-item">
            <FaChartLine className="notification-icon" />
            <div>
              <p>{alerts.length} flight alert(s)</p>
              <small>Check your alerts panel</small>
            </div>
          </div>
        )}
      </div>
      <div className="notification-footer">
        <button onClick={() => navigate("/ownerReviews")}>View All Reviews</button>
      </div>
    </div>
  )}
  
  {/* Settings Cog - Navigates to Profile */}
  <button className="icon-btn-pro" onClick={() => navigate("/ownerProfile")}>
    <FaCog />
  </button>
</div>

        {/* Stats Grid */}
        <div className="stats-grid-pro">
          <StatCard 
            icon={<FaPlane />} 
            title="Total Flights" 
            value={stats.totalFlights} 
            suffix="" 
            growth={stats.monthlyGrowth}
            bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          />
          <StatCard 
            icon={<FaChair />} 
            title="Total Seats" 
            value={stats.totalSeats} 
            suffix=""
            bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          />
          <StatCard 
            icon={<FaCheckCircle />} 
            title="Booked Seats" 
            value={stats.bookedSeats} 
            suffix=""
            growth={12}
            bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          />
          <StatCard 
            icon={<FaUsers />} 
            title="Occupancy Rate" 
            value={stats.occupancyRate} 
            suffix="%"
            growth={stats.monthlyGrowth}
            bgColor="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          />
        </div>

        {/* Charts & Performance */}
        <div className="charts-section-pro">
          <div className="chart-card-pro">
            <h3>📈 Monthly Performance</h3>
            <div className="performance-bars">
              {monthlyPerformance.map((item, idx) => {
                const height = (item.bookings / getMaxBookings()) * 100;
                return (
                  <div key={idx} className="bar-item-pro">
                    <div className="bar-label">{item.month}</div>
                    <div className="bar-container">
                      <div className="bar-fill-pro" style={{ height: `${height}%` }}>
                        <span className="bar-value">{item.bookings}</span>
                      </div>
                    </div>
                    <div className="bar-revenue">₹{item.revenue}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chart-card-pro">
            <h3>✈ Quick Actions</h3>
            <div className="quick-actions-pro">
              <button className="quick-action-btn" onClick={() => navigate("/ownerFlights")}>
                <FaPlus /> Add New Flight
              </button>
              <button className="quick-action-btn" onClick={() => navigate("/ownerSeats")}>
                <FaChair /> Manage Seats
              </button>
              <button className="quick-action-btn" onClick={() => navigate("/ownerRoutes")}>
                <FaRoute /> Add Route
              </button>
              <button className="quick-action-btn" onClick={() => navigate("/ownerEarnings")}>
                <FaEye /> View Earnings
              </button>
            </div>
          </div>
        </div>

        {/* Recent Flights & Alerts */}
        <div className="bottom-section-pro">
          

          <div className="alerts-card-pro">
            <h3>⚠️ Important Alerts</h3>
            {alerts.map(alert => (
              <div key={alert.id} className={`alert-item-pro ${getAlertClass(alert.type)}`}>
                <div className="alert-content">
                  <p className="alert-message">{alert.message}</p>
                  <small className="alert-time">{alert.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats Footer */}
        <div className="footer-stats-pro">
          <div className="footer-stat-item">
            <span className="footer-stat-label">Available Seats</span>
            <strong className="footer-stat-value">{stats.availableSeats}</strong>
          </div>
          <div className="footer-stat-item">
            <span className="footer-stat-label">Customer Rating</span>
            <strong className="footer-stat-value"><FaStar className="star-icon" /> {stats.avgRating}/5</strong>
          </div>
          <div className="footer-stat-item">
            <span className="footer-stat-label">Total Revenue</span>
            <strong className="footer-stat-value">₹{stats.totalRevenue?.toLocaleString() || 0}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlightOwnerDashboard;