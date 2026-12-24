// src/components/fligthOwner/ownerEarnings/ownerEarnings.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
  FaMoneyBillWave, FaChartLine, FaArrowUp, FaArrowDown, 
  FaPlane, FaCalendarWeek, FaCalendarAlt, FaTrophy, 
  FaRupeeSign, FaPercent, FaWallet, FaDownload, FaEye
} from "react-icons/fa";
import "../../../styles/owner.css";

function OwnerEarnings() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [earnings, setEarnings] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarnings();
    fetchMonthlyPerformance();
  }, []);

  const fetchEarnings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/owner/earnings",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEarnings(response.data);
    } catch (error) {
      console.error("Error fetching earnings:", error);
    }
  };

  const fetchMonthlyPerformance = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/owner/monthly-performance",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMonthlyData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching monthly data:", error);
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getMaxRevenue = () => {
    if (!monthlyData.length) return 1;
    return Math.max(...monthlyData.map(m => m.revenue), 1);
  };

  // Export to CSV function
  const exportToCSV = () => {
    if (!earnings && !monthlyData.length) {
      alert("No data to export");
      return;
    }

    // Prepare CSV data
    const csvRows = [];
    
    // Header
    csvRows.push(["SimplyFly - Earnings Report"]);
    csvRows.push([`Generated on: ${new Date().toLocaleString()}`]);
    csvRows.push([]);
    
    // Summary Section
    csvRows.push(["SUMMARY"]);
    csvRows.push(["Metric", "Value"]);
    csvRows.push(["Total Revenue", formatCurrency(earnings?.totalRevenue || 0)]);
    csvRows.push(["This Month", formatCurrency(earnings?.monthlyRevenue || 0)]);
    csvRows.push(["This Week", formatCurrency(earnings?.weeklyRevenue || 0)]);
    csvRows.push(["Average per Flight", formatCurrency((earnings?.totalRevenue || 0) / (Object.keys(earnings?.flightEarnings || {}).length || 1))]);
    csvRows.push(["Number of Flights", Object.keys(earnings?.flightEarnings || {}).length]);
    csvRows.push([]);
    
    // Monthly Performance
    csvRows.push(["MONTHLY PERFORMANCE"]);
    csvRows.push(["Month", "Bookings", "Revenue"]);
    monthlyData.forEach(item => {
      csvRows.push([item.month, item.bookings, formatCurrency(item.revenue)]);
    });
    csvRows.push([]);
    
    // Flight-wise Earnings
    csvRows.push(["FLIGHT-WISE EARNINGS"]);
    csvRows.push(["Flight", "Revenue", "Contribution (%)"]);
    if (earnings?.flightEarnings) {
      Object.entries(earnings.flightEarnings).forEach(([flight, revenue]) => {
        const percentage = (revenue / earnings.totalRevenue) * 100;
        csvRows.push([flight, formatCurrency(revenue), percentage.toFixed(1) + "%"]);
      });
    }
    
    // Create CSV string
    const csvContent = csvRows.map(row => row.join(",")).join("\n");
    
    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `earnings_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="earnings-loading">
        <div className="spinner"></div>
        <p>Loading earnings data...</p>
      </div>
    );
  }

  return (
    <div className="earnings-container-pro">
      {/* Header */}
      <div className="earnings-header-pro">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate("/flightOwnerDashboard")}>
            ← Back to Dashboard
          </button>
          <h1 className="page-title-pro">💰 Financial Analytics</h1>
          <p className="page-subtitle">Track your revenue and earnings performance</p>
        </div>
        <div className="header-right">
          <button className="export-btn" onClick={exportToCSV}>
            <FaDownload /> Export Report
          </button>
        </div>
      </div>

      {/* Stats Cards - Same as before */}
      <div className="earnings-stats-grid">
        <div className="stat-card-pro earnings-total">
          <div className="stat-icon-pro"><FaMoneyBillWave /></div>
          <div className="stat-content">
            <span className="stat-label">Total Revenue</span>
            <h2 className="stat-value">{formatCurrency(earnings?.totalRevenue || 0)}</h2>
            <span className="stat-trend positive"><FaArrowUp /> +24% from last year</span>
          </div>
        </div>

        <div className="stat-card-pro earnings-monthly">
          <div className="stat-icon-pro"><FaCalendarAlt /></div>
          <div className="stat-content">
            <span className="stat-label">This Month</span>
            <h2 className="stat-value">{formatCurrency(earnings?.monthlyRevenue || 0)}</h2>
            <span className="stat-trend positive"><FaArrowUp /> +12% from last month</span>
          </div>
        </div>

        <div className="stat-card-pro earnings-weekly">
          <div className="stat-icon-pro"><FaCalendarWeek /></div>
          <div className="stat-content">
            <span className="stat-label">This Week</span>
            <h2 className="stat-value">{formatCurrency(earnings?.weeklyRevenue || 0)}</h2>
            <span className="stat-trend positive"><FaArrowUp /> +5% from last week</span>
          </div>
        </div>

        <div className="stat-card-pro earnings-average">
          <div className="stat-icon-pro"><FaChartLine /></div>
          <div className="stat-content">
            <span className="stat-label">Average per Flight</span>
            <h2 className="stat-value">
              {formatCurrency((earnings?.totalRevenue || 0) / (Object.keys(earnings?.flightEarnings || {}).length || 1))}
            </h2>
            <span className="stat-label">across {Object.keys(earnings?.flightEarnings || {}).length} flights</span>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="earnings-chart-section">
        <div className="chart-header">
          <h3>Revenue Trend (Last 6 Months)</h3>
        </div>
        <div className="css-chart-container">
          {monthlyData.map((item, idx) => {
            const barHeight = (item.revenue / getMaxRevenue()) * 100;
            return (
              <div key={idx} className="chart-bar-item">
                <div className="chart-bar-label">{item.month}</div>
                <div className="chart-bar-wrapper">
                  <div className="chart-bar-fill" style={{ height: `${barHeight}%` }}>
                    <span className="chart-bar-value">₹{item.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div className="chart-bar-bookings">{item.bookings} bookings</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Flight-wise Earnings Table */}
      <div className="earnings-table-section">
        <h3>Flight Performance Breakdown</h3>
        <div className="earnings-table-container">
          <table className="earnings-table">
            <thead>
              <tr>
                <th>Flight</th>
                <th>Total Revenue</th>
                <th>Contribution</th>
              </tr>
            </thead>
            <tbody>
              {earnings?.flightEarnings && Object.entries(earnings.flightEarnings).map(([flight, revenue], index) => {
                const percentage = (revenue / earnings.totalRevenue) * 100;
                return (
                  <tr key={index}>
                    <td><FaPlane className="me-2" /> {flight}</td>
                    <td className="revenue-cell">{formatCurrency(revenue)}</td>
                    <td>
                      <div className="percentage-bar">
                        <div className="percentage-fill" style={{ width: `${percentage}%` }}></div>
                        <span className="percentage-text">{percentage.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights Section */}
      <div className="insights-section">
        <div className="insight-card">
          <FaTrophy className="insight-icon" />
          <h4>Best Performing Flight</h4>
          <p className="insight-value">{formatCurrency((earnings?.totalRevenue / (Object.keys(earnings?.flightEarnings || {}).length || 1)))}</p>
          <span className="insight-label">Average revenue per flight</span>
        </div>
        <div className="insight-card">
          <FaWallet className="insight-icon" />
          <h4>Monthly Goal Progress</h4>
          <div className="goal-progress">
            <div className="progress-bar"><div className="progress-fill" style={{ width: "68%" }}></div></div>
            <p className="insight-value">68%</p>
          </div>
          <span className="insight-label">of ₹5,00,000 monthly target</span>
        </div>
        <div className="insight-card">
          <FaPercent className="insight-icon" />
          <h4>Growth Rate</h4>
          <p className="insight-value positive">+15.5%</p>
          <span className="insight-label">Compared to last quarter</span>
        </div>
      </div>
    </div>
  );
}

export default OwnerEarnings;