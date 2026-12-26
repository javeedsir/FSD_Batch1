import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import Navbar from "../Navbar";
import DoctorService from "../../services/DoctorService";
import PatientService from "../../services/PatientService";
import AppointmentService from "../../services/AppointmentService";

const AdminDashboard = () => {
    const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0, scheduled: 0 });
    const username = localStorage.getItem("username");

    useEffect(() => {
        Promise.all([
            DoctorService.getAll(),
            PatientService.getAll(),
            AppointmentService.getAll(),
        ]).then(([d, p, a]) => {
            const appts = Array.isArray(a.data) ? a.data : [];
            setStats({
                doctors:      Array.isArray(d.data) ? d.data.length : 0,
                patients:     Array.isArray(p.data) ? p.data.length : 0,
                appointments: appts.length,
                scheduled:    appts.filter(x => x.status === "SCHEDULED").length,
            });
        }).catch(() => {});
    }, []);

    const statCards = [
        { label: "Total Doctors",      value: stats.doctors,      color: "#0d9488", bg: "#e0f2f1",  icon: "👨‍⚕️" },
        { label: "Total Patients",     value: stats.patients,     color: "#2563eb", bg: "#dbeafe",  icon: "👤" },
        { label: "Total Appointments", value: stats.appointments, color: "#16a34a", bg: "#dcfce7",  icon: "📅" },
        { label: "Pending Today",      value: stats.scheduled,    color: "#d97706", bg: "#fef3c7",  icon: "⏳" },
    ];

    const actions = [
        { to: "/admin/doctors",      icon: "👨‍⚕️", title: "Manage Doctors",      desc: "Add, edit or remove doctors",          color: "#e0f2f1" },
        { to: "/admin/patients",     icon: "👤", title: "Manage Patients",      desc: "View and manage patient records",       color: "#dbeafe" },
        { to: "/admin/appointments", icon: "📅", title: "Appointments",         desc: "View and manage all appointments",      color: "#dcfce7" },
        { to: "/change-password",    icon: "🔒", title: "Change Password",      desc: "Update your account password securely", color: "#fef3c7" },
    ];

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                {/* Welcome */}
                <div className="mb-4 p-4 rounded-3" style={{ background: "linear-gradient(135deg,#0d9488,#0c4a6e)", color: "white" }}>
                    <h2 className="mb-1">Admin Dashboard</h2>
                    <p className="mb-0" style={{ opacity: .85 }}>Welcome back, {username}. Here's your overview.</p>
                </div>

                {/* Stats */}
                <Row className="g-3 mb-4">
                    {statCards.map(s => (
                        <Col md={3} sm={6} key={s.label}>
                            <div className="stat-card h-100">
                                <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
                                <div style={{ fontSize: "1.8rem", fontWeight: 700, color: s.color }}>{s.value}</div>
                                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
                            </div>
                        </Col>
                    ))}
                </Row>

                {/* Action cards */}
                <Row className="g-4">
                    {actions.map(a => (
                        <Col md={6} lg={3} key={a.to}>
                            <Link to={a.to} style={{ textDecoration: "none" }}>
                                <Card className="dashboard-card h-100">
                                    <Card.Body className="p-4 d-flex align-items-center gap-3">
                                        <div style={{ width: 52, height: 52, borderRadius: 12, background: a.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                                            {a.icon}
                                        </div>
                                        <div>
                                            <h5 className="mb-1" style={{ color: "var(--text-main)", fontSize: 15 }}>{a.title}</h5>
                                            <p className="text-muted mb-0 small">{a.desc}</p>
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

export default AdminDashboard;
