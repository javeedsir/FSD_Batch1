import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

const Unauthorized = () => {
    return (
        <Container className="text-center mt-5">
            <h2 className="text-danger">Access Denied</h2>
            <p>You do not have permission to view this page.</p>
            <Link to="/"><Button variant="primary">Back to Login</Button></Link>
        </Container>
    );
};

export default Unauthorized;
