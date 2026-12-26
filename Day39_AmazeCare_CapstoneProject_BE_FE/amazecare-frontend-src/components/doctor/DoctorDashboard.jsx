import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";

const DoctorDashboard = () => {
    const [stats, setStats] = useState({ upcoming: 0, completed: 0, cancelled: 0 });
    const doctorId = localStorage.getItem("doctorId");
    const username = localStorage.getItem("username");

    useEffect(() => {
        if (doctorId) {
            AppointmentService.getByDoctor(doctorId)
                .then((res) => {
                    const appts = Array.isArray(res.data) ? res.data : [];
                    setStats({
                        upcoming: appts.filter(a => a.status === "SCHEDULED" || a.status === "ONGOING").length,
                        completed: appts.filter(a => a.status === "COMPLETED").length,
                        cancelled: appts.filter(a => a.status === "CANCELLED").length,
                    });
                })
                .catch(() => {});
        }
    }, [doctorId]);

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                {/* Welcome header */}
                <div className="mb-4 p-4 rounded-3" style={{
                    background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                    color: "white"
                }}>
                    <h2 className="mb-1">Welcome, {username.startsWith("Dr.") ? username : "Dr. " + username}</h2>
                    <p className="mb-0" style={{ opacity: 0.85 }}>
                        Here's your appointment overview for today
                    </p>
                </div>

                {/* Stats cards */}
                <Row className="g-3 mb-4">
                    <Col md={4}>
                        <Card className="text-center border-0 shadow-sm h-100">
                            <Card.Body className="py-4">
                                <div style={{ fontSize: "2.5rem", fontWeight: "700", color: "#0d9488" }}>
                                    {stats.upcoming}
                                </div>
                                <div className="text-muted mt-1">Upcoming Appointments</div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="text-center border-0 shadow-sm h-100">
                            <Card.Body className="py-4">
                                <div style={{ fontSize: "2.5rem", fontWeight: "700", color: "#16a34a" }}>
                                    {stats.completed}
                                </div>
                                <div className="text-muted mt-1">Completed</div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="text-center border-0 shadow-sm h-100">
                            <Card.Body className="py-4">
                                <div style={{ fontSize: "2.5rem", fontWeight: "700", color: "#dc2626" }}>
                                    {stats.cancelled}
                                </div>
                                <div className="text-muted mt-1">Cancelled</div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Action cards */}
                <Row className="g-4">
                    <Col md={6}>
                        <Link to="/doctor/appointments" style={{ textDecoration: "none" }}>
                            <Card className="dashboard-card h-100 border-0 shadow-sm">
                                <Card.Body className="p-4 d-flex align-items-center gap-3">
                                    <div style={{
                                        width: "56px", height: "56px", borderRadius: "14px",
                                        background: "#e0f2f1", display: "flex",
                                        alignItems: "center", justifyContent: "center",
                                        fontSize: "1.6rem", flexShrink: 0
                                    }}>📋</div>
                                    <div>
                                        <h5 className="mb-1">My Appointments</h5>
                                        <p className="text-muted mb-0 small">
                                            View upcoming, completed and cancelled appointments
                                        </p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Link>
                    </Col>
                    <Col md={6}>
                        <Link to="/doctor/change-password" style={{ textDecoration: "none" }}>
                            <Card className="dashboard-card h-100 border-0 shadow-sm">
                                <Card.Body className="p-4 d-flex align-items-center gap-3">
                                    <div style={{
                                        width: "56px", height: "56px", borderRadius: "14px",
                                        background: "#fef3c7", display: "flex",
                                        alignItems: "center", justifyContent: "center",
                                        fontSize: "1.6rem", flexShrink: 0
                                    }}>🔒</div>
                                    <div>
                                        <h5 className="mb-1">Change Password</h5>
                                        <p className="text-muted mb-0 small">
                                            Update your account password securely
                                        </p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Link>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default DoctorDashboard;
