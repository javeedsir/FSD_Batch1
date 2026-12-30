import "./Navbar.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {FaHome, FaBook, FaList, FaCalendarAlt, FaUser, FaSignInAlt, FaSearch} from "react-icons/fa";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout= () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        toast.success("Logged out successfully!");
        navigate("/login");
    };

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const role = localStorage.getItem("role");
    const isAdmin = role === "ADMIN";

    return (
        <header className="header">
            {/* Header 1 - Title Login Borrow*/}
            <div className="header-1">
                <a href="#" className="logo">
                    <FaBook/> Library - THE GRAND
                </a>
                
                <div className="icons">
                    {isLoggedIn ? (
                        <button onClick={handleLogout} className="logout-btn">
                            <FaSignInAlt /> Logout
                        </button>
                    ) : (
                        <Link to="/login">
                            <FaSignInAlt /> Login
                        </Link>
                    )}
                </div>
            </div>

            {/* Header 2 - Green Nav Bar */ }
            <div className="header-2">
            <nav className="nav-links">
                <li>
                    <Link to="/"><FaHome/>Dashboard</Link>
                </li>
                <li>
                    <Link to="/books"><FaBook/>Books</Link>
                </li>
                <li>
                    <Link to="/categories"><FaList/>Categories</Link>
                </li>
                <li>
                    <Link to="/reservations"><FaCalendarAlt/>Reservations</Link>
                </li>
                <li>
                    <Link to="/borrow-history">
                        <FaBook /> Borrow History
                    </Link>
                </li>

                {isAdmin && (
    <>
        <li>
            <Link to="/admin">Admin Dashboard</Link>
        </li>

        <li>
            <Link to="/admin/books">Manage Books</Link>
        </li>

        <li>
            <Link to="/admin/categories">Manage Categories</Link>
        </li>

        <li>
            <Link to="/admin/users">Manage Users</Link>
        </li>

        <li>
            <Link to="/admin/borrow-history">Borrow Records</Link>
        </li>

        <li>
            <Link to="/admin/reservations">Reservations</Link>
        </li>
    </>
)}
                <li>
                    <Link to="/profile"><FaUser/>Profile</Link>
                </li>
            </nav>
            </div>
        </header>
    );  

}

export default Navbar;