// src/components/fligthOwner/ownerProfile/ownerProfile.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaCalendarAlt, FaEdit, FaSave, FaTimes, 
  FaPlane, FaChartLine, FaStar,
  FaChair, FaCheckCircle, FaMoneyBillWave
} from "react-icons/fa";
import "../../../styles/owner.css";

function OwnerProfile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const [profile, setProfile] = useState({
    userId: "",
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    address: "",
    dateOfBirth: "",
    role: ""
  });

  const [stats, setStats] = useState({
    totalFlights: 0,
    totalSeats: 0,
    bookedSeats: 0,
    totalRevenue: 0,
    avgRating: 0
  });

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    try {
      console.log("Fetching profile with token:", token);
      
      const response = await axios.get(
        "http://localhost:4142/users/profile",
        { 
          headers: { 
            Authorization: `Bearer ${token}`
          } 
        }
      );
      
      console.log("Profile response:", response.data);
      setProfile(response.data);
      
    } catch (error) {
      console.error("Error fetching profile:", error);
      
      if (error.response?.status === 401) {
        setMessage({ type: "error", text: "Session expired. Please login again." });
        setTimeout(() => {
          localStorage.clear();
          navigate("/login");
        }, 2000);
      } else {
        setMessage({ type: "error", text: "Failed to load profile. Please try again." });
      }
    }
  };

  const fetchStats = async () => {
    try {
      const flightsRes = await axios.get(
        "http://localhost:4142/flights/my",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      let totalSeats = 0;
      let bookedSeats = 0;

      for (let flight of flightsRes.data) {
        try {
          const seatRes = await axios.get(
            `http://localhost:4142/seats/flight/${flight.flightId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          totalSeats += seatRes.data.length;
          bookedSeats += seatRes.data.filter(seat => seat.booked).length;
        } catch (e) {
          console.log("No seats for flight:", flight.flightId);
        }
      }

      setStats({
        totalFlights: flightsRes.data.length,
        totalSeats: totalSeats,
        bookedSeats: bookedSeats,
        totalRevenue: 0,
        avgRating: 4.5
      });

    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const updateProfile = async () => {
    setUpdating(true);
    try {
      await axios.put(
        "http://localhost:4142/users/profile",
        {
          name: profile.name,
          email: profile.email,
          phoneNumber: profile.phoneNumber,
          address: profile.address,
          dateOfBirth: profile.dateOfBirth
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage({ type: "success", text: "Profile updated successfully!" });
      setEditMode(false);
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage({ type: "error", text: "Failed to update profile" });
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="owner-profile-loading">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="owner-profile-container">
      {/* Header */}
      <div className="owner-profile-header">
        <button className="back-button" onClick={() => navigate("/flightOwnerDashboard")}>
          ← Back to Dashboard
        </button>
        <h1 className="page-title-pro">Flight Owner Profile</h1>
        <p className="page-subtitle">Manage your account and view your performance</p>
      </div>

      {/* Message Alert */}
      {message.text && (
        <div className={`profile-alert ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="owner-profile-grid">
        {/* Profile Info Card */}
        <div className="profile-card">
          <div className="profile-card-header">
            <div className="profile-avatar">
              <FaUser />
            </div>
            <div className="profile-title">
              <h2>{profile.name || profile.username || "Flight Owner"}</h2>
              <span className="role-badge-owner">{profile.role || "FLIGHT_OWNER"}</span>
            </div>
            {!editMode ? (
              <button className="edit-btn" onClick={() => setEditMode(true)}>
                <FaEdit /> Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button className="save-btn" onClick={updateProfile} disabled={updating}>
                  <FaSave /> {updating ? "Saving..." : "Save"}
                </button>
                <button className="cancel-btn" onClick={() => setEditMode(false)}>
                  <FaTimes /> Cancel
                </button>
              </div>
            )}
          </div>

          <div className="profile-details">
            <div className="detail-row">
              <div className="detail-label">
                <FaUser /> Full Name
              </div>
              {editMode ? (
                <input
                  type="text"
                  name="name"
                  value={profile.name || ""}
                  onChange={handleChange}
                  className="detail-input"
                  placeholder="Enter your full name"
                />
              ) : (
                <div className="detail-value">{profile.name || "Not set"}</div>
              )}
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <FaUser /> Username
              </div>
              <div className="detail-value">{profile.username || username}</div>
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <FaEnvelope /> Email
              </div>
              {editMode ? (
                <input
                  type="email"
                  name="email"
                  value={profile.email || ""}
                  onChange={handleChange}
                  className="detail-input"
                  placeholder="Enter your email"
                />
              ) : (
                <div className="detail-value">{profile.email || "Not set"}</div>
              )}
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <FaPhone /> Phone Number
              </div>
              {editMode ? (
                <input
                  type="tel"
                  name="phoneNumber"
                  value={profile.phoneNumber || ""}
                  onChange={handleChange}
                  className="detail-input"
                  placeholder="Enter your phone number"
                />
              ) : (
                <div className="detail-value">{profile.phoneNumber || "Not set"}</div>
              )}
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <FaMapMarkerAlt /> Address
              </div>
              {editMode ? (
                <textarea
                  name="address"
                  value={profile.address || ""}
                  onChange={handleChange}
                  className="detail-textarea"
                  rows="3"
                  placeholder="Enter your address"
                />
              ) : (
                <div className="detail-value">{profile.address || "Not set"}</div>
              )}
            </div>

            <div className="detail-row">
              <div className="detail-label">
                <FaCalendarAlt /> Date of Birth
              </div>
              {editMode ? (
                <input
                  type="date"
                  name="dateOfBirth"
                  value={profile.dateOfBirth || ""}
                  onChange={handleChange}
                  className="detail-input"
                />
              ) : (
                <div className="detail-value">{formatDate(profile.dateOfBirth) || "Not set"}</div>
              )}
            </div>

            {/* REMOVED: Password change section */}
          </div>
        </div>

        {/* Stats Card */}
        <div className="stats-card">
          <h3>📊 Your Airline Stats</h3>
          <div className="stats-grid-owner">
            <div className="stat-item">
              <FaPlane className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Total Flights</span>
                <strong className="stat-number">{stats.totalFlights}</strong>
              </div>
            </div>
            <div className="stat-item">
              <FaChair className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Total Seats</span>
                <strong className="stat-number">{stats.totalSeats}</strong>
              </div>
            </div>
            <div className="stat-item">
              <FaCheckCircle className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Booked Seats</span>
                <strong className="stat-number">{stats.bookedSeats}</strong>
              </div>
            </div>
            <div className="stat-item">
              <FaMoneyBillWave className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Total Revenue</span>
                <strong className="stat-number">₹{stats.totalRevenue?.toLocaleString() || 0}</strong>
              </div>
            </div>
            <div className="stat-item">
              <FaStar className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Customer Rating</span>
                <strong className="stat-number">{stats.avgRating}/5</strong>
              </div>
            </div>
            <div className="stat-item">
              <FaChartLine className="stat-icon-owner" />
              <div className="stat-info-owner">
                <span className="stat-label">Occupancy Rate</span>
                <strong className="stat-number">
                  {stats.totalSeats > 0 ? Math.round((stats.bookedSeats / stats.totalSeats) * 100) : 0}%
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerProfile;