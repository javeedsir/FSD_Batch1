import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Table, Button, Alert, Container } from "react-bootstrap";
import Navbar from "../Navbar";
import PatientService from "../../services/PatientService";

const ManagePatients = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadPatients = () => {
        PatientService.getAll()
            .then((response) => {
                setPatients(Array.isArray(response.data) ? response.data : []);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load patients.");
                setLoading(false);
            });
    };

    useEffect(() => {
        loadPatients();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this patient?")) {
            PatientService.remove(id)
                .then(() => {
                    setSuccess("Patient deleted successfully");
                    setTimeout(() => setSuccess(""), 3000);
                    loadPatients();
                })
                .catch(() => setError("Could not delete the patient."));
        }
    };

    if (loading) {
        return <p className="text-center mt-4">Loading patients...</p>;
    }

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="page-title">Manage Patients</h2>
                    <Link to="/admin/patients/add">
                        <Button variant="primary">+ Add New Patient</Button>
                    </Link>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {patients.length === 0 ? (
                    <p>No patients found.</p>
                ) : (
                    <Table striped bordered hover responsive className="custom-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Date of Birth</th>
                                <th>Gender</th>
                                <th>Contact</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((patient) => (
                                <tr key={patient.patientId}>
                                    <td>{patient.patientId}</td>
                                    <td>{patient.fullName}</td>
                                    <td>{patient.dateOfBirth}</td>
                                    <td>{patient.gender}</td>
                                    <td>{patient.contactNumber}</td>
                                    <td>{patient.email}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link to={`/admin/patients/edit/${patient.patientId}`}>
                                                <Button variant="success" size="sm">Edit</Button>
                                            </Link>
                                            <Button variant="danger" size="sm" onClick={() => handleDelete(patient.patientId)}>Delete</Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </Container>
        </div>
    );
};

export default ManagePatients;
