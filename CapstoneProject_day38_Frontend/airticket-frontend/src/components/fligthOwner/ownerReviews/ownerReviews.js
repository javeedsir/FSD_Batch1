// src/components/fligthOwner/ownerReviews/ownerReviews.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  FaStar, FaStarHalfAlt, FaRegStar, FaUser, FaCalendar, 
  FaThumbsUp, FaThumbsDown, FaSmile, FaFrown, FaMeh, 
  FaSearch, FaFilter, FaChartPie
} from "react-icons/fa";
import "../../../styles/owner.css";

function OwnerReviews() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/owner/reviews",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews(response.data.reviews || []);
      setStats({
        averageRating: response.data.averageRating || 0,
        totalReviews: response.data.totalReviews || 0,
        ratingDistribution: response.data.ratingDistribution || {}
      });
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="star-filled-pro" />);
      } else if (i - 0.5 <= rating) {
        stars.push(<FaStarHalfAlt key={i} className="star-half-pro" />);
      } else {
        stars.push(<FaRegStar key={i} className="star-empty-pro" />);
      }
    }
    return stars;
  };

  const getRatingText = (rating) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 3.5) return "Good";
    if (rating >= 2.5) return "Average";
    return "Needs Improvement";
  };

  const filteredReviews = reviews.filter(review => {
    if (filter !== "all" && review.rating !== parseInt(filter)) return false;
    if (searchTerm && !review.user?.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !review.comment?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="reviews-loading">
        <div className="spinner"></div>
        <p>Loading customer reviews...</p>
      </div>
    );
  }

  return (
    <div className="reviews-container-pro">
      {/* Header */}
      <div className="reviews-header-pro">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate("/flightOwnerDashboard")}>
            ← Back to Dashboard
          </button>
          <h1 className="page-title-pro">⭐ Customer Reviews</h1>
          <p className="page-subtitle">What your passengers are saying about their experience</p>
        </div>
      </div>

      {/* Rating Summary Section */}
      <div className="rating-summary-pro">
        <div className="rating-overview">
          <div className="average-rating-pro">
            <div className="rating-number">{stats.averageRating || 0}</div>
            <div className="rating-stars">{renderStars(stats.averageRating || 0)}</div>
            <div className="rating-text">{getRatingText(stats.averageRating || 0)}</div>
            <div className="rating-total">Based on {stats.totalReviews || 0} reviews</div>
          </div>

          <div className="rating-distribution-pro">
            {[5,4,3,2,1].map(rating => {
              const count = stats.ratingDistribution?.[rating] || 0;
              const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
              const colors = {5: "#28a745", 4: "#4facfe", 3: "#ffc107", 2: "#fd7e14", 1: "#dc3545"};
              return (
                <div key={rating} className="distribution-row-pro">
                  <span className="star-label">{rating} ★</span>
                  <div className="progress-bar-pro">
                    <div className="progress-fill-pro" style={{ width: `${percentage}%`, backgroundColor: colors[rating] }}></div>
                  </div>
                  <span className="count-label">{count}</span>
                </div>
              );
            })}
          </div>

          <div className="rating-summary-stats">
            <div className="summary-stat">
              <span className="stat-value">{((stats.ratingDistribution?.[5] || 0) / (stats.totalReviews || 1) * 100).toFixed(0)}%</span>
              <span className="stat-label">5 Star</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{((stats.ratingDistribution?.[4] || 0) / (stats.totalReviews || 1) * 100).toFixed(0)}%</span>
              <span className="stat-label">4 Star</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{((stats.ratingDistribution?.[3] || 0) / (stats.totalReviews || 1) * 100).toFixed(0)}%</span>
              <span className="stat-label">3 Star</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="reviews-filters">
        <div className="filter-buttons">
          <button className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All Reviews</button>
          <button className={`filter-btn ${filter === "5" ? "active" : ""}`} onClick={() => setFilter("5")}>5 ★</button>
          <button className={`filter-btn ${filter === "4" ? "active" : ""}`} onClick={() => setFilter("4")}>4 ★</button>
          <button className={`filter-btn ${filter === "3" ? "active" : ""}`} onClick={() => setFilter("3")}>3 ★</button>
          <button className={`filter-btn ${filter === "2" ? "active" : ""}`} onClick={() => setFilter("2")}>2 ★</button>
          <button className={`filter-btn ${filter === "1" ? "active" : ""}`} onClick={() => setFilter("1")}>1 ★</button>
        </div>
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by user or comment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Reviews List */}
      <div className="reviews-list-pro">
        {filteredReviews.length === 0 ? (
          <div className="no-reviews">
            <div className="no-reviews-icon">📝</div>
            <h3>No reviews found</h3>
            <p>Try adjusting your filters or check back later</p>
          </div>
        ) : (
          filteredReviews.map(review => (
            <div key={review.id} className="review-card-pro">
              <div className="review-header-pro">
                <div className="user-info-pro">
                  <div className="user-avatar"><FaUser /></div>
                  <div>
                    <div className="user-name">{review.user}</div>
                    <div className="flight-info">✈ {review.flight}</div>
                  </div>
                </div>
                <div className="rating-badge">
                  {renderStars(review.rating)}
                  <span className="rating-value">{review.rating}.0</span>
                </div>
              </div>
              
              <div className="review-comment-pro">
                <p>"{review.comment}"</p>
              </div>
              
              <div className="review-footer-pro">
                <div className="review-date">
                  <FaCalendar /> {review.date ? new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : "Recent"}
                </div>
                <div className="review-helpful">
                  <button className="helpful-btn"><FaThumbsUp /> Helpful</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sentiment Summary */}
      {reviews.length > 0 && (
        <div className="sentiment-summary">
          <h3>Customer Sentiment Analysis</h3>
          <div className="sentiment-stats">
            <div className="sentiment-item positive">
              <FaSmile />
              <span>Positive</span>
              <strong>{(((stats.ratingDistribution?.[5] || 0) + (stats.ratingDistribution?.[4] || 0)) / (stats.totalReviews || 1) * 100).toFixed(0)}%</strong>
            </div>
            <div className="sentiment-item neutral">
              <FaMeh />
              <span>Neutral</span>
              <strong>{((stats.ratingDistribution?.[3] || 0) / (stats.totalReviews || 1) * 100).toFixed(0)}%</strong>
            </div>
            <div className="sentiment-item negative">
              <FaFrown />
              <span>Negative</span>
              <strong>{(((stats.ratingDistribution?.[2] || 0) + (stats.ratingDistribution?.[1] || 0)) / (stats.totalReviews || 1) * 100).toFixed(0)}%</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerReviews;