import { useState } from "react";
import { Form, Button, Alert, Container, Card, Row, Col, InputGroup } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import AuthService from "../../services/AuthService";

const ChangePassword = () => {
    const [form, setForm]         = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
    const [show, setShow]         = useState({ old: false, new: false, confirm: false });
    const [errors, setErrors]     = useState({});
    const [serverError, setError] = useState("");
    const [success, setSuccess]   = useState("");
    const [saving, setSaving]     = useState(false);
    const username = localStorage.getItem("username");
    const role     = localStorage.getItem("role");
    const location = useLocation();
    const navigate = useNavigate();
    const forced   = location.state?.forced;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        // Clear the specific field's error as they type (but don't show new ones until submit)
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    };

    const validate = () => {
        const e = {};
        if (!form.oldPassword) e.oldPassword = "Current password is required";
        if (!form.newPassword) e.newPassword = "New password is required";
        else if (form.newPassword.length < 6) e.newPassword = "Password must be at least 6 characters";
        else if (form.newPassword === form.oldPassword) e.newPassword = "New password must be different from current password";
        if (!form.confirmPassword) e.confirmPassword = "Please confirm your new password";
        else if (form.newPassword !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(""); setSuccess("");
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        setSaving(true);
        AuthService.changePassword({ username, oldPassword: form.oldPassword, newPassword: form.newPassword })
            .then(() => {
                setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
                setSuccess(forced
                    ? "Password set successfully! Please log in with your new password."
                    : "Password changed successfully! Please log in again with your new password.");
                setTimeout(() => { localStorage.clear(); navigate("/"); }, 2000);
            })
            .catch(() => {
                setSaving(false);
                setError("Current password is incorrect. Please try again.");
            });
    };

    const roleLabel = role === "ROLE_DOCTOR" ? "Doctor" : role === "ROLE_PATIENT" ? "Patient" : "Admin";

    return (
        <div>
            <Navbar />
            <Container className="mt-5 mb-5">
                <Row className="justify-content-center">
                    <Col md={7} lg={5}>
                        {forced && (
                            <Alert variant="warning" className="d-flex align-items-center gap-2 mb-3">
                                <span style={{ fontSize: 20 }}>🔐</span>
                                <div><strong>First-time login:</strong> please set your own password before continuing.</div>
                            </Alert>
                        )}

                        <Card className="border-0 shadow">
                            <Card.Header className="border-0 py-3 px-4"
                                style={{ background: "linear-gradient(135deg,#0d9488,#0f766e)", color: "white" }}>
                                <div className="d-flex align-items-center gap-2">
                                    <span style={{ fontSize: 22 }}>🔒</span>
                                    <div>
                                        <h5 className="mb-0">{forced ? "Set Your Password" : "Change Password"}</h5>
                                        <small style={{ opacity: 0.85 }}>{roleLabel} account: {username}</small>
                                    </div>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                {serverError && <Alert variant="danger" className="py-2 small">{serverError}</Alert>}
                                {success     && <Alert variant="success" className="py-2 small">{success}</Alert>}

                                <Form onSubmit={handleSubmit} noValidate>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold small">Current Password <span className="text-danger">*</span></Form.Label>
                                        <InputGroup>
                                            <Form.Control
                                                type={show.old ? "text" : "password"}
                                                name="oldPassword" value={form.oldPassword}
                                                onChange={handleChange}
                                                placeholder="Enter your current password"
                                                isInvalid={!!errors.oldPassword}
                                            />
                                            <Button variant="outline-secondary"
                                                onClick={() => setShow({...show, old: !show.old})}
                                                style={{ fontSize: 12 }}>
                                                {show.old ? "🙈" : "👁"}
                                            </Button>
                                            <Form.Control.Feedback type="invalid">{errors.oldPassword}</Form.Control.Feedback>
                                        </InputGroup>
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold small">New Password <span className="text-danger">*</span></Form.Label>
                                        <InputGroup>
                                            <Form.Control
                                                type={show.new ? "text" : "password"}
                                                name="newPassword" value={form.newPassword}
                                                onChange={handleChange}
                                                placeholder="Choose a strong password (min. 6 characters)"
                                                isInvalid={!!errors.newPassword}
                                            />
                                            <Button variant="outline-secondary"
                                                onClick={() => setShow({...show, new: !show.new})}
                                                style={{ fontSize: 12 }}>
                                                {show.new ? "🙈" : "👁"}
                                            </Button>
                                            <Form.Control.Feedback type="invalid">{errors.newPassword}</Form.Control.Feedback>
                                        </InputGroup>
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold small">Confirm New Password <span className="text-danger">*</span></Form.Label>
                                        <InputGroup>
                                            <Form.Control
                                                type={show.confirm ? "text" : "password"}
                                                name="confirmPassword" value={form.confirmPassword}
                                                onChange={handleChange}
                                                placeholder="Type new password again"
                                                isInvalid={!!errors.confirmPassword}
                                            />
                                            <Button variant="outline-secondary"
                                                onClick={() => setShow({...show, confirm: !show.confirm})}
                                                style={{ fontSize: 12 }}>
                                                {show.confirm ? "🙈" : "👁"}
                                            </Button>
                                            <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                                        </InputGroup>
                                    </Form.Group>

                                    <Button type="submit" disabled={saving} className="w-100"
                                        style={{ background: "#0d9488", border: "none", padding: "9px" }}>
                                        {saving ? "Updating..." : "🔒 Update Password"}
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default ChangePassword;
