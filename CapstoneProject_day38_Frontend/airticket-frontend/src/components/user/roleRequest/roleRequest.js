import React, { useState } from "react";
import axios from "axios";
import "../../../styles/user.css";

function RoleRequest() {

  const [requestedRole, setRequestedRole] =
    useState("");

  const [reason, setReason] =
    useState("");

  const token =
    localStorage.getItem("token");

  const submitRequest = async () => {
    try {
      await axios.post(
        "http://localhost:4142/role-request",
        {
          requestedRole,
          reason
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      alert(
        "Role Request Submitted Successfully"
      );

    } catch (error) {
      console.log(error);
      alert("Request Failed");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card p-5 shadow">

        <h2 className="text-center mb-4">
          Request Role Upgrade
        </h2>

        <select
          className="form-control mb-3"
          onChange={(e)=>
            setRequestedRole(
              e.target.value
            )
          }
        >
          <option>
            Select Role
          </option>

          <option value="FLIGHT_OWNER">
            Flight Owner
          </option>

          <option value="ADMIN">
            Admin
          </option>
        </select>

        <textarea
          className="form-control mb-3"
          placeholder="Why do you need this role?"
          onChange={(e)=>
            setReason(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-primary"
          onClick={submitRequest}
        >
          Submit Request
        </button>

      </div>
    </div>
  );
}

export default RoleRequest;