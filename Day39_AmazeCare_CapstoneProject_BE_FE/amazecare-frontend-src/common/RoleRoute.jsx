import { Navigate } from "react-router-dom";

const RoleRoute = ({ children, allowedRole }) => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/" replace />;
    }

    // allowedRole can be a single role string, an array of roles, or "ANY" to allow anyone logged in
    const isAllowed =
        allowedRole === "ANY" ||
        (Array.isArray(allowedRole) ? allowedRole.includes(role) : role === allowedRole);

    if (!isAllowed) {
        return <Navigate to="/unauthorized" replace />;
    }
    return children;
};

export default RoleRoute;
