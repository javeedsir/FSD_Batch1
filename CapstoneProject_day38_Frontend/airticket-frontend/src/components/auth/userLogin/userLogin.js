import React, { useState } from "react";
import axios from "axios";
import toast from 'react-hot-toast';
import { useNavigate, Link } from "react-router-dom";
import "../../../styles/auth.css";

function UserLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:4142/auth/login",
        {
          username: username,
          password: password
        }
      );

      console.log(response.data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);

      toast.success(`✈️ Welcome back, ${response.data.username}!`, {
        icon: '🎉',
        style: {
          background: '#28a745',
          color: '#fff',
        },
      });

      if (response.data.role === "ADMIN") {
        navigate("/adminDashboard");
      } 
      else if (response.data.role === "FLIGHT_OWNER") {
        navigate("/flightOwnerDashboard");
      } 
      else {
        navigate("/search");
      }

    } catch (error) {
      console.log(error.response);
      toast.error('❌ Invalid username or password!', {
        style: {
          background: '#dc3545',
          color: '#fff',
        },
      });
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-5">
          <div className="glass-card text-dark">

            <h2 className="text-center mb-4">
              ✈️ User Login
            </h2>

            <form onSubmit={loginUser}>

              <input
                className="form-control mb-3"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="text-center">
                <button className="btn btn-primary w-100">
                  Login
                </button>
              </div>

            </form>

            <p className="text-center mt-3">
              New User?{" "}
              <Link to="/register">
                Register Here
              </Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default UserLogin;