import { useState, useEffect } from "react";
import { Table, Alert, Container, Badge } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";

const statusVariant = (status) => {
    switch (status) {
        case "SCHEDULED": return "info";
        case "ONGOING": return "warning";
        case "COMPLETED": return "success";
        case "CANCELLED": return "danger";
        default: return "secondary";
    }
};

const ManageAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        AppointmentService.getAll()
            .then((response) => {
                setAppointments(Array.isArray(response.data) ? response.data : []);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load appointments.");
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="text-center mt-4">Loading appointments...</p>;

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <h2 className="page-title mb-3">All Appointments</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                {appointments.length === 0 ? (
                    <p>No appointments.</p>
                ) : (
                    <Table striped bordered hover responsive className="custom-table">
                        <thead>
                            <tr>
                                <th>ID</th><th>Patient</th><th>Doctor</th>
                                <th>Date & Time</th><th>Symptoms</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((a) => (
                                <tr key={a.appointmentId}>
                                    <td>{a.appointmentId}</td>
                                    <td>{a.patient ? a.patient.fullName : "-"}</td>
                                    <td>{a.doctor ? a.doctor.name : "-"}</td>
                                    <td>{a.appointmentDateTime ? a.appointmentDateTime.replace("T", " ") : "-"}</td>
                                    <td>{a.symptoms}</td>
                                    <td><Badge bg={statusVariant(a.status)}>{a.status}</Badge></td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </Container>
        </div>
    );
};

export default ManageAppointments;
