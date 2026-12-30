import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { registerUser } from "../../services/AuthService";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        phoneNumber: "",
        address: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {

        e.preventDefault();

        if (user.password !== user.confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }

        try {

            const registerData = {
                fullName: user.fullName,
                email: user.email,
                password: user.password,
                gender: user.gender,
                phoneNumber: user.phoneNumber,
                address: user.address
            };

            await registerUser(registerData);

            toast.success("Registration successful!");

            navigate("/login");

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data || "Registration failed."
            );

        }

    };

    return (

        <div className="register-container">

            <form className="register-form" onSubmit={handleRegister}>

                <h2>Become a Member</h2>

                <p className="register-quote">
                    Every great reader begins with a single page.
                </p>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={user.fullName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Library Email"
                    value={user.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={user.password}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={user.confirmPassword}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="gender"
                    placeholder="Gender"
                    value={user.gender}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    value={user.phoneNumber}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="address"
                    placeholder="Address"
                    value={user.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Create Membership
                </button>

                <p>
                    Already a member?{" "}
                    <Link to="/login">
                        Enter the Library
                    </Link>
                </p>

            </form>

        </div>

    );

}

export default Register;