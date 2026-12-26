import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Alert, Card, InputGroup } from "react-bootstrap";
import AuthService from "../../services/AuthService";

// Approved email domains — must match backend whitelist
const APPROVED_DOMAINS = [
    "gmail.com", "yahoo.com", "yahoo.co.in", "yahoo.in",
    "outlook.com", "hotmail.com", "live.com",
    "icloud.com", "me.com", "mac.com",
    "protonmail.com", "proton.me",
    "rediffmail.com", "rediff.com",
    "amazecare.com", "hexaware.com"
];

// Common typos of gmail.com and other providers — for helpful "did you mean?" hints
const TYPO_MAP = {
    // Gmail typos
    "gmial.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.co": "gmail.com",
    "gmai.com": "gmail.com", "gmali.com": "gmail.com", "gnail.com": "gmail.com",
    "gmail.cm": "gmail.com", "gmail.con": "gmail.com", "gmail.om": "gmail.com",
    "gmail.comm": "gmail.com", "gmails.com": "gmail.com", "gmial.co": "gmail.com",
    "gmaill.co": "gmail.com", "gemail.com": "gmail.com", "gmail.co.in": "gmail.com",
    // Yahoo typos
    "yahho.com": "yahoo.com", "yaho.com": "yahoo.com", "yhoo.com": "yahoo.com",
    "yahoo.cm": "yahoo.com", "yahoo.con": "yahoo.com", "yahoomail.com": "yahoo.com",
    // Outlook / Hotmail typos
    "outlok.com": "outlook.com", "outloook.com": "outlook.com", "otlook.com": "outlook.com",
    "hotmial.com": "hotmail.com", "hotmall.com": "hotmail.com", "hotmai.com": "hotmail.com",
    "hotmali.com": "hotmail.com", "hotmail.co": "hotmail.com",
    // iCloud typos
    "iclod.com": "icloud.com", "icloud.co": "icloud.com", "icould.com": "icloud.com",
};

const Register = () => {
    const [form, setForm]       = useState({ name: "", email: "", password: "", confirmPassword: "" });
    const [show, setShow]       = useState({ pw: false, confirm: false });
    const [errors, setErrors]   = useState({});
    const [success, setSuccess] = useState("");
    const [saving, setSaving]   = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    };

    const validateEmail = (email) => {
        const trimmed = email.trim().toLowerCase();
        if (!trimmed) return "Email is required";

        // Basic structure check
        if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmed)) {
            return "Invalid email format";
        }

        const domain = trimmed.split("@")[1];

        // Check for known typo — give helpful hint
        if (TYPO_MAP[domain]) {
            return `Did you mean "@${TYPO_MAP[domain]}"? Check the spelling.`;
        }

        // Check against whitelist
        if (!APPROVED_DOMAINS.includes(domain)) {
            return "Please use gmail.com, yahoo.com, outlook.com, hotmail.com, icloud.com, or amazecare.com. Check spelling!";
        }

        return null;
    };

    const validate = () => {
        const e = {};

        // Name
        if (!form.name.trim()) e.name = "Full name is required";
        else if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
        else if (form.name.trim().length > 60) e.name = "Name cannot exceed 60 characters";
        else if (!/^[A-Za-z\s.'-]+$/.test(form.name)) e.name = "Name can only contain letters, spaces, dots, and hyphens";

        // Email
        const emailErr = validateEmail(form.email);
        if (emailErr) e.email = emailErr;

        // Password
        if (!form.password) e.password = "Password is required";
        else if (form.password.length < 6) e.password = "Password must be at least 6 characters";

        // Confirm password
        if (!form.confirmPassword) e.confirmPassword = "Please confirm your password";
        else if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";

        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        setSaving(true);
        const userInfo = {
            name: form.name.trim(),
            email: form.email.trim().toLowerCase(),
            password: form.password,
            roles: "ROLE_PATIENT"
        };
        AuthService.register(userInfo)
            .then(() => {
                setSuccess("Registration successful! Redirecting to login...");
                setTimeout(() => navigate("/"), 1500);
            })
            .catch((err) => {
                setSaving(false);
                const msg = err.response?.data;
                if (typeof msg === "string" && msg.length > 0 && msg.length < 300) {
                    setErrors({ form: msg });
                } else if (msg?.message) {
                    setErrors({ form: msg.message });
                } else {
                    setErrors({ form: "Registration failed. Username or email may already exist." });
                }
            });
    };

    return (
        <div className="auth-wrapper">
            <Card className="auth-card">
                <div className="text-center mb-4">
                    <div style={{
                        width: 60, height: 60, borderRadius: "50%",
                        background: "#e0f2f1", display: "flex",
                        alignItems: "center", justifyContent: "center",
                        margin: "0 auto 12px", fontSize: 28
                    }}>🏥</div>
                    <h2>Patient Registration</h2>
                    <p className="auth-subtitle">Create your account to book appointments</p>
                </div>

                {errors.form && <Alert variant="danger" className="py-2 small">{errors.form}</Alert>}
                {success     && <Alert variant="success" className="py-2 small">{success}</Alert>}

                <Form onSubmit={handleSubmit} noValidate>
                    <Form.Group className="mb-3">
                        <Form.Label>Full Name <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="text" name="name" value={form.name} onChange={handleChange}
                            placeholder="e.g. Abbas S"
                            isInvalid={!!errors.name}
                        />
                        <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="e.g. abbas@gmail.com"
                            isInvalid={!!errors.email}
                            autoComplete="email"
                        />
                        <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Password <span className="text-danger">*</span></Form.Label>
                        <InputGroup>
                            <Form.Control
                                type={show.pw ? "text" : "password"}
                                name="password" value={form.password} onChange={handleChange}
                                placeholder="Min. 6 characters"
                                isInvalid={!!errors.password}
                                autoComplete="new-password"
                            />
                            <Button variant="outline-secondary"
                                onClick={() => setShow({...show, pw: !show.pw})}
                                style={{ fontSize: 12 }}>
                                {show.pw ? "🙈" : "👁"}
                            </Button>
                            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label>Confirm Password <span className="text-danger">*</span></Form.Label>
                        <InputGroup>
                            <Form.Control
                                type={show.confirm ? "text" : "password"}
                                name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                                placeholder="Retype your password"
                                isInvalid={!!errors.confirmPassword}
                                autoComplete="new-password"
                            />
                            <Button variant="outline-secondary"
                                onClick={() => setShow({...show, confirm: !show.confirm})}
                                style={{ fontSize: 12 }}>
                                {show.confirm ? "🙈" : "👁"}
                            </Button>
                            <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Button type="submit" disabled={saving} className="w-100 btn-primary py-2">
                        {saving ? "Registering..." : "Register"}
                    </Button>
                </Form>

                <p className="text-center mt-3 mb-0" style={{ fontSize: 13, color: "var(--text-muted)" }}>
                    Already have an account? <Link to="/" style={{ color: "var(--primary)" }}>Login here</Link>
                </p>
            </Card>
        </div>
    );
};

export default Register;
