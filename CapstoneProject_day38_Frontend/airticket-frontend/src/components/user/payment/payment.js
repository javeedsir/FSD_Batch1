import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../../../styles/payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const bookingId = location.state?.bookingId;
  const amount = location.state?.amount;

  const token = localStorage.getItem("token");
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!bookingId) {
      alert("No booking selected. Please go to My Bookings.");
      navigate("/bookings");
    }
  }, [bookingId, navigate]);

  const payNow = async () => {
    if (!bookingId) {
      alert("Invalid booking");
      return;
    }

    setProcessing(true);

    try {
      const response = await axios.post(
        `http://localhost:4142/payments?bookingId=${bookingId}&paymentMode=${paymentMode}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("Payment Create Response:", response.data);

      const paymentId = response.data.paymentId || response.data.id;

      if (!paymentId) {
        alert("Payment ID not received");
        setProcessing(false);
        return;
      }

      // Wallet payment flow
      if (paymentMode === "WALLET") {
        let walletBalance = Number(localStorage.getItem("wallet")) || 2800;

        if (walletBalance < amount) {
          alert("Insufficient wallet balance");
          setProcessing(false);
          return;
        }

        walletBalance -= amount;
        localStorage.setItem("wallet", walletBalance);

        await axios.put(
          `http://localhost:4142/payments/complete/${paymentId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Payment Successful! 🎉");
        navigate("/tickets");
      } else {
        // Other payment methods
        navigate("/gpay", {
          state: {
            paymentId: paymentId,
            amount: amount,
            paymentMode: paymentMode
          }
        });
      }
    } catch (error) {
      console.log("PAYMENT ERROR:", error);
      
      if (error.response) {
        console.log("Error data:", error.response.data);
        
        // Handle specific error messages
        if (error.response.data === "Payment already exists") {
          alert("A payment is already pending for this booking. Please continue or contact support.");
        } else if (error.response.data === "Payment already completed for this booking") {
          alert("This booking has already been paid for. View your tickets.");
          navigate("/tickets");
        } else {
          alert("Payment Failed: " + (error.response.data || "Please try again"));
        }
      } else {
        alert("Payment Failed: Network error");
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="payment-bg">
      <div className="payment-card">
        <h2 className="mb-4">Secure Payment</h2>
        <div className="payment-summary">
          <h4>Total Amount</h4>
          <h1>₹{amount}</h1>
        </div>
        <label>Choose Payment Method</label>
        <select
          className="form-control mb-4"
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
          disabled={processing}
        >
          <option value="UPI">UPI</option>
          <option value="CARD">Debit/Credit Card</option>
          <option value="NETBANKING">Net Banking</option>
          <option value="WALLET">Wallet</option>
        </select>
        <button 
          className="btn btn-primary w-100" 
          onClick={payNow}
          disabled={processing}
        >
          {processing ? "Processing..." : "Proceed Payment"}
        </button>
      </div>
    </div>
  );
}

export default Payment;