import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import "./Navbar.css";

function Navbar() {

    const { user, logoutUser } = useAuth();

    const navigate = useNavigate();

    const logout = () => {

        logoutUser();

        navigate("/");

    };

    return (

        <div className="top-navbar">

            <div>

                <h4>

                    Dashboard

                </h4>

            </div>

            <div className="user-info">

                <div className="text-end">

                    <strong>{user.username}</strong>

                    <br />

                    <small className="text-muted">

                        {user.role.replace("ROLE_", "")}

                    </small>

                </div>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

}

export default Navbar;