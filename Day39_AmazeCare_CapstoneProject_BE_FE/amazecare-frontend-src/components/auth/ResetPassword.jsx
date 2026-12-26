import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Form, Button, Alert, Card } from "react-bootstrap";
import AuthService from "../../services/AuthService";

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const navigate = useNavigate();

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!token) {
            setError("This reset link is invalid or incomplete.");
            return;
        }
        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setSubmitting(true);
        AuthService.resetPassword(token, newPassword)
            .then((res) => {
                setMessage(res.data);
                setTimeout(() => navigate("/"), 2000);
            })
            .catch((err) => {
                setError(err.response?.data || "Could not reset password. The link may have expired.");
            })
            .finally(() => setSubmitting(false));
    };

    return (
        <div className="auth-wrapper">
            <Card className="auth-card p-4">
                <h2 className="text-center mb-4">Reset Password</h2>
                {!token && <Alert variant="danger">This reset link is invalid or incomplete.</Alert>}
                {error && <Alert variant="danger">{error}</Alert>}
                {message && <Alert variant="success">{message} Redirecting to login...</Alert>}
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control type="password" value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control type="password" value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)} />
                    </Form.Group>
                    <Button type="submit" variant="primary" className="w-100" disabled={submitting || !token}>
                        {submitting ? "Resetting..." : "Reset Password"}
                    </Button>
                </Form>
                <p className="text-center mt-3">
                    <Link to="/">Back to Login</Link>
                </p>
            </Card>
        </div>
    );
};

export default ResetPassword;
