// src/components/admin/manageFeedback/manageFeedback.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaStar, FaCheck, FaTimes, FaTrash, FaEye } from "react-icons/fa";
import "../../../styles/admin.css";

function ManageFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchFeedbacks();
    fetchStats();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/feedback/admin/all",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFeedbacks(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/feedback/admin/stats",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const approveFeedback = async (id) => {
    try {
      await axios.put(
        `http://localhost:4142/feedback/admin/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchFeedbacks();
      fetchStats();
      alert("Feedback approved!");
    } catch (error) {
      console.error(error);
    }
  };

  const rejectFeedback = async (id) => {
    try {
      await axios.put(
        `http://localhost:4142/feedback/admin/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchFeedbacks();
      fetchStats();
      alert("Feedback rejected");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteFeedback = async (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      try {
        await axios.delete(
          `http://localhost:4142/feedback/admin/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchFeedbacks();
        fetchStats();
        alert("Feedback deleted");
      } catch (error) {
        console.error(error);
      }
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar key={i} color={i < rating ? "#ffc107" : "#e4e5e9"} size={14} />
    ));
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case "APPROVED": return "bg-success";
      case "REJECTED": return "bg-danger";
      default: return "bg-warning text-dark";
    }
  };

  return (
    <div className="admin-table-page">
      <div className="admin-table-header">
        <div>
          <h2>⭐ Customer Feedback Management</h2>
          <p className="text-muted">Manage user reviews and ratings</p>
        </div>
        <button className="btn btn-dark" onClick={() => navigate("/adminDashboard")}>
          Back Dashboard
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="glass-stat-card" style={{ background: "#3498db" }}>
            <h5>Total Feedback</h5>
            <h2>{stats.total || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-stat-card" style={{ background: "#f39c12" }}>
            <h5>Pending</h5>
            <h2>{stats.pending || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-stat-card" style={{ background: "#2ecc71" }}>
            <h5>Approved</h5>
            <h2>{stats.approved || 0}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-stat-card" style={{ background: "#9b59b6" }}>
            <h5>Avg Rating</h5>
            <h2>{stats.averageRating || 0} ⭐</h2>
          </div>
        </div>
      </div>

      {/* Feedback Table */}
      <div className="admin-table-container">
        {loading ? (
          <div className="text-center p-5">Loading feedback...</div>
        ) : feedbacks.length === 0 ? (
          <div className="text-center p-5">
            <h4>No feedback yet</h4>
            <p>Customer reviews will appear here</p>
          </div>
        ) : (
          <table className="table modern-admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Flight</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb) => (
                <tr key={fb.feedbackId}>
                  <td>{fb.feedbackId}</td>
                  <td>{fb.user?.username}</td>
                  <td>{fb.booking?.flight?.flightName || "N/A"}</td>
                  <td>
                    <div className="d-flex align-items-center gap-1">
                      {renderStars(fb.rating)}
                      <span className="ms-1">({fb.rating})</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {fb.comment?.length > 50 ? fb.comment.substring(0, 50) + "..." : fb.comment}
                    </div>
                  </td>
                  <td>{fb.createdAt ? new Date(fb.createdAt).toLocaleDateString() : "N/A"}</td>
                  <td>
                    <span className={`badge ${getStatusBadge(fb.status)} px-3 py-2`}>
                      {fb.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button 
                        className="btn btn-sm btn-info" 
                        title="View Details"
                        onClick={() => setSelectedFeedback(fb)}
                      >
                        <FaEye />
                      </button>
                      {fb.status === "PENDING" && (
                        <>
                          <button 
                            className="btn btn-sm btn-success" 
                            onClick={() => approveFeedback(fb.feedbackId)}
                          >
                            <FaCheck />
                          </button>
                          <button 
                            className="btn btn-sm btn-warning" 
                            onClick={() => rejectFeedback(fb.feedbackId)}
                          >
                            <FaTimes />
                          </button>
                        </>
                      )}
                      <button 
                        className="btn btn-sm btn-danger" 
                        onClick={() => deleteFeedback(fb.feedbackId)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* View Details Modal */}
      {selectedFeedback && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Feedback Details</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedFeedback(null)}></button>
              </div>
              <div className="modal-body">
                <p><strong>User:</strong> {selectedFeedback.user?.username}</p>
                <p><strong>Flight:</strong> {selectedFeedback.booking?.flight?.flightName}</p>
                <p><strong>Rating:</strong> {renderStars(selectedFeedback.rating)} ({selectedFeedback.rating}/5)</p>
                <p><strong>Comment:</strong></p>
                <p className="border p-3 rounded bg-light">{selectedFeedback.comment}</p>
                <p><strong>Date:</strong> {selectedFeedback.createdAt && new Date(selectedFeedback.createdAt).toLocaleString()}</p>
                <p><strong>Status:</strong> <span className={`badge ${getStatusBadge(selectedFeedback.status)}`}>{selectedFeedback.status}</span></p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelectedFeedback(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageFeedback;