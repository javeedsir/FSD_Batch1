import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/payment.css";

function GpayPayment() {
  const location = useLocation();
  const navigate = useNavigate();

  const paymentId =
    location.state?.paymentId;

  const amount =
    location.state?.amount;

  const paymentMode =
    location.state?.paymentMode;

  const token =
    localStorage.getItem("token");

  const [pin, setPin] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  console.log(
    "Received Payment State:",
    location.state
  );

  const completePayment =
    async () => {

      if (pin.length < 4) {
        alert(
          "Enter valid PIN"
        );
        return;
      }

      try {
        setLoading(true);

        setTimeout(
          async () => {
            await axios.put(
              `http://localhost:4142/payments/complete/${paymentId}`,
              {},
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`
                }
              }
            );

            setLoading(false);
            setSuccess(true);

            setTimeout(() => {
              navigate(
                "/tickets"
              );
            }, 2500);

          },
          2000
        );

      } catch (error) {
        console.log(
          "Gpay Error:",
          error
        );

        if (
          error.response
        ) {
          console.log(
            error.response.data
          );
        }

        alert(
          "Payment Failed"
        );

        setLoading(false);
      }
    };

  return (
    <div className="gpay-bg">

      <div className="gpay-card">

        {!loading &&
          !success && (
            <>
              <h2>
                {
                  paymentMode
                } Payment
              </h2>

              <h1>
                ₹{amount}
              </h1>

              <p>
                Enter UPI PIN
              </p>

              <input
                type="password"
                maxLength="6"
                className="form-control mb-3"
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) =>
                  setPin(
                    e.target
                      .value
                  )
                }
              />

              <button
                className="btn btn-success w-100"
                onClick={
                  completePayment
                }
              >
                Pay Now
              </button>
            </>
          )}

        {loading && (
          <div className="text-center">
            <div className="spinner-border text-primary mb-3"></div>

            <h4>
              Processing Payment...
            </h4>

            <p>
              Sending money...
            </p>
          </div>
        )}

        {success && (
          <div className="text-center">
            <div className="success-circle">
              ✓
            </div>

            <h3 className="mt-3">
              Payment Successful
            </h3>

            <p>
              Redirecting
              to tickets...
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default GpayPayment;