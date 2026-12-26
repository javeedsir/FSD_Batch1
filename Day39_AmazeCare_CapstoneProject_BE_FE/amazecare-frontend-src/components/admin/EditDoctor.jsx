import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Alert, Container, Card } from "react-bootstrap";
import Navbar from "../Navbar";
import DoctorService from "../../services/DoctorService";

const EditDoctor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState({
        doctorId: "",
        name: "",
        email: "",
        specialty: "",
        experience: "",
        qualification: "",
        designation: ""
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        DoctorService.get(id)
            .then((response) => setDoctor(response.data))
            .catch(() => setErrors({ form: "Could not load doctor." }));
    }, [id]);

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
        DoctorService.update(doctor)
            .then(() => navigate("/admin/doctors"))
            .catch(() => setErrors({ form: "Could not update doctor. Please try again." }));
    };

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <Card className="form-card mx-auto">
                    <Card.Body>
                        <h3 className="mb-4">Edit Doctor</h3>
                        {errors.form && <Alert variant="danger">{errors.form}</Alert>}
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Doctor Name</Form.Label>
                                <Form.Control type="text" name="name"
                                    value={doctor.name} onChange={handleChange} />
                                {errors.name && <small className="text-danger">{errors.name}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="email" name="email"
                                    value={doctor.email} onChange={handleChange} />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Specialty</Form.Label>
                                <Form.Control type="text" name="specialty"
                                    value={doctor.specialty} onChange={handleChange} />
                                {errors.specialty && <small className="text-danger">{errors.specialty}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Experience (years)</Form.Label>
                                <Form.Control type="number" name="experience"
                                    value={doctor.experience} onChange={handleChange} />
                                {errors.experience && <small className="text-danger">{errors.experience}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Qualification</Form.Label>
                                <Form.Control type="text" name="qualification"
                                    value={doctor.qualification} onChange={handleChange} />
                                {errors.qualification && <small className="text-danger">{errors.qualification}</small>}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Designation</Form.Label>
                                <Form.Control type="text" name="designation"
                                    value={doctor.designation} onChange={handleChange} />
                                {errors.designation && <small className="text-danger">{errors.designation}</small>}
                            </Form.Group>

                            <Button type="submit" variant="success">Update Doctor</Button>
                            <Button type="button" variant="secondary" className="ms-2" onClick={() => navigate("/admin/doctors")}>Cancel</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default EditDoctor;
