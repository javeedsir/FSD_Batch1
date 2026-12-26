import { useState, useEffect } from "react";
import { Container, Alert, Badge, Button, Card, Row, Col } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";

const statusColor = { SCHEDULED:"#0d9488", ONGOING:"#d97706", COMPLETED:"#16a34a", CANCELLED:"#dc2626" };
const statusBg    = { SCHEDULED:"#e0f2f1", ONGOING:"#fef3c7", COMPLETED:"#dcfce7", CANCELLED:"#fee2e2" };

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading]           = useState(true);
    const [error, setError]               = useState("");
    const [message, setMessage]           = useState("");
    const patientId = localStorage.getItem("patientId");

    const load = () => {
        if (!patientId) { setError("Please complete your profile first."); setLoading(false); return; }
        AppointmentService.getByPatient(patientId)
            .then((res) => { setAppointments(Array.isArray(res.data) ? res.data : []); setLoading(false); })
            .catch(() => { setError("Could not load appointments."); setLoading(false); });
    };

    useEffect(() => { load(); }, [patientId]);

    const cancel = (id) => {
        if (window.confirm("Cancel this appointment?")) {
            AppointmentService.updateStatus(id, "CANCELLED", "PATIENT")
                .then(() => { setMessage("Appointment cancelled."); setTimeout(() => setMessage(""), 3000); load(); })
                .catch(() => setError("Could not cancel."));
        }
    };

    if (loading) return <div><Navbar /><Container className="text-center mt-5"><div className="spinner-border text-success" /></Container></div>;

    const upcoming  = appointments.filter(a => a.status === "SCHEDULED" || a.status === "ONGOING");
    const completed = appointments.filter(a => a.status === "COMPLETED");
    const cancelled = appointments.filter(a => a.status === "CANCELLED");

    const Section = ({ title, items, showCancel, emptyMsg }) => (
        <div className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-3">
                <h5 className="mb-0" style={{ color: "var(--primary)" }}>{title}</h5>
                <span style={{ fontSize: 12, padding: "2px 10px", borderRadius: 20, background: "var(--primary-light)", color: "var(--primary)" }}>{items.length}</span>
            </div>
            {items.length === 0 ? (
                <p className="text-muted fst-italic small">{emptyMsg}</p>
            ) : items.map(a => (
                <Card key={a.appointmentId} className="mb-3 border-0 shadow-sm"
                    style={{ borderLeft: `4px solid ${statusColor[a.status] || "#94a3b8"}`, borderRadius: "0 10px 10px 0" }}>
                    <Card.Body className="py-3 px-4">
                        <Row className="align-items-center">
                            <Col md={3}>
                                <div style={{ fontWeight: 600, color: "var(--text-main)" }}>
                                    {a.doctor ? a.doctor.name : "-"}
                                </div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                                    {a.doctor ? a.doctor.specialty : ""}
                                </div>
                                <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: statusBg[a.status], color: statusColor[a.status], fontWeight: 500, display: "inline-block", marginTop: 4 }}>
                                    {a.status}
                                </span>
                                {a.status === "CANCELLED" && a.cancelledBy && (
                                    <div style={{ fontSize: 10, marginTop: 3,
                                        color: a.cancelledBy === "DOCTOR" ? "#dc2626" : "#64748b",
                                        fontStyle: "italic" }}>
                                        {a.cancelledBy === "DOCTOR" ? "Rejected by doctor" : "Cancelled by you"}
                                    </div>
                                )}
                            </Col>
                            <Col md={3}>
                                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>🗓 Date & Time</div>
                                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.appointmentDateTime ? a.appointmentDateTime.replace("T", " ") : "-"}</div>
                            </Col>
                            <Col md={4}>
                                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Symptoms</div>
                                <div style={{ fontSize: 13 }}>{a.symptoms || "-"}</div>
                                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{a.visitNature}</div>
                            </Col>
                            <Col md={2} className="text-end">
                                {showCancel && a.status === "SCHEDULED" && (
                                    <Button size="sm" variant="outline-danger" onClick={() => cancel(a.appointmentId)}>Cancel</Button>
                                )}
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <h2 className="page-title mb-4">My Appointments</h2>
                {error   && <Alert variant="warning" dismissible onClose={() => setError("")}>{error}</Alert>}
                {message && <Alert variant="success" dismissible onClose={() => setMessage("")}>{message}</Alert>}
                <Section title="Upcoming" items={upcoming} showCancel={true} emptyMsg="No upcoming appointments. Find a doctor to book one." />
                <Section title="Completed" items={completed} showCancel={false} emptyMsg="No completed appointments yet." />
                {cancelled.length > 0 && <Section title="Cancelled" items={cancelled} showCancel={false} emptyMsg="" />}
            </Container>
        </div>
    );
};

export default MyAppointments;
