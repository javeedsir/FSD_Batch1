import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Alert, Container, Card } from "react-bootstrap";
import Navbar from "../Navbar";
import PatientService from "../../services/PatientService";

const EditPatient = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState({
        patientId: "",
        fullName: "",
        dateOfBirth: "",
        gender: "",
        contactNumber: "",
        email: ""
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        PatientService.get(id)
            .then((response) => setPatient(response.data))
            .catch(() => setErrors({ form: "Could not load patient." }));
    }, [id]);

    const handleChange = (e) => {
        setPatient({ ...patient, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!patient.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        } else if (patient.fullName.trim().length < 2) {
            newErrors.fullName = "Name must be at least 2 characters";
        }
        if (!patient.dateOfBirth) {
            newErrors.dateOfBirth = "Date of birth is required";
        } else if (new Date(patient.dateOfBirth) >= new Date()) {
            newErrors.dateOfBirth = "Date of birth must be in the past";
        }
        if (!patient.gender) newErrors.gender = "Gender is required";
        if (!/^\d{10}$/.test(patient.contactNumber)) {
            newErrors.contactNumber = "Contact number must be 10 digits";
        }
        if (!patient.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(patient.email)) {
            newErrors.email = "Enter a valid email";
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        PatientService.update(patient)
            .then(() => navigate("/admin/patients"))
            .catch(() => setErrors({ form: "Could not update patient. Please try again." }));
    };

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <Card className="form-card mx-auto">
                    <Card.Body>
                        <h3 className="mb-4">Edit Patient</h3>
                        {errors.form && <Alert variant="danger">{errors.form}</Alert>}
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control type="text" name="fullName" value={patient.fullName} onChange={handleChange} />
                                {errors.fullName && <small className="text-danger">{errors.fullName}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Date of Birth</Form.Label>
                                <Form.Control type="date" name="dateOfBirth" value={patient.dateOfBirth} onChange={handleChange} />
                                {errors.dateOfBirth && <small className="text-danger">{errors.dateOfBirth}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Gender</Form.Label>
                                <Form.Select name="gender" value={patient.gender} onChange={handleChange}>
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </Form.Select>
                                {errors.gender && <small className="text-danger">{errors.gender}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Contact Number</Form.Label>
                                <Form.Control type="text" name="contactNumber" value={patient.contactNumber} onChange={handleChange} />
                                {errors.contactNumber && <small className="text-danger">{errors.contactNumber}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="email" name="email" value={patient.email} onChange={handleChange} />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </Form.Group>

                            <Button type="submit" variant="success">Update Patient</Button>
                            <Button type="button" variant="secondary" className="ms-2" onClick={() => navigate("/admin/patients")}>Cancel</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default EditPatient;
