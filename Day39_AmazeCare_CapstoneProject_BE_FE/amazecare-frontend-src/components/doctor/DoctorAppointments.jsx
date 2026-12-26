import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Container, Badge, Button, Card, Row, Col, Modal, Table } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";
import MedicalRecordService from "../../services/MedicalRecordService";

const statusVariant = (status) => {
    switch (status) {
        case "SCHEDULED": return "success";
        case "ONGOING":   return "warning";
        case "COMPLETED": return "secondary";
        case "CANCELLED": return "danger";
        default:          return "secondary";
    }
};

const fmt = (dt) => dt ? dt.replace("T", " ") : "-";

const DoctorAppointments = () => {
    const [appointments, setAppointments]   = useState([]);
    const [loading, setLoading]             = useState(true);
    const [error, setError]                 = useState("");
    const [message, setMessage]             = useState("");
    const [prescription, setPrescription]   = useState(null);  // for the "View" modal
    const [showModal, setShowModal]         = useState(false);
    const doctorId  = localStorage.getItem("doctorId");
    const navigate  = useNavigate();

    const load = () => {
        if (!doctorId) {
            setError("Doctor profile not found. Make sure your login name matches your doctor profile.");
            setLoading(false);
            return;
        }
        AppointmentService.getByDoctor(doctorId)
            .then((res) => { setAppointments(Array.isArray(res.data) ? res.data : []); setLoading(false); })
            .catch(() => { setError("Could not load appointments."); setLoading(false); });
    };

    useEffect(() => { load(); }, [doctorId]);

    const reject = (id) => {
        if (window.confirm("Cancel / reject this appointment?")) {
            AppointmentService.updateStatus(id, "CANCELLED")
                .then(() => { setMessage("Appointment cancelled."); setTimeout(() => setMessage(""), 3000); load(); })
                .catch(() => setError("Could not cancel."));
        }
    };

    const viewPrescription = (appointmentId) => {
        MedicalRecordService.getByAppointment(appointmentId)
            .then((res) => { setPrescription(res.data); setShowModal(true); })
            .catch(() => alert("No prescription record found for this appointment."));
    };

    if (loading) return (
        <div><Navbar />
            <Container className="text-center mt-5">
                <div className="spinner-border text-success" role="status" />
                <p className="mt-3 text-muted">Loading appointments...</p>
            </Container>
        </div>
    );

    const upcoming  = appointments.filter(a => a.status === "SCHEDULED" || a.status === "ONGOING");
    const completed = appointments.filter(a => a.status === "COMPLETED");
    const cancelled = appointments.filter(a => a.status === "CANCELLED");

    const AppointmentCard = ({ a, showActions }) => (
        <Card className="mb-3 border-0 shadow-sm" style={{
            borderLeft: showActions ? "4px solid #0d9488" : "4px solid #6b7280"
        }}>
            <Card.Body className="py-3 px-4">
                <Row className="align-items-center">
                    <Col md={2}>
                        <div className="fw-semibold" style={{ color: "#0d9488" }}>
                            #{a.appointmentId}
                        </div>
                        <Badge bg={statusVariant(a.status)} className="mt-1">{a.status}</Badge>
                    </Col>
                    <Col md={3}>
                        <div className="fw-semibold">{a.patient ? a.patient.fullName : "-"}</div>
                        <div className="text-muted small">
                            📞 {a.patient ? a.patient.contactNumber : "-"}
                        </div>
                    </Col>
                    <Col md={3}>
                        <div className="text-muted small mb-1">🗓 {fmt(a.appointmentDateTime)}</div>
                        <div className="text-muted small">🏥 {a.visitNature || "-"}</div>
                    </Col>
                    <Col md={2}>
                        <div className="small"><strong>Symptoms:</strong></div>
                        <div className="text-muted small" style={{
                            maxWidth: "140px", overflow: "hidden",
                            textOverflow: "ellipsis", whiteSpace: "nowrap"
                        }} title={a.symptoms}>{a.symptoms || "-"}</div>
                    </Col>
                    <Col md={2} className="text-end">
                        {showActions ? (
                            <div className="d-flex gap-2 justify-content-end flex-wrap">
                                <Button size="sm" variant="primary"
                                    onClick={() => navigate(`/doctor/consultation/${a.appointmentId}`)}>
                                    Consult
                                </Button>
                                <Button size="sm" variant="outline-danger"
                                    onClick={() => reject(a.appointmentId)}>
                                    Reject
                                </Button>
                            </div>
                        ) : a.status === "COMPLETED" ? (
                            <Button size="sm" variant="outline-secondary"
                                onClick={() => viewPrescription(a.appointmentId)}>
                                View Rx
                            </Button>
                        ) : null}
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );

    const SectionHeader = ({ title, count, color }) => (
        <div className="d-flex align-items-center gap-2 mb-3 mt-4">
            <h5 className="mb-0" style={{ color }}>{title}</h5>
            <Badge bg="light" text="dark" className="border">{count}</Badge>
        </div>
    );

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <h2 className="page-title mb-4">My Appointments</h2>

                {error   && <Alert variant="warning" dismissible onClose={() => setError("")}>{error}</Alert>}
                {message && <Alert variant="success" dismissible onClose={() => setMessage("")}>{message}</Alert>}

                {/* Upcoming — green left border */}
                <SectionHeader title="Upcoming" count={upcoming.length} color="#0d9488" />
                {upcoming.length === 0
                    ? <p className="text-muted fst-italic">No upcoming appointments.</p>
                    : upcoming.map(a => <AppointmentCard key={a.appointmentId} a={a} showActions={true} />)
                }

                {/* Completed */}
                <SectionHeader title="Completed" count={completed.length} color="#16a34a" />
                {completed.length === 0
                    ? <p className="text-muted fst-italic">No completed appointments yet.</p>
                    : completed.map(a => <AppointmentCard key={a.appointmentId} a={a} showActions={false} />)
                }

                {/* Cancelled — only if any */}
                {cancelled.length > 0 && (
                    <>
                        <SectionHeader title="Cancelled" count={cancelled.length} color="#dc2626" />
                        {cancelled.map(a => <AppointmentCard key={a.appointmentId} a={a} showActions={false} />)}
                    </>
                )}
            </Container>

            {/* View Prescription Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton style={{ background: "#0d9488", color: "white" }}>
                    <Modal.Title>Consultation Record</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {prescription ? (
                        <Table borderless size="sm">
                            <tbody>
                                <tr>
                                    <td width="35%" className="fw-semibold text-muted">Current Symptoms</td>
                                    <td>{prescription.currentSymptoms || "-"}</td>
                                </tr>
                                <tr>
                                    <td className="fw-semibold text-muted">Physical Examination</td>
                                    <td>{prescription.physicalExamination || "-"}</td>
                                </tr>
                                <tr>
                                    <td className="fw-semibold text-muted">Treatment Plan</td>
                                    <td>{prescription.treatmentPlan || "-"}</td>
                                </tr>
                                <tr>
                                    <td className="fw-semibold text-muted">Recommended Tests</td>
                                    <td>{prescription.recommendedTests || "-"}</td>
                                </tr>
                                <tr>
                                    <td className="fw-semibold text-muted">Prescription</td>
                                    <td style={{ fontFamily: "monospace", color: "#0d9488" }}>
                                        {prescription.prescription || "-"}
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    ) : <p>No record found.</p>}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default DoctorAppointments;
