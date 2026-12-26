import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Form, Button, Alert, Container, Card } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";

const BookAppointment = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const doctor = location.state?.doctor;

    const patientId = localStorage.getItem("patientId");

    const [form, setForm] = useState({
        appointmentDateTime: "",
        symptoms: "",
        visitNature: ""
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.appointmentDateTime) {
            newErrors.appointmentDateTime = "Date and time are required";
        } else if (new Date(form.appointmentDateTime) <= new Date()) {
            newErrors.appointmentDateTime = "Appointment must be in the future";
        }
        if (!form.symptoms.trim()) newErrors.symptoms = "Symptoms are required";
        if (!form.visitNature.trim()) newErrors.visitNature = "Visit nature is required";
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!patientId) {
            setErrors({ form: "Please complete your profile before booking." });
            return;
        }
        if (!doctor) {
            setErrors({ form: "No doctor selected. Go back and choose a doctor." });
            return;
        }
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        const appointment = {
            appointmentDateTime: form.appointmentDateTime,
            symptoms: form.symptoms,
            visitNature: form.visitNature,
            status: "SCHEDULED",
            patientId: Number(patientId),
            doctorId: doctor.doctorId
        };
        AppointmentService.create(appointment)
            .then(() => {
                setSuccess("Appointment booked successfully!");
                setTimeout(() => navigate("/patient/appointments"), 1500);
            })
            .catch(() => setErrors({ form: "Could not book appointment. Please try again." }));
    };

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <Card className="form-card mx-auto">
                    <Card.Body>
                        <h3 className="mb-3">Book Appointment</h3>
                        {doctor && (
                            <p className="text-muted">
                                With <strong>{doctor.name}</strong> ({doctor.specialty})
                            </p>
                        )}
                        {errors.form && <Alert variant="danger">{errors.form}</Alert>}
                        {success && <Alert variant="success">{success}</Alert>}
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Preferred Date & Time</Form.Label>
                                <Form.Control type="datetime-local" name="appointmentDateTime"
                                    value={form.appointmentDateTime} onChange={handleChange} />
                                {errors.appointmentDateTime && <small className="text-danger">{errors.appointmentDateTime}</small>}
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Symptoms</Form.Label>
                                <Form.Control as="textarea" rows={3} name="symptoms"
                                    value={form.symptoms} onChange={handleChange} />
                                {errors.symptoms && <small className="text-danger">{errors.symptoms}</small>}
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Nature of Visit</Form.Label>
                                <Form.Control type="text" name="visitNature" placeholder="e.g. First visit, Follow-up"
                                    value={form.visitNature} onChange={handleChange} />
                                {errors.visitNature && <small className="text-danger">{errors.visitNature}</small>}
                            </Form.Group>
                            <Button type="submit" variant="primary">Book Appointment</Button>
                            <Button type="button" variant="secondary" className="ms-2" onClick={() => navigate("/patient/doctors")}>Cancel</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default BookAppointment;
