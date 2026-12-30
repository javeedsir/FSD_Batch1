import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { getAllBooks } from "../../services/BookService";
import { getAllCategories } from "../../services/CategoryService";
import { getAllUsers } from "../../services/UserService";
import { getAllBorrowRecords } from "../../services/BorrowService";
import { getAllReservations } from "../../services/ReservationService";

import "./AdminDashboard.css";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        books: 0,
        categories: 0,
        users: 0,
        borrows: 0,
        reservations: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const [
                books,
                categories,
                users,
                borrows,
                reservations
            ] = await Promise.all([
                getAllBooks(),
                getAllCategories(),
                getAllUsers(),
                getAllBorrowRecords(),
                getAllReservations()
            ]);

            setDashboard({
                books: books.data.length,
                categories: categories.data.length,
                users: users.data.length,
                borrows: borrows.data.filter(
                    b => b.status === "BORROWED"
                ).length,
                reservations: reservations.data.filter(
                    r => r.status === "PENDING"
                ).length
            });

        } catch (error) {

            console.error(error);
            toast.error("Unable to load dashboard.");

        }

    };

    return (

        <div className="admin-dashboard">

            <h2>Admin Dashboard</h2>

            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <h3>{dashboard.books}</h3>
                    <p>Total Books</p>
                </div>

                <div className="dashboard-card">
                    <h3>{dashboard.categories}</h3>
                    <p>Categories</p>
                </div>

                <div className="dashboard-card">
                    <h3>{dashboard.users}</h3>
                    <p>Users</p>
                </div>

                <div className="dashboard-card">
                    <h3>{dashboard.borrows}</h3>
                    <p>Active Borrows</p>
                </div>

                <div className="dashboard-card">
                    <h3>{dashboard.reservations}</h3>
                    <p>Pending Reservations</p>
                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;