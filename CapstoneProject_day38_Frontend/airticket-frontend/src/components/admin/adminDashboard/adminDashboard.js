import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import {
  FaUsers, FaPlane, FaRoute, FaMoneyBillWave, 
  FaTicketAlt, FaUserShield, FaSignOutAlt, 
  FaChartLine, FaStar, FaComment, FaArrowUp, FaArrowDown,
  FaCalendarAlt, FaEye, FaDownload, FaBell, FaCog
} from "react-icons/fa";
import "../../../styles/admin.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const [stats, setStats] = useState({
    users: 0, flights: 0, routes: 0, 
    bookings: 0, revenue: 0, pendingRequests: 0
  });

  const [monthlyData, setMonthlyData] = useState([]);
  const [popularRoutes, setPopularRoutes] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
const [pendingRequestsCount, setPendingRequestsCount] = useState(0);

  useEffect(() => {
  fetchPendingRequestsCount();
}, []);

const fetchPendingRequestsCount = async () => {
  try {
    const response = await axios.get("http://localhost:4142/role-request", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const pending = response.data.filter(req => req.status === "PENDING").length;
    setPendingRequestsCount(pending);
  } catch (error) {
    console.error("Error fetching pending requests:", error);
  }
};
  useEffect(() => {
    fetchAllDashboardData();
    setCurrentTime(new Date().toLocaleString());
  }, []);

  const fetchAllDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch stats
      const statsRes = await axios.get("http://localhost:4142/admin/stats", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(statsRes.data);

      // Fetch monthly trends
      const monthlyRes = await axios.get("http://localhost:4142/admin/dashboard/monthly-bookings", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMonthlyData(monthlyRes.data);

      // Fetch popular routes
      const routesRes = await axios.get("http://localhost:4142/admin/dashboard/popular-routes", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPopularRoutes(routesRes.data);

      // Fetch recent bookings
      const bookingsRes = await axios.get("http://localhost:4142/admin/dashboard/recent-bookings?limit=5", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecentBookings(bookingsRes.data);

      // ✅ FIXED: Fetch feedback from correct endpoint
      const feedbackRes = await axios.get("http://localhost:4142/feedback/admin/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log("Feedback data received:", feedbackRes.data);
      setFeedbacks(feedbackRes.data);

    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

const exportReport = () => {
  const rows = [];
  
  // Title
  rows.push(["SIMPLYFLY ADMIN REPORT"]);
  rows.push([`Generated: ${new Date().toLocaleString()}`]);
  rows.push([`User: ${localStorage.getItem("username")}`]);
  rows.push([]);
  
  // Summary Stats
  rows.push(["SUMMARY STATISTICS"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Total Users", stats.users]);
  rows.push(["Total Flights", stats.flights]);
  rows.push(["Total Routes", stats.routes]);
  rows.push(["Total Bookings", stats.bookings]);
  rows.push(["Total Revenue (₹)", stats.revenue]);
  rows.push(["Pending Requests", stats.pendingRequests]);
  rows.push([]);
  
  // Monthly Performance
  rows.push(["MONTHLY PERFORMANCE"]);
  rows.push(["Month", "Bookings", "Revenue (₹)"]);
  monthlyData.forEach(m => {
    rows.push([m.month, m.bookings, m.revenue]);
  });
  rows.push([]);
  
  // Popular Routes
  rows.push(["POPULAR ROUTES"]);
  rows.push(["Rank", "Route", "Bookings", "Revenue (₹)"]);
  popularRoutes.forEach((route, idx) => {
    rows.push([idx + 1, route.route, route.bookings, route.revenue || 0]);
  });
  rows.push([]);
  
  // Recent Bookings
  rows.push(["RECENT BOOKINGS"]);
  rows.push(["ID", "User", "Flight", "Amount (₹)", "Status", "Date"]);
  recentBookings.forEach(b => {
    rows.push([
      b.bookingId,
      b.user,
      b.flight,
      b.totalAmount,
      b.status,
      b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : "N/A"
    ]);
  });
  
  // Convert to CSV
  const csvContent = rows.map(row => row.join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `simplyfly_report_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  alert("✅ Report exported as CSV successfully!");
};

  const BookingTrendChart = () => {
    const maxValue = Math.max(...monthlyData.map(d => d.bookings), 1);
    
    return (
      <div className="simple-chart">
        <div className="chart-header">
          <h3 style={{ margin: 0, color: '#0b3d91' }}>
            <FaChartLine /> Monthly Booking Trends
          </h3>
        </div>
        <div className="bar-chart-container">
          {monthlyData.map((item, idx) => (
            <div key={idx} className="bar-item">
              <div className="bar-label">{item.month}</div>
              <div className="bar-wrapper">
                <div 
                  className="bar-fill" 
                  style={{ 
                    width: `${(item.bookings / maxValue) * 100}%`,
                    background: 'linear-gradient(90deg, #4facfe, #00f2fe)'
                  }}
                >
                  <span className="bar-value">{item.bookings}</span>
                </div>
              </div>
              <div className="revenue-label">₹{item.revenue?.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar key={i} color={i < rating ? "#ffc107" : "#e4e5e9"} size={12} />
    ));
  };

  if (loading) {
    return (
      <div className="admin-dashboard-wrapper">
        <div className="modern-sidebar">
          <h2 className="logo-text">✈ SimplyFly</h2>
        </div>
        <div className="admin-main-section">
          <div className="loading-spinner-center">
            <div className="spinner"></div>
            <p>Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-wrapper">
      {/* Sidebar */}
      <div className="modern-sidebar">
        <div className="sidebar-brand">
          <h2 className="logo-text">✈ SimplyFly</h2>
          <p className="sidebar-subtitle">Admin Portal</p>
        </div>
        
        <div className="sidebar-nav">
          <button className="nav-btn active" onClick={() => navigate("/adminDashboard")}>
            <FaChartLine /> Dashboard
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageUsers")}>
            <FaUsers /> Users
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageFlights")}>
            <FaPlane /> Flights
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageRoutes")}>
            <FaRoute /> Routes
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageBookings")}>
            <FaTicketAlt /> Bookings
          </button>
          <button className="nav-btn" onClick={() => navigate("/managePayments")}>
            <FaMoneyBillWave /> Payments
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageRoleRequests")}>
            <FaUserShield /> Role Requests
          </button>
          <button className="nav-btn" onClick={() => navigate("/manageFeedback")}>
            <FaStar /> Feedback
          </button>
          <button className="nav-btn" onClick={() => navigate("/adminProfile")}>
            <FaUserShield /> Profile
          </button>
        </div>

        <div className="sidebar-footer">
          <div className="user-info">
            <span className="user-name">{username}</span>
            <span className="user-role">Administrator</span>
          </div>
          <button className="logout-modern-btn" onClick={logout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main-section">
        {/* Header */}
   {/* Header */}
<div className="admin-top-header">
  <div className="header-left">
    <h1>Dashboard</h1>
    <p className="header-time">
      <FaCalendarAlt className="me-2" /> {currentTime}
    </p>
  </div>
  <div className="header-right">
    {/* Export Button */}
    <button className="header-icon-btn" onClick={exportReport} title="Export Report">
      <FaDownload />
    </button>
    
    {/* Notification Button */}
    <button 
      className="header-icon-btn" 
      onClick={() => {
        if (stats.pendingRequests > 0) {
          toast.success(`📋 ${stats.pendingRequests} pending role requests!`, {
            duration: 5000,
            icon: '👥',
          });
        } else {
          toast('🎉 All caught up! No pending requests', { 
            icon: '✨',
            duration: 3000,
          });
        }
      }}
      style={{ position: 'relative' }}
    >
      <FaBell />
      {stats.pendingRequests > 0 && (
        <span className="notification-badge">{stats.pendingRequests}</span>
      )}
    </button>
    
    {/* Settings Button - Navigates to Profile */}
    <button className="header-icon-btn" onClick={() => navigate("/adminProfile")} title="Profile Settings">
      <FaCog />
    </button>
  </div>
</div>

        <div className="welcome-section">
          <h2>Welcome back, {username}! ✈</h2>
          <p>Here's what's happening with your airline today.</p>
        </div>

        {/* Stats Cards */}
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="stat-card-solid users-card" onClick={() => navigate("/manageUsers")} style={{ cursor: 'pointer' }}>
              <FaUsers className="stat-icon" />
              <h5>Total Users</h5>
              <h2>{stats.users.toLocaleString()}</h2>
              <small>↑ 12% this month</small>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="stat-card-solid flights-card" onClick={() => navigate("/manageFlights")} style={{ cursor: 'pointer' }}>
              <FaPlane className="stat-icon" />
              <h5>Total Flights</h5>
              <h2>{stats.flights.toLocaleString()}</h2>
              <small>Active flights</small>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="stat-card-solid routes-card">
              <FaRoute className="stat-icon" />
              <h5>Total Routes</h5>
              <h2>{stats.routes.toLocaleString()}</h2>
              <small>Connected cities</small>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="stat-card-solid bookings-card" onClick={() => navigate("/manageBookings")} style={{ cursor: 'pointer' }}>
              <FaTicketAlt className="stat-icon" />
              <h5>Total Bookings</h5>
              <h2>{stats.bookings.toLocaleString()}</h2>
              <small>↑ 8% this month</small>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="stat-card-solid revenue-card">
              <FaMoneyBillWave className="stat-icon" />
              <h5>Total Revenue</h5>
              <h2>₹{stats.revenue.toLocaleString()}</h2>
              <small>↑ 15% growth</small>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="stat-card-solid request-card" onClick={() => navigate("/manageRoleRequests")} style={{ cursor: 'pointer' }}>
              <FaUserShield className="stat-icon" />
              <h5>Pending Requests</h5>
              <h2>{stats.pendingRequests}</h2>
              <small>Role upgrade requests</small>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="row mt-4">
          <div className="col-md-12 mb-4">
            <div className="modern-admin-card">
              <BookingTrendChart />
            </div>
          </div>
        </div>

        {/* Popular Routes & Recent Bookings */}
        <div className="row mt-4">
          <div className="col-md-6 mb-4">
            <div className="modern-admin-card">
              <h3 style={{ marginBottom: '20px', color: '#0b3d91' }}>
                <FaRoute /> Popular Routes
              </h3>
              {popularRoutes.length === 0 ? (
                <p className="text-muted">No route data available</p>
              ) : (
                <div className="routes-list">
                  {popularRoutes.map((route, idx) => {
                    const maxBookings = Math.max(...popularRoutes.map(r => r.bookings), 1);
                    return (
                      <div key={idx} className="route-item">
                        <div className="route-header">
                          <span className="route-rank">#{idx + 1}</span>
                          <span className="route-name">{route.route}</span>
                        </div>
                        <div className="route-stats">
                          <span className="route-bookings">{route.bookings} bookings</span>
                          <div className="route-bar">
                            <div 
                              className="route-bar-fill" 
                              style={{ width: `${(route.bookings / maxBookings) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="route-revenue">Revenue: ₹{route.revenue?.toLocaleString()}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="modern-admin-card">
              <h3 style={{ marginBottom: '20px', color: '#0b3d91' }}>
                <FaTicketAlt /> Recent Bookings
              </h3>
              {recentBookings.length === 0 ? (
                <p className="text-muted">No recent bookings</p>
              ) : (
                <div className="recent-bookings-list">
                  {recentBookings.map(booking => (
                    <div key={booking.bookingId} className="booking-item">
                      <div className="booking-info">
                        <span className="booking-id">#{booking.bookingId}</span>
                        <span className="booking-user">{booking.user}</span>
                        <span className="booking-flight">{booking.flight}</span>
                      </div>
                      <div className="booking-details">
                        <span className="booking-amount">₹{booking.totalAmount}</span>
                        <span className={`status-badge ${booking.status?.toLowerCase()}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feedback Section - REAL DATA */}
        <div className="row mt-4">
          <div className="col-12 mb-4">
            <div className="modern-admin-card">
              <h3 style={{ marginBottom: '20px', color: '#0b3d91' }}>
                <FaStar /> Customer Feedback
              </h3>
              {feedbacks.length === 0 ? (
                <p className="text-muted">No feedback yet. Customers will share their experience here.</p>
              ) : (
                <div className="feedback-grid">
                  {feedbacks.map((fb) => (
                    <div key={fb.feedbackId || fb.id} className="feedback-card-item">
                      <div className="feedback-header">
                        <div className="feedback-user">
                          <span className="user-avatar">👤</span>
                          <strong>{fb.user?.username || fb.user || "Anonymous"}</strong>
                        </div>
                        <div className="stars">{renderStars(fb.rating)}</div>
                      </div>
                      <p className="feedback-comment">
                        <FaComment className="me-2" /> {fb.comment || "No comment provided"}
                      </p>
                      <div className="feedback-footer">
                        <small>✈ Flight: {fb.booking?.flight?.flightName || "N/A"}</small>
                        <small className={`status-badge ${fb.status?.toLowerCase()}`}>
                          {fb.status || "PENDING"}
                        </small>
                        <small>{fb.createdAt ? new Date(fb.createdAt).toLocaleDateString() : "Recent"}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;