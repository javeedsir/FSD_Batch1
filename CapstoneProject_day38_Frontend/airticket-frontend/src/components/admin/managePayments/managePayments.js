import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/admin.css";

function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPayments();
    // eslint-disable-next-line
  }, []);

  const fetchPayments = async () => {
    const response = await axios.get(
      "http://localhost:4142/payments",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setPayments(response.data);
  };

  return (
    <div className="admin-table-page">

      <div className="admin-table-header">
        <h2>💰 Payment Records</h2>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/adminDashboard")}
        >
          Back Dashboard
        </button>
      </div>

      <div className="admin-table-container">

        <table className="table modern-admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.paymentId}>
                <td>{payment.paymentId}</td>
                <td>₹{payment.amount}</td>
                <td>{payment.paymentMode}</td>
                <td>{payment.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ManagePayments;