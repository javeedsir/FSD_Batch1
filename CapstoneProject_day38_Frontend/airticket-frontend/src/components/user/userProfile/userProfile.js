import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/user.css";

function UserProfile() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    address: "",
    dateOfBirth: ""
  });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4142/users/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(response.data);

      setUser(response.data);

    } catch (error) {
      console.log(error);
      alert("Failed to fetch profile");
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const updateProfile = async () => {
    try {
      await axios.put(
        "http://localhost:4142/users/profile",
        {
          name: user.name,
          email: user.email,
          phoneNumber: user.phoneNumber,
          address: user.address,
          dateOfBirth: user.dateOfBirth
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Profile Updated Successfully");

      setEditMode(false);

      fetchProfile();

    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">
          <div className="d-flex justify-content-between align-items-center mb-4">

  <h2 className="page-title">
    Page Title Here
  </h2>

  <button
    className="btn btn-light back-btn"
    onClick={() => navigate("/search")}
  >
    ← Back
  </button>

</div>
          <div className="card shadow-lg p-4 profile-card">

            <h2 className="text-center mb-4">
              ✈ My Profile
            </h2>

            <div className="text-center mb-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="profile"
                width="120"
              />
            </div>

            {/* Name */}
            <label>Name</label>
            <input
              className="form-control mb-3"
              name="name"
              value={user.name}
              disabled={!editMode}
              onChange={handleChange}
            />

            {/* Username */}
            <label>Username</label>
            <input
              className="form-control mb-3"
              value={user.username}
              disabled
            />

            {/* Email */}
            <label>Email</label>
            <input
              className="form-control mb-3"
              name="email"
              value={user.email}
              disabled={!editMode}
              onChange={handleChange}
            />

            {/* Phone */}
            <label>Phone Number</label>
            <input
              className="form-control mb-3"
              name="phoneNumber"
              value={user.phoneNumber}
              disabled={!editMode}
              onChange={handleChange}
            />

            {/* Address */}
            <label>Address</label>
            <input
              className="form-control mb-3"
              name="address"
              value={user.address}
              disabled={!editMode}
              onChange={handleChange}
            />

            {/* DOB */}
            <label>Date Of Birth</label>
            <input
              type="date"
              className="form-control mb-4"
              name="dateOfBirth"
              value={user.dateOfBirth}
              disabled={!editMode}
              onChange={handleChange}
            />

            {!editMode ? (
              <button
                className="btn btn-primary w-100"
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </button>
            ) : (
              <button
                className="btn btn-success w-100"
                onClick={updateProfile}
              >
                Update Profile
              </button>
            )}

            <button
              className="btn btn-secondary w-100 mt-3"
              onClick={() => navigate("/search")}
            >
              Back to Dashboard
            </button>
            
          </div>
        </div>

      </div>
    </div>
  );
}

export default UserProfile;