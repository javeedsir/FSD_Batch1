import { Link } from "react-router-dom";

function Unauthorized() {

    return (

        <div
            className="d-flex flex-column justify-content-center align-items-center"
            style={{ height: "100vh" }}
        >

            <h1>403</h1>

            <h3>Access Denied</h3>

            <p>You don't have permission to access this page.</p>

            <Link
                to="/dashboard"
                className="btn btn-primary"
            >
                Back to Dashboard
            </Link>

        </div>

    );

}

export default Unauthorized;