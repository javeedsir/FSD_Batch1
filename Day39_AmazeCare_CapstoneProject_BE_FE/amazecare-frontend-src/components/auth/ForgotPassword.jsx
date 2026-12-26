import { useState } from "react";
import { Link } from "react-router-dom";
import { Form, Button, Alert, Card } from "react-bootstrap";
import AuthService from "../../services/AuthService";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError("Please enter a valid email address");
            return;
        }

        setSubmitting(true);
        AuthService.forgotPassword(email.trim())
            .then((res) => setMessage(res.data))
            .catch(() => setError("Something went wrong. Please try again."))
            .finally(() => setSubmitting(false));
    };

    return (
        <div className="auth-wrapper">
            <Card className="auth-card p-4">
                <h2 className="text-center mb-4">Forgot Password</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                {message && <Alert variant="success">{message}</Alert>}
                <p className="text-muted">
                    Enter the email address linked to your account and we'll send you a link to reset your password.
                </p>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" value={email}
                            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                    </Form.Group>
                    <Button type="submit" variant="primary" className="w-100" disabled={submitting}>
                        {submitting ? "Sending..." : "Send Reset Link"}
                    </Button>
                </Form>
                <p className="text-center mt-3">
                    <Link to="/">Back to Login</Link>
                </p>
            </Card>
        </div>
    );
};

export default ForgotPassword;
