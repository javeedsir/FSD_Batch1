import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Alert, Container, Card, Row, Col, Badge } from "react-bootstrap";
import Navbar from "../Navbar";
import MedicalRecordService from "../../services/MedicalRecordService";
import AppointmentService from "../../services/AppointmentService";

const Consultation = () => {
    const { appointmentId } = useParams();
    const navigate = useNavigate();
    const [appointment, setAppointment] = useState(null);
    const [record, setRecord] = useState({
        currentSymptoms: "",
        physicalExamination: "",
        treatmentPlan: "",
        recommendedTests: "",
        prescription: ""
    });
    const [errors, setErrors]   = useState({});
    const [success, setSuccess] = useState("");
    const [saving, setSaving]   = useState(false);

    useEffect(() => {
        AppointmentService.get(appointmentId)
            .then((res) => {
                setAppointment(res.data);
                setRecord(r => ({ ...r, currentSymptoms: res.data.symptoms || "" }));
            })
            .catch(() => setErrors({ form: "Could not load appointment." }));
    }, [appointmentId]);

    const handleChange = (e) => setRecord({ ...record, [e.target.name]: e.target.value });

    const validate = () => {
        const e = {};
        if (!record.currentSymptoms.trim())    e.currentSymptoms    = "Required";
        if (!record.physicalExamination.trim()) e.physicalExamination = "Required";
        if (!record.treatmentPlan.trim())      e.treatmentPlan      = "Required";
        if (!record.prescription.trim())       e.prescription       = "Required";
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setSaving(true);
        MedicalRecordService.create({ ...record, appointmentId: Number(appointmentId) })
            .then(() => AppointmentService.updateStatus(appointmentId, "COMPLETED"))
            .then(() => {
                setSuccess("Consultation saved successfully!");
                setTimeout(() => navigate("/doctor/appointments"), 1500);
            })
            .catch(() => { setErrors({ form: "Could not save consultation." }); setSaving(false); });
    };

    return (
        <div>
            <Navbar />
            <Container className="mt-4" style={{ maxWidth: "760px" }}>
                {/* Patient info header */}
                {appointment && (
                    <Card className="border-0 shadow-sm mb-4">
                        <Card.Body className="py-3 px-4"
                            style={{ background: "linear-gradient(135deg, #e0f2f1, #f0fdf4)" }}>
                            <Row className="align-items-center">
                                <Col>
                                    <h5 className="mb-1" style={{ color: "#0d9488" }}>
                                        Patient Consultation
                                    </h5>
                                    <div className="text-muted small">
                                        Appointment #{appointmentId} &nbsp;·&nbsp;
                                        {appointment.visitNature} &nbsp;·&nbsp;
                                        {appointment.appointmentDateTime
                                            ? appointment.appointmentDateTime.replace("T", " ")
                                            : ""}
                                    </div>
                                </Col>
                                <Col xs="auto">
                                    <Badge bg="success">{appointment.status}</Badge>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                )}

                <Card className="border-0 shadow-sm">
                    <Card.Header className="border-0 py-3 px-4"
                        style={{ background: "#0d9488", color: "white" }}>
                        <h5 className="mb-0">📝 Consultation Details</h5>
                    </Card.Header>
                    <Card.Body className="p-4">
                        {errors.form && <Alert variant="danger">{errors.form}</Alert>}
                        {success     && <Alert variant="success">{success}</Alert>}

                        <Form onSubmit={handleSubmit}>
                            {[
                                {
                                    label: "1. Current Symptoms & Concerns",
                                    name: "currentSymptoms",
                                    placeholder: "Describe the patient's current symptoms...",
                                    rows: 2
                                },
                                {
                                    label: "2. Physical Examination",
                                    name: "physicalExamination",
                                    placeholder: "Vital signs, appearance, visible symptoms...",
                                    rows: 2
                                },
                                {
                                    label: "3. Treatment Plan",
                                    name: "treatmentPlan",
                                    placeholder: "Recommended course of treatment...",
                                    rows: 2
                                },
                                {
                                    label: "4. Recommended Tests",
                                    name: "recommendedTests",
                                    placeholder: "e.g. Blood CBC, X-Ray Chest, ECG...",
                                    rows: 2,
                                    required: false
                                },
                            ].map(({ label, name, placeholder, rows, required = true }) => (
                                <Form.Group className="mb-3" key={name}>
                                    <Form.Label className="fw-semibold">{label}</Form.Label>
                                    <Form.Control as="textarea" rows={rows} name={name}
                                        value={record[name]} onChange={handleChange}
                                        placeholder={placeholder}
                                        style={errors[name] ? { borderColor: "#dc2626" } : {}} />
                                    {errors[name] && (
                                        <small className="text-danger">{errors[name]}</small>
                                    )}
                                </Form.Group>
                            ))}

                            <Form.Group className="mb-4">
                                <Form.Label className="fw-semibold">5. Prescription</Form.Label>
                                <Form.Control as="textarea" rows={3} name="prescription"
                                    value={record.prescription} onChange={handleChange}
                                    placeholder="e.g. Paracetamol 500mg 1-0-1 AF&#10;Amoxicillin 250mg 1-1-1 BF"
                                    style={errors.prescription ? { borderColor: "#dc2626" } : {}}/>
                                {errors.prescription && (
                                    <small className="text-danger">{errors.prescription}</small>
                                )}
                                <Form.Text className="text-muted">
                                    Format: medicine dosage <strong>0-0-1 AF</strong> (after food)
                                    or <strong>BF</strong> (before food)
                                </Form.Text>
                            </Form.Group>

                            <div className="d-flex gap-2">
                                <Button type="submit" disabled={saving}
                                    style={{ background: "#0d9488", border: "none" }}>
                                    {saving ? "Saving..." : "✓ Save & Complete Appointment"}
                                </Button>
                                <Button variant="outline-secondary" type="button"
                                    onClick={() => navigate("/doctor/appointments")}>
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

export default Consultation;
