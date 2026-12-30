import { Link } from "react-router-dom";
import "./Login.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { loginUser } from "../../services/AuthService";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log("Email:",email);
            console.log("pwd",password);

            const response = await loginUser({
                email:email.trim().toLowerCase(),
                password
            });

            console.log(response.data);
            console.log(response.data.user);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userId", response.data.userId);
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("isLoggedIn", "true");

            toast.success("Login Successful!");

            navigate("/");

        } catch (error) {

            console.error(error);
            console.log(error.response);
            console.log(error.response?.data);
            toast.error("Invalid email or password");
        }
    };
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Welcome Back</h2>
                <p className="library-quote">Unlock the shelves of timeless knowledge.</p>

                <input
                    type="email"
                    placeholder="Library Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Library Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;