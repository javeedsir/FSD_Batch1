import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/admin.css";

function ManageRoleRequests() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchRequests();
    // eslint-disable-next-line
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/role-request",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setRequests(response.data);

    } catch (error) {
      console.log(error);
      alert("Failed to load requests");
    }
  };

  const approveRequest = async (id) => {
    try {
      await axios.put(
        `http://localhost:4142/role-request/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchRequests();
      alert("Request Approved");

    } catch (error) {
      console.log(error);
    }
  };

  const rejectRequest = async (id) => {
    try {
      await axios.put(
        `http://localhost:4142/role-request/reject/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchRequests();
      alert("Request Rejected");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-table-page">

      <div className="admin-table-header">
        <h2>🛡 Role Requests</h2>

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
              <th>User</th>
              <th>Requested Role</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req) => (
              <tr key={req.requestId}>
                <td>{req.username}</td>
                <td>{req.requestedRole}</td>
                <td>{req.reason}</td>
                <td>{req.status}</td>

                <td>
                  {req.status === "PENDING" && (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          approveRequest(req.requestId)
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          rejectRequest(req.requestId)
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ManageRoleRequests;