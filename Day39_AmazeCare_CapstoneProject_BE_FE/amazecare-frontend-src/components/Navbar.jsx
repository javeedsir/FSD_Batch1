import { Link, useNavigate, useLocation } from "react-router-dom";
import { Navbar as BsNavbar, Nav, Container, Button } from "react-bootstrap";

const Navbar = () => {
    const navigate  = useNavigate();
    const location  = useLocation();
    const role      = localStorage.getItem("role");
    const username  = localStorage.getItem("username");

    const handleLogout = () => { localStorage.clear(); navigate("/"); };

    const isActive = (path) => location.pathname === path;
    const linkStyle = (path) => ({
        color: isActive(path) ? "white" : "rgba(255,255,255,0.8)",
        fontWeight: isActive(path) ? 600 : 400,
        textDecoration: "none",
        fontSize: 14,
        padding: "4px 0",
        borderBottom: isActive(path) ? "2px solid white" : "2px solid transparent",
        transition: "all 0.15s"
    });

    return (
        <BsNavbar expand="lg" style={{ background: "#0d9488", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
            <Container>
                <BsNavbar.Brand as={Link} to="#" style={{ color: "white", fontWeight: 700, fontSize: 18, display: "flex", alignItems: "center", gap: 8 }}>
                    🏥 AmazeCare
                </BsNavbar.Brand>
                <BsNavbar.Toggle style={{ borderColor: "rgba(255,255,255,0.4)" }} />
                <BsNavbar.Collapse>
                    <Nav className="me-auto ms-3 d-flex gap-4">
                        {role === "ROLE_ADMIN" && (<>
                            <Link to="/admin/dashboard"    style={linkStyle("/admin/dashboard")}>Dashboard</Link>
                            <Link to="/admin/doctors"      style={linkStyle("/admin/doctors")}>Doctors</Link>
                            <Link to="/admin/patients"     style={linkStyle("/admin/patients")}>Patients</Link>
                            <Link to="/admin/appointments" style={linkStyle("/admin/appointments")}>Appointments</Link>
                        </>)}
                        {role === "ROLE_DOCTOR" && (<>
                            <Link to="/doctor/dashboard"    style={linkStyle("/doctor/dashboard")}>Dashboard</Link>
                            <Link to="/doctor/appointments" style={linkStyle("/doctor/appointments")}>Appointments</Link>
                        </>)}
                        {role === "ROLE_PATIENT" && (<>
                            <Link to="/patient/dashboard"    style={linkStyle("/patient/dashboard")}>Dashboard</Link>
                            <Link to="/patient/doctors"      style={linkStyle("/patient/doctors")}>Find Doctors</Link>
                            <Link to="/patient/appointments" style={linkStyle("/patient/appointments")}>My Appointments</Link>
                            <Link to="/patient/history"      style={linkStyle("/patient/history")}>Medical History</Link>
                        </>)}
                    </Nav>
                    <div className="d-flex align-items-center gap-3">
                        <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 13 }}>👤 {username}</span>
                        <Button size="sm" variant="outline-light" onClick={handleLogout} style={{ fontSize: 13 }}>Logout</Button>
                    </div>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
};

export default Navbar;
