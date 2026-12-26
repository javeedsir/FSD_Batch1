import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Table, Button, Alert, Container } from "react-bootstrap";
import Navbar from "../Navbar";
import DoctorService from "../../services/DoctorService";

const ManageDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadDoctors = () => {
        DoctorService.getAll()
            .then((response) => {
                setDoctors(Array.isArray(response.data) ? response.data : []);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load doctors.");
                setLoading(false);
            });
    };

    useEffect(() => {
        loadDoctors();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this doctor?")) {
            DoctorService.remove(id)
                .then(() => {
                    setSuccess("Doctor deleted successfully");
                    setTimeout(() => setSuccess(""), 3000);
                    loadDoctors();
                })
                .catch(() => setError("Could not delete the doctor."));
        }
    };

    if (loading) {
        return <p className="text-center mt-4">Loading doctors...</p>;
    }

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="page-title">Manage Doctors</h2>
                    <Link to="/admin/doctors/add">
                        <Button variant="primary">+ Add New Doctor</Button>
                    </Link>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {doctors.length === 0 ? (
                    <p>No doctors found. Add one to get started.</p>
                ) : (
                    <Table striped bordered hover responsive className="custom-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Specialty</th>
                                <th>Experience</th>
                                <th>Qualification</th>
                                <th>Designation</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map((doctor) => (
                                <tr key={doctor.doctorId}>
                                    <td>{doctor.doctorId}</td>
                                    <td>{doctor.name}</td>
                                    <td>{doctor.specialty}</td>
                                    <td>{doctor.experience} yrs</td>
                                    <td>{doctor.qualification}</td>
                                    <td>{doctor.designation}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link to={`/admin/doctors/edit/${doctor.doctorId}`}>
                                                <Button variant="success" size="sm">Edit</Button>
                                            </Link>
                                            <Button variant="danger" size="sm" onClick={() => handleDelete(doctor.doctorId)}>Delete</Button>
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

export default ManageDoctors;
