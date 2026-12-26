import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Spinner } from "react-bootstrap";

/**
 * The backend's OAuth2LoginSuccessHandler redirects here after Google login succeeds,
 * with our own JWT (not Google's token) attached as a query param - e.g.:
 *   /oauth2/redirect?token=eyJhbGciOi...&role=ROLE_PATIENT
 *
 * From this point on, a Google-authenticated user is indistinguishable from a normal
 * username/password user: same token shape, same localStorage keys, same dashboards.
 */
const OAuth2Redirect = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const role = params.get("role");

        if (!token || !role) {
            navigate("/");
            return;
        }

        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        if (role === "ROLE_ADMIN") {
            navigate("/admin/dashboard");
        } else if (role === "ROLE_DOCTOR") {
            navigate("/doctor/dashboard");
        } else {
            navigate("/patient/dashboard");
        }
    }, [navigate]);

    return (
        <Container className="text-center mt-5">
            <Spinner animation="border" />
            <p className="mt-3">Signing you in...</p>
        </Container>
    );
};

export default OAuth2Redirect;
