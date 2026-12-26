import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Alert, Card, InputGroup } from "react-bootstrap";
import AuthService from "../../services/AuthService";
import DoctorService from "../../services/DoctorService";
import PatientService from "../../services/PatientService";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw]     = useState(false);
    const [error, setError]       = useState("");
    const [loading, setLoading]   = useState(false);

    // Show a message if the user got here because their session expired
    if (typeof window !== "undefined" && window.location.search.includes("sessionExpired=1") && !error) {
        setTimeout(() => setError("Your session has expired. Please log in again."), 100);
        window.history.replaceState({}, "", "/");
    }
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        if (!username || !password) { setError("Please enter username and password"); return; }
        setLoading(true);
        AuthService.login(username, password)
            .then((response) => {
                const { token, role, email, passwordChangeRequired } = response.data;
                localStorage.setItem("token", token);
                localStorage.setItem("role", role);
                localStorage.setItem("username", username);
                if (email) localStorage.setItem("email", email);
                setLoading(false);

                if (passwordChangeRequired) {
                    navigate("/change-password", { state: { forced: true } });
                    return;
                }
                if (role === "ROLE_ADMIN") {
                    navigate("/admin/dashboard");
                } else if (role === "ROLE_DOCTOR") {
                    DoctorService.getByName(username)
                        .then((res) => { localStorage.setItem("doctorId", res.data.doctorId); navigate("/doctor/dashboard"); })
                        .catch(() => navigate("/doctor/dashboard"));
                } else {
                    if (email) {
                        PatientService.getByEmail(email)
                            .then((res) => { localStorage.setItem("patientId", res.data.patientId); navigate("/patient/dashboard"); })
                            .catch(() => { localStorage.removeItem("patientId"); navigate("/patient/dashboard"); });
                    } else navigate("/patient/dashboard");
                }
            })
            .catch(() => { setError("Invalid username or password"); setLoading(false); });
    };

    return (
        <div className="auth-wrapper">
            <Card className="auth-card">
                <div className="text-center mb-4">
                    <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#e0f2f1", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 28 }}>🏥</div>
                    <h2>AmazeCare</h2>
                    <p className="auth-subtitle">Healthcare Management System</p>
                </div>
                {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Username</Form.Label>
                        <Form.Control type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username" autoComplete="username" />
                    </Form.Group>
                    <Form.Group className="mb-1">
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                            <Form.Control type={showPw ? "text" : "password"} value={password}
                                onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                            <Button variant="outline-secondary" onClick={() => setShowPw(!showPw)}
                                style={{ fontSize: 13 }}>{showPw ? "Hide" : "Show"}</Button>
                        </InputGroup>
                    </Form.Group>
                    <div className="text-end mb-3">
                        <Link to="/forgot-password" style={{ fontSize: 13, color: "var(--primary)" }}>Forgot Password?</Link>
                    </div>
                    <Button type="submit" className="w-100 btn-primary py-2" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </Form>
                <hr />
                <Button variant="outline-secondary" className="w-100 mb-3"
                    onClick={() => window.location.href = `${apiUrl}/oauth2/authorization/google`}
                    style={{ fontSize: 13 }}>
                    🔵 Continue with Google
                </Button>
                <p className="text-center mb-0" style={{ fontSize: 13, color: "var(--text-muted)" }}>
                    New patient? <Link to="/register" style={{ color: "var(--primary)" }}>Register here</Link>
                </p>
            </Card>
        </div>
    );
};

export default Login;
