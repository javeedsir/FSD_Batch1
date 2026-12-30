import "./Login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { login } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { loginUser } = useAuth();

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm();

    const onSubmit = async (data) => {

        try {

            const response = await login(data);

            loginUser(response);

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (error) {

            alert("Invalid Username or Password");

        }

    };

    const [showPassword, setShowPassword] = useState(false);

    return (

        <div className="login-container">

            <div className="login-left">

                <h1>EasyPay</h1>

                <h3>Payroll Management System</h3>

                <p>

                    Manage employees, payroll,
                    leave requests and payments
                    from one secure platform.

                </p>

            </div>

            <div className="login-right">

                <div className="login-card">

                    <h2>Welcome Back</h2>

                    <p>Please login to continue</p>

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="mb-3">

                            <label className="form-label">

                                Username

                            </label>

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Enter Username"

                                {

                                ...register("username", {

                                    required: "Username is required"

                                })

                                }

                            />

                            <small className="text-danger">

                                {errors.username?.message}

                            </small>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Password
                            </label>

                            <div className="password-container">

                                <input

                                    type={showPassword ? "text" : "password"}

                                    className="form-control password-input"

                                    placeholder="Enter Password"

                                    {

                                    ...register("password", {

                                        required: "Password is required"

                                    })

                                    }

                                />

                                <small className="text-danger">

                                    {errors.password?.message}

                                </small>

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>

                            </div>

                        </div>

                        <div className="login-options">

                            <div className="remember-me">

                                <input
                                    type="checkbox"
                                    id="remember"
                                />

                                <label htmlFor="remember">

                                    Remember Me

                                </label>

                            </div>

                            <a href="#">

                                Forgot Password?

                            </a>

                        </div>

                        <button
                            className="btn btn-primary w-100 mt-4">

                            Login

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default Login;