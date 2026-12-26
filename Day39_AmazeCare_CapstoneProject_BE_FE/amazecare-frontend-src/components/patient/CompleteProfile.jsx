import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert, Container, Card, Row, Col } from "react-bootstrap";
import Navbar from "../Navbar";
import PatientService from "../../services/PatientService";

const CompleteProfile = () => {
    const navigate = useNavigate();
    const [patient, setPatient] = useState({
        fullName: localStorage.getItem("username") || "",
        dateOfBirth: "",
        gender: "",
        contactNumber: "",
        email: localStorage.getItem("email") || ""
    });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        setPatient({ ...patient, [e.target.name]: e.target.value });
        // Clear the error for this field as user types
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    };

    const validate = () => {
        const e = {};
        // Full name: 2-60 chars, only letters and spaces
        if (!patient.fullName.trim()) e.fullName = "Full name is required";
        else if (patient.fullName.trim().length < 2) e.fullName = "Name must be at least 2 characters";
        else if (patient.fullName.trim().length > 60) e.fullName = "Name cannot exceed 60 characters";
        else if (!/^[A-Za-z\s.'-]+$/.test(patient.fullName)) e.fullName = "Name can only contain letters, spaces, dots, and hyphens";

        // Date of Birth: required, must be in past, reasonable range
        if (!patient.dateOfBirth) {
            e.dateOfBirth = "Date of birth is required";
        } else {
            const dob = new Date(patient.dateOfBirth);
            const today = new Date();
            const minDate = new Date();
            minDate.setFullYear(today.getFullYear() - 120);
            if (dob >= today) e.dateOfBirth = "Date of birth must be in the past";
            else if (dob < minDate) e.dateOfBirth = "Please enter a valid date of birth";
        }

        // Gender: required
        if (!patient.gender) e.gender = "Please select a gender";

        // Contact number: exactly 10 digits
        if (!patient.contactNumber) e.contactNumber = "Contact number is required";
        else if (!/^[6-9]\d{9}$/.test(patient.contactNumber)) e.contactNumber = "Enter a valid 10-digit Indian mobile number";

        // Email: required, valid format, real domain
        if (!patient.email) e.email = "Email is required";
        else if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|amazecare\.com|[A-Za-z0-9.-]+\.(com|org|net|in|edu|co))$/.test(patient.email)) {
            e.email = "Please enter a valid email address (check spelling)";
        }

        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setServerError("");
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        setSaving(true);
        PatientService.create(patient)
            .then((response) => {
                localStorage.setItem("patientId", response.data.patientId);
                navigate("/patient/dashboard");
            })
            .catch((err) => {
                setSaving(false);
                if (err.response?.data?.message) setServerError(err.response.data.message);
                else setServerError("Could not save profile. Please try again.");
            });
    };

    // Calculate max date for DOB (today) and min date (120 years ago)
    const today = new Date().toISOString().split("T")[0];
    const minDate = new Date();
    minDate.setFullYear(minDate.getFullYear() - 120);
    const minDateStr = minDate.toISOString().split("T")[0];

    return (
        <div>
            <Navbar />
            <Container className="mt-4" style={{ maxWidth: "720px" }}>
                <Card className="border-0 shadow-sm">
                    <Card.Header className="border-0 py-3 px-4" style={{ background: "#0d9488", color: "white" }}>
                        <h5 className="mb-0">👤 Complete Your Profile</h5>
                        <small style={{ opacity: 0.85 }}>Fill in your details to start booking appointments</small>
                    </Card.Header>
                    <Card.Body className="p-4">
                        {serverError && <Alert variant="danger" className="py-2 small">{serverError}</Alert>}

                        <Form onSubmit={handleSubmit} noValidate>
                            <Row className="g-3">
                                {/* Full Name */}
                                <Col md={12}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold small">Full Name <span className="text-danger">*</span></Form.Label>
                                        <Form.Control
                                            type="text" name="fullName" value={patient.fullName}
                                            onChange={handleChange} placeholder="e.g. Abbas S"
                                            isInvalid={!!errors.fullName}
                                        />
                                        <Form.Control.Feedback type="invalid">{errors.fullName}</Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* DOB */}
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold small">Date of Birth <span className="text-danger">*</span></Form.Label>
                                        <Form.Control
                                            type="date" name="dateOfBirth" value={patient.dateOfBirth}
                                            onChange={handleChange} max={today} min={minDateStr}
                                            isInvalid={!!errors.dateOfBirth}
                                        />
                                        <Form.Control.Feedback type="invalid">{errors.dateOfBirth}</Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Gender */}
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold small">Gender <span className="text-danger">*</span></Form.Label>
                                        <Form.Select
                                            name="gender" value={patient.gender}
                                            onChange={handleChange}
                                            isInvalid={!!errors.gender}
                                        >
                                            <option value="">-- Select gender --</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Contact */}
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold small">Mobile Number <span className="text-danger">*</span></Form.Label>
                                        <Form.Control
                                            type="tel" name="contactNumber" value={patient.contactNumber}
                                            onChange={handleChange}
                                            placeholder="10-digit mobile number"
                                            maxLength={10}
                                            isInvalid={!!errors.contactNumber}
                                        />
                                        <Form.Control.Feedback type="invalid">{errors.contactNumber}</Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Email — locked */}
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold small">Email <span className="text-muted">(from login)</span></Form.Label>
                                        <Form.Control
                                            type="email" name="email" value={patient.email}
                                            readOnly
                                            style={{ background: "#f1f5f9", cursor: "not-allowed" }}
                                        />
                                        <Form.Text className="text-muted small">
                                            This is your registered email and cannot be changed here.
                                        </Form.Text>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="d-flex gap-2 mt-4">
                                <Button type="submit" disabled={saving} style={{ background: "#0d9488", border: "none", padding: "8px 24px" }}>
                                    {saving ? "Saving..." : "Save Profile"}
                                </Button>
                                <Button type="button" variant="outline-secondary" onClick={() => navigate("/patient/dashboard")}>
                                    Cancel
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default CompleteProfile;
