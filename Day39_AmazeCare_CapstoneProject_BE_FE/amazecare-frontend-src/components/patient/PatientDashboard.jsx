import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Alert } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";

const PatientDashboard = () => {
    const [stats, setStats]   = useState({ upcoming: 0, completed: 0, cancelled: 0 });
    const hasProfile          = localStorage.getItem("patientId");
    const username            = localStorage.getItem("username");
    const patientId           = localStorage.getItem("patientId");

    useEffect(() => {
        if (patientId) {
            AppointmentService.getByPatient(patientId)
                .then((res) => {
                    const a = Array.isArray(res.data) ? res.data : [];
                    setStats({
                        upcoming:  a.filter(x => x.status === "SCHEDULED" || x.status === "ONGOING").length,
                        completed: a.filter(x => x.status === "COMPLETED").length,
                        cancelled: a.filter(x => x.status === "CANCELLED").length,
                    });
                })
                .catch(() => {});
        }
    }, [patientId]);

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                {/* Welcome banner */}
                <div className="mb-4 p-4 rounded-3" style={{ background: "linear-gradient(135deg,#0d9488,#0c4a6e)", color: "white" }}>
                    <h2 className="mb-1">Welcome, {username}</h2>
                    <p className="mb-0" style={{ opacity: .85 }}>Manage your appointments and health records</p>
                </div>

                {/* Complete profile prompt */}
                {!hasProfile && (
                    <Alert variant="warning" className="d-flex align-items-center gap-3 mb-4">
                        <span style={{ fontSize: 24 }}>⚠️</span>
                        <div>
                            <strong>Complete your profile</strong> to start booking appointments.
                            <Link to="/patient/profile" className="btn btn-warning btn-sm ms-3">Complete Profile</Link>
                        </div>
                    </Alert>
                )}

                {/* Stats */}
                {hasProfile && (
                    <Row className="g-3 mb-4">
                        {[
                            { label: "Upcoming", value: stats.upcoming, color: "#0d9488" },
                            { label: "Completed", value: stats.completed, color: "#16a34a" },
                            { label: "Cancelled", value: stats.cancelled, color: "#dc2626" },
                        ].map(s => (
                            <Col md={4} key={s.label}>
                                <div className="stat-card">
                                    <div style={{ fontSize: "2.2rem", fontWeight: 600, color: s.color }}>{s.value}</div>
                                    <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{s.label} appointments</div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                )}

                {/* Action cards */}
                <Row className="g-4">
                    {[
                        { to: "/patient/doctors", icon: "🔍", title: "Find Doctors", desc: "Browse doctors by specialty and book appointments", color: "#e0f2f1" },
                        { to: "/patient/appointments", icon: "📅", title: "My Appointments", desc: "View and manage your upcoming appointments", color: "#dbeafe" },
                        { to: "/patient/history", icon: "📋", title: "Medical History", desc: "View completed consultations and prescriptions", color: "#dcfce7" },
                        { to: "/change-password", icon: "🔒", title: "Change Password", desc: "Update your account password securely", color: "#fef3c7" },
                    ].map(card => (
                        <Col md={6} key={card.to}>
                            <Link to={card.to} style={{ textDecoration: "none" }}>
                                <Card className="dashboard-card h-100">
                                    <Card.Body className="p-4 d-flex align-items-center gap-3">
                                        <div style={{ width: 52, height: 52, borderRadius: 12, background: card.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                                            {card.icon}
                                        </div>
                                        <div>
                                            <h5 className="mb-1" style={{ color: "var(--text-main)" }}>{card.title}</h5>
                                            <p className="text-muted mb-0 small">{card.desc}</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default PatientDashboard;
