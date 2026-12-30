import { Navigate } from "react-router-dom";

function AdminRoute({children}) {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const role = localStorage.getItem("role");

    if(!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    if(role !== "ADMIN") {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default AdminRoute;