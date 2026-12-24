import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, FaEnvelope, FaEdit, FaSave, FaTimes, 
  FaPhone, FaMapMarkerAlt, FaCheckCircle, FaSpinner,
  FaArrowLeft, FaUserShield
} from "react-icons/fa";
import "../../../styles/admin.css";

function AdminProfile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState({
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    address: ""
  });

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/users/profile",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(response.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setMessage({ type: "error", text: "Failed to load profile" });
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
    if (!profile.name || !profile.email) {
      setMessage({ type: "error", text: "Name and Email are required!" });
      return;
    }

    setUpdating(true);
    try {
      await axios.put(
        "http://localhost:4142/users/profile",
        {
          name: profile.name,
          email: profile.email,
          phoneNumber: profile.phoneNumber,
          address: profile.address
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

  if (loading) {
    return (
      <div className="admin-profile-container">
        <div className="profile-loading-card">
          <FaSpinner className="loading-spin" />
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-profile-container">
      <div className="profile-glass-card">
        {/* Back Button */}
        <button className="back-button" onClick={() => navigate("/adminDashboard")}>
          <FaArrowLeft /> Back to Dashboard
        </button>

        {/* Profile Header */}
        <div className="profile-header-section">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar-large">
              {profile.name ? profile.name.charAt(0).toUpperCase() : <FaUser />}
            </div>
            <div className="profile-role">
              <FaUserShield /> Administrator
            </div>
          </div>
          <div className="profile-title-section">
            <h1>{profile.name || profile.username}</h1>
            <p>@{profile.username}</p>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`toast-message ${message.type}`}>
            <FaCheckCircle className="toast-icon" />
            {message.text}
          </div>
        )}

        {/* Profile Info */}
        <div className="profile-info-section">
          <div className="section-header">
            <h3>Account Information</h3>
            {!editMode && (
              <button className="edit-trigger-btn" onClick={() => setEditMode(true)}>
                <FaEdit /> Edit Profile
              </button>
            )}
          </div>

          <div className="info-grid">
            {/* Full Name */}
            <div className="info-card">
              <div className="info-label">
                <FaUser className="info-icon" />
                <span>Full Name</span>
              </div>
              {editMode ? (
                <input
                  type="text"
                  name="name"
                  className="modern-input"
                  value={profile.name || ""}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              ) : (
                <p className="info-value">{profile.name || "Not provided"}</p>
              )}
            </div>

            {/* Username */}
            <div className="info-card">
              <div className="info-label">
                <FaUserShield className="info-icon" />
                <span>Username</span>
              </div>
              <p className="info-value username-value">@{profile.username}</p>
            </div>

            {/* Email */}
            <div className="info-card">
              <div className="info-label">
                <FaEnvelope className="info-icon" />
                <span>Email Address</span>
              </div>
              {editMode ? (
                <input
                  type="email"
                  name="email"
                  className="modern-input"
                  value={profile.email || ""}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              ) : (
                <p className="info-value">{profile.email || "Not provided"}</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="info-card">
              <div className="info-label">
                <FaPhone className="info-icon" />
                <span>Phone Number</span>
              </div>
              {editMode ? (
                <input
                  type="tel"
                  name="phoneNumber"
                  className="modern-input"
                  value={profile.phoneNumber || ""}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              ) : (
                <p className="info-value">{profile.phoneNumber || "Not provided"}</p>
              )}
            </div>

            {/* Address */}
            <div className="info-card full-width">
              <div className="info-label">
                <FaMapMarkerAlt className="info-icon" />
                <span>Address</span>
              </div>
              {editMode ? (
                <textarea
                  name="address"
                  className="modern-textarea"
                  rows="3"
                  value={profile.address || ""}
                  onChange={handleChange}
                  placeholder="Enter your address"
                />
              ) : (
                <p className="info-value">{profile.address || "Not provided"}</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {editMode && (
            <div className="action-buttons-container">
              <button className="cancel-btn" onClick={() => setEditMode(false)}>
                <FaTimes /> Cancel
              </button>
              <button className="save-btn" onClick={updateProfile} disabled={updating}>
                {updating ? <FaSpinner className="spin" /> : <FaSave />}
                {updating ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-number">{profile.name?.length || 0}</span>
            <span className="stat-label">Name Length</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{profile.email?.length || 0}</span>
            <span className="stat-label">Email Length</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{profile.address?.length || 0}</span>
            <span className="stat-label">Address Length</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;