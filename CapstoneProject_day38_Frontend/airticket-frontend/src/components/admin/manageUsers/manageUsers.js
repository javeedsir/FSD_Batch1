import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/admin.css";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, roleFilter, searchTerm]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/users",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUsers(response.data);

    } catch (error) {
      console.log(error);
      alert("Failed to fetch users");
    }
  };

  const applyFilters = () => {
    let updatedUsers = [...users];

    // Role filter
    if (roleFilter !== "ALL") {
      updatedUsers = updatedUsers.filter(
        (user) => user.role === roleFilter
      );
    }

    // Search filter
    if (searchTerm.trim() !== "") {
      updatedUsers = updatedUsers.filter(
        (user) =>
          user.name
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          user.username
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    setFilteredUsers(updatedUsers);
  };

  const getRoleBadge = (role) => {
    if (role === "ADMIN") return "badge bg-danger";
    if (role === "FLIGHT_OWNER") return "badge bg-warning text-dark";
    return "badge bg-primary";
  };

  return (
    <div className="admin-table-page">

      {/* Header */}
      <div className="admin-table-header">
        <div>
          <h2>👥 User Management</h2>
          <p className="text-muted">
            Total Users: {filteredUsers.length}
          </p>
        </div>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/adminDashboard")}
        >
          Back Dashboard
        </button>
      </div>

      {/* Filters */}
      <div className="row mb-4">

        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or username"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        <div className="col-md-6">
          <select
            className="form-control"
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(e.target.value)
            }
          >
            <option value="ALL">All Roles</option>
            <option value="USER">Only Users</option>
            <option value="ADMIN">Only Admins</option>
            <option value="FLIGHT_OWNER">
              Only Flight Owners
            </option>
          </select>
        </div>

      </div>

      {/* Table */}
      <div className="admin-table-container">

        {filteredUsers.length === 0 ? (
          <div className="text-center p-5">
            <h4>No users found</h4>
            <p className="text-muted">
              Try changing filters
            </p>
          </div>
        ) : (
          <table className="table modern-admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.userId}>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={getRoleBadge(user.role)}>
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
}

export default ManageUsers;