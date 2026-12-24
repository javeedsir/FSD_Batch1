import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../../styles/auth.css";

function UserRegister() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
    phoneNumber: "",
    address: "",
    dateOfBirth: "",
    role: "USER"
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
  setUser({
    ...user,
    [e.target.name]: e.target.value
  });

  setErrors((prev) => ({
    ...prev,
    [e.target.name]: ""
  }));
};
const validateForm = () => {

  let newErrors = {};

  // Name
  if (!user.name.trim()) {
    newErrors.name = "Full Name is required";
  } else if (!/^[A-Za-z ]+$/.test(user.name)) {
    newErrors.name = "Only alphabets are allowed";
  }

  // Username
  if (!user.username.trim()) {
    newErrors.username = "Username is required";
  } else if (user.username.length < 4) {
    newErrors.username = "Username must be at least 4 characters";
  }

  // Email
  if (!user.email.trim()) {
    newErrors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(user.email)
  ) {
    newErrors.email = "Enter a valid email";
  }

  // Password
  if (!user.password) {
    newErrors.password = "Password is required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(user.password)
  ) {
    newErrors.password =
      "Min 8 chars, 1 Uppercase, 1 Lowercase, 1 Number & 1 Special Character";
  }

  // Phone
  if (!/^[0-9]{10}$/.test(user.phoneNumber)) {
    newErrors.phoneNumber = "Enter a valid 10-digit phone number";
  }

  // Address
  if (!user.address.trim()) {
    newErrors.address = "Address is required";
  }

  // DOB
  if (!user.dateOfBirth) {
    newErrors.dateOfBirth = "Date of Birth is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  const registerUser = async (e) => {
    e.preventDefault();

if (!validateForm()) {
  return;
}

    try {
      console.log(user);

      const response = await axios.post(
        "http://localhost:4142/auth/register",
        user
      );

      console.log(response.data);

      alert("Registration Successful ✈️");

      navigate("/login");

    } catch (error) {

  if (error.response?.status === 409) {
    setErrors((prev) => ({
      ...prev,
      username: "Username already exists"
    }));
  } else {
    alert("Registration Failed");
  }

}


  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-6">
          <div className="glass-card text-dark">

            <h2 className="text-center mb-4">
              ✈️ Create Your SimplyFly Account
            </h2>

            <form onSubmit={registerUser}>

              <input
  name="name"
  placeholder="Full Name"
  className="form-control"
  onChange={handleChange}
/>
{errors.name && (
  <small className="text-danger">{errors.name}</small>
)}
<br />

              <input
  name="username"
  placeholder="Username"
  className="form-control"
  onChange={handleChange}
/>
{errors.username && (
  <small className="text-danger">{errors.username}</small>
)}
<br />

              <input
  type="password"
  name="password"
  placeholder="Password"
  className="form-control"
  onChange={handleChange}
/>
{errors.password && (
  <small className="text-danger">{errors.password}</small>
)}
<br />

             <input
  name="email"
  placeholder="Email Address"
  className="form-control"
  onChange={handleChange}
/>
{errors.email && (
  <small className="text-danger">{errors.email}</small>
)}
<br />
              <input
  name="phoneNumber"
  placeholder="Phone Number"
  className="form-control"
  onChange={handleChange}
/>
{errors.phoneNumber && (
  <small className="text-danger">{errors.phoneNumber}</small>
)}
<br />

              <input
  name="address"
  placeholder="Address"
  className="form-control"
  onChange={handleChange}
/>
{errors.address && (
  <small className="text-danger">{errors.address}</small>
)}
<br />

              <label className="mb-2">
                Date of Birth
              </label>
<input
  type="date"
  name="dateOfBirth"
  className="form-control"
  onChange={handleChange}
/>

{errors.dateOfBirth && (
  <small className="text-danger">
    {errors.dateOfBirth}
  </small>
)}

<br />

              <button className="btn btn-success w-100">
                Register Now
              </button>

            </form>

            <p className="text-center mt-3">
              Already have an account?{" "}
              <Link to="/login">
                Login Here
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default UserRegister;