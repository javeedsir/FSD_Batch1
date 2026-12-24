import React, { useState } from "react";
import "../../../styles/user.css";

function Wallet() {

  const [balance, setBalance] = useState(
    Number(localStorage.getItem("wallet")) || 2800
  );

  const [amount, setAmount] = useState("");

  const addMoney = (customAmount) => {
    const finalAmount = customAmount || Number(amount);

    if (!finalAmount) {
      alert("Enter amount");
      return;
    }

    const newBalance = balance + finalAmount;

    setBalance(newBalance);

    localStorage.setItem(
      "wallet",
      newBalance
    );

    setAmount("");
  };

  return (
  <div className="wallet-bg">

   

    {/* Center Wallet Card */}
    <div className="wallet-card">

      <h2>💳 SimplyFly Wallet</h2>

      <h1 className="text-success">
        ₹{balance}
      </h1>

      <p className="text-muted">
        Available Balance
      </p>

      {/* Quick Add Buttons */}
      <div className="mb-3">
        <button
          className="btn btn-outline-primary m-1"
          onClick={() => addMoney(500)}
        >
          +₹500
        </button>

        <button
          className="btn btn-outline-primary m-1"
          onClick={() => addMoney(1000)}
        >
          +₹1000
        </button>

        <button
          className="btn btn-outline-primary m-1"
          onClick={() => addMoney(2000)}
        >
          +₹2000
        </button>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Enter custom amount"
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
      />

      <button
        className="btn btn-primary w-100"
        onClick={() => addMoney()}
      >
        Add Money
      </button>

    </div>
  </div>
);
}

export default Wallet;