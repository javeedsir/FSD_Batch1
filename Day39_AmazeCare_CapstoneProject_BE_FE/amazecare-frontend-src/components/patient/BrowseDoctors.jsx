import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Row, Col, Card, Button, Alert, Badge } from "react-bootstrap";
import Navbar from "../Navbar";
import DoctorService from "../../services/DoctorService";

const BrowseDoctors = () => {
    const [allDoctors, setAllDoctors] = useState([]);
    const [doctors, setDoctors]       = useState([]);
    const [specialty, setSpecialty]   = useState("");
    const [search, setSearch]         = useState("");
    const [loading, setLoading]       = useState(true);
    const [error, setError]           = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        DoctorService.getAll()
            .then((res) => {
                const d = Array.isArray(res.data) ? res.data : [];
                setAllDoctors(d); setDoctors(d); setLoading(false);
            })
            .catch(() => { setError("Could not load doctors."); setLoading(false); });
    }, []);

    const specialties = [...new Set(allDoctors.map(d => d.specialty).filter(Boolean))];

    const filter = (sp, q) => {
        let d = allDoctors;
        if (sp) d = d.filter(x => x.specialty === sp);
        if (q)  d = d.filter(x => x.name.toLowerCase().includes(q.toLowerCase()));
        setDoctors(d);
    };

    const handleSpecialty = (v) => { setSpecialty(v); filter(v, search); };
    const handleSearch    = (v) => { setSearch(v); filter(specialty, v); };

    const book = (doctor) => navigate("/patient/book", { state: { doctor } });

    if (loading) return <div><Navbar /><Container className="text-center mt-5"><div className="spinner-border text-success" /></Container></div>;

    return (
        <div>
            <Navbar />
            <Container className="mt-4">
                <h2 className="page-title mb-1">Find a Doctor</h2>
                <p className="text-muted mb-4 small">Browse our specialists and book your appointment</p>

                {/* Search + Filter */}
                <div className="p-3 mb-4 rounded-3" style={{ background: "white", border: "0.5px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                    <Row className="g-2 align-items-center">
                        <Col md={6}>
                            <Form.Control placeholder="🔍  Search by doctor name..." value={search}
                                onChange={(e) => handleSearch(e.target.value)} />
                        </Col>
                        <Col md={4}>
                            <Form.Select value={specialty} onChange={(e) => handleSpecialty(e.target.value)}>
                                <option value="">All specialties</option>
                                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                            </Form.Select>
                        </Col>
                        <Col md={2}>
                            <Button variant="outline-secondary" className="w-100" onClick={() => { setSpecialty(""); setSearch(""); setDoctors(allDoctors); }}>
                                Clear
                            </Button>
                        </Col>
                    </Row>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}
                <p className="text-muted small mb-3">{doctors.length} doctor{doctors.length !== 1 ? "s" : ""} found</p>

                {doctors.length === 0 ? (
                    <div className="text-center py-5 text-muted">
                        <div style={{ fontSize: 48 }}>🔍</div>
                        <p className="mt-2">No doctors match your search.</p>
                    </div>
                ) : (
                    <Row className="g-3">
                        {doctors.map((doctor) => (
                            <Col md={6} key={doctor.doctorId}>
                                <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: 12 }}>
                                    <Card.Body className="p-4">
                                        <div className="d-flex align-items-start gap-3">
                                            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#e0f2f1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>👨‍⚕️</div>
                                            <div className="flex-grow-1">
                                                <h6 className="mb-1" style={{ color: "var(--text-main)", fontWeight: 600 }}>{doctor.name}</h6>
                                                <Badge bg="success" className="mb-2" style={{ fontSize: 11 }}>{doctor.specialty}</Badge>
                                                <div className="d-flex flex-wrap gap-2" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                                    <span>🎓 {doctor.qualification}</span>
                                                    <span>💼 {doctor.experience} yrs exp</span>
                                                    <span>🏥 {doctor.designation}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button className="w-100 mt-3 btn-primary" size="sm"
                                            onClick={() => book(doctor)}>
                                            Book Appointment
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </div>
    );
};

export default BrowseDoctors;
