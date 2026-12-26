import { useState, useEffect } from "react";
import { Table, Alert, Container, Accordion } from "react-bootstrap";
import Navbar from "../Navbar";
import AppointmentService from "../../services/AppointmentService";
import MedicalRecordService from "../../services/MedicalRecordService";

const MedicalHistory = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const patientId = localStorage.getItem("patientId");

    useEffect(() => {
        if (!patientId) {
            setError("Please complete your profile first.");
            setLoading(false);
            return;
        }
        AppointmentService.getByPatient(patientId)
            .then(async (response) => {
                const completed = response.data.filter((a) => a.status === "COMPLETED");
                // for each completed appointment, fetch its medical record
                const withRecords = await Promise.all(
                    completed.map(async (a) => {
                        try {
                            const rec = await MedicalRecordService.getByAppointment(a.appointmentId);
                            return { appointment: a, record: rec.data };
                        } catch {
                            return { appointment: a, record: null };
                        }
                    })
                );
                setRecords(withRecords);
                setLoading(false);
            })
            .catch(() => { setError("Could not load history."); setLoading(false); });
    }, [patientId]);

    if (loading) return <p className="text-center mt-4">Loading history...</p>;

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <h2 className="page-title mb-3">Medical History</h2>
                {error && <Alert variant="warning">{error}</Alert>}
                {records.length === 0 && !error ? (
                    <p>No completed consultations yet.</p>
                ) : (
                    <Accordion>
                        {records.map((item, idx) => (
                            <Accordion.Item eventKey={String(idx)} key={item.appointment.appointmentId}>
                                <Accordion.Header>
                                    {item.appointment.appointmentDateTime
                                        ? item.appointment.appointmentDateTime.replace("T", " ")
                                        : "-"}
                                    {" — Dr. "}{item.appointment.doctor ? item.appointment.doctor.name : ""}
                                </Accordion.Header>
                                <Accordion.Body>
                                    {item.record ? (
                                        <Table borderless size="sm">
                                            <tbody>
                                                <tr><td><strong>Symptoms</strong></td><td>{item.record.currentSymptoms}</td></tr>
                                                <tr><td><strong>Examination</strong></td><td>{item.record.physicalExamination}</td></tr>
                                                <tr><td><strong>Treatment Plan</strong></td><td>{item.record.treatmentPlan}</td></tr>
                                                <tr><td><strong>Recommended Tests</strong></td><td>{item.record.recommendedTests || "-"}</td></tr>
                                                <tr><td><strong>Prescription</strong></td><td>{item.record.prescription}</td></tr>
                                            </tbody>
                                        </Table>
                                    ) : (
                                        <p className="text-muted">Consultation details not available.</p>
                                    )}
                                </Accordion.Body>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                )}
            </Container>
        </div>
    );
};

export default MedicalHistory;
