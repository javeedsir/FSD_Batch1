import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert, Container, Card, InputGroup } from "react-bootstrap";
import Navbar from "../Navbar";
import DoctorService from "../../services/DoctorService";

const AddDoctor = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [doctor, setDoctor] = useState({
        name: "",
        email: "",
        password: "",
        specialty: "",
        experience: "",
        qualification: "",
        designation: ""
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setDoctor({ ...doctor, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!doctor.name.trim()) {
            newErrors.name = "Doctor name is required";
        } else if (doctor.name.trim().length < 2) {
            newErrors.name = "Name must be at least 2 characters";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!doctor.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(doctor.email.trim())) {
            newErrors.email = "Enter a valid email address";
        }

        if (!doctor.password.trim()) {
            newErrors.password = "Password is required";
        } else if (doctor.password.trim().length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!doctor.specialty.trim()) newErrors.specialty = "Specialty is required";
        if (doctor.experience === "" || doctor.experience < 0) {
            newErrors.experience = "Enter valid experience (0 or more)";
        }
        if (!doctor.qualification.trim()) newErrors.qualification = "Qualification is required";
        if (!doctor.designation.trim()) newErrors.designation = "Designation is required";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        DoctorService.create(doctor)
            .then(() => navigate("/admin/doctors"))
            .catch((err) => {
                const msg = err.response?.data || "Could not add doctor. Please try again.";
                setErrors({ form: msg });
            });
    };

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <Card className="form-card mx-auto">
                    <Card.Body>
                        <h3 className="mb-4">Add New Doctor</h3>
                        {errors.form && <Alert variant="danger">{errors.form}</Alert>}
                        <Form onSubmit={handleSubmit} autoComplete="off">
                            <Form.Group className="mb-3">
                                <Form.Label>Doctor Name</Form.Label>
                                <Form.Control type="text" name="name" placeholder="e.g. POORNIMA C"
                                    value={doctor.name} onChange={handleChange} />
                                {errors.name && <small className="text-danger">{errors.name}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="email" name="email" autoComplete="new-password" placeholder="e.g. doctor@amazecare.com"
                                    value={doctor.email} onChange={handleChange} />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Initial Password</Form.Label>
                                <InputGroup>
                                    <Form.Control
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        autoComplete="new-password"
                                        placeholder="Set an initial login password"
                                        value={doctor.password}
                                        onChange={handleChange}
                                    />
                                    <Button
                                        variant="outline-secondary"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{ fontSize: 12 }}
                                        type="button"
                                    >
                                        {showPassword ? "🙈" : "👁"}
                                    </Button>
                                </InputGroup>
                                {errors.password && <small className="text-danger">{errors.password}</small>}
                                <Form.Text className="text-muted">
                                    The doctor will be required to change this on first login.
                                </Form.Text>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Specialty</Form.Label>
                                <Form.Control type="text" name="specialty" placeholder="e.g. Obstetrics and Gynecology"
                                    value={doctor.specialty} onChange={handleChange} />
                                {errors.specialty && <small className="text-danger">{errors.specialty}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Experience (years)</Form.Label>
                                <Form.Control type="number" name="experience" placeholder="e.g. 18"
                                    value={doctor.experience} onChange={handleChange} />
                                {errors.experience && <small className="text-danger">{errors.experience}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Qualification</Form.Label>
                                <Form.Control type="text" name="qualification" placeholder="e.g. MS (OG)"
                                    value={doctor.qualification} onChange={handleChange} />
                                {errors.qualification && <small className="text-danger">{errors.qualification}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Designation</Form.Label>
                                <Form.Control type="text" name="designation" placeholder="e.g. Associate Professor/Consultant"
                                    value={doctor.designation} onChange={handleChange} />
                                {errors.designation && <small className="text-danger">{errors.designation}</small>}
                            </Form.Group>

                            <Button type="submit" variant="primary">Add Doctor</Button>
                            <Button type="button" variant="secondary" className="ms-2" onClick={() => navigate("/admin/doctors")}>Cancel</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default AddDoctor;
