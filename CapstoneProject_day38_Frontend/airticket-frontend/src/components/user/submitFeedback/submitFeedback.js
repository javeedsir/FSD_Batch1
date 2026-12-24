// src/components/user/submitFeedback/submitFeedback.js
import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { FaStar, FaArrowLeft } from "react-icons/fa";

function SubmitFeedback() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingId = location.state?.bookingId;
  const token = localStorage.getItem("token");

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  if (!bookingId) {
    return (
      <div className="container mt-5 text-center">
        <h3>No booking selected</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/bookings")}>
          Go to My Bookings
        </button>
      </div>
    );
  }

  const submitFeedback = async () => {
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `http://localhost:4142/feedback/submit?bookingId=${bookingId}&rating=${rating}&comment=${comment}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Thank you for your feedback! 🎉");
      navigate("/bookings");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Failed to submit feedback");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <button 
            className="btn btn-link mb-3" 
            onClick={() => navigate("/bookings")}
          >
            <FaArrowLeft /> Back to Bookings
          </button>

          <div className="card shadow-lg border-0 rounded-4 p-5">
            <h2 className="text-center mb-4">Share Your Experience ✈</h2>
            
            <div className="text-center mb-4">
              <div className="star-rating">
                {[...Array(5)].map((_, index) => {
                  const starValue = index + 1;
                  return (
                    <FaStar
                      key={index}
                      size={40}
                      color={starValue <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHover(starValue)}
                      onMouseLeave={() => setHover(0)}
                      style={{ cursor: "pointer", margin: "0 5px" }}
                    />
                  );
                })}
              </div>
              <p className="text-muted mt-2">
                {rating === 1 && "Poor"}
                {rating === 2 && "Fair"}
                {rating === 3 && "Good"}
                {rating === 4 && "Very Good"}
                {rating === 5 && "Excellent!"}
              </p>
            </div>

            <textarea
              className="form-control mb-4"
              rows="5"
              placeholder="Tell us about your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button
              className="btn btn-primary btn-lg"
              onClick={submitFeedback}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubmitFeedback;