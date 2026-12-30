import { useEffect, useState } from "react";
import {getAllReservations, cancelReservation} from "../../services/reservationService";
import { toast } from "react-toastify";
import "./ReservationHistory.css";

function ReservationHistory() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [reservations, setReservations] = useState([]);

  const filteredReservations = reservations.filter((reservation) => {

    const matchesSearch =
        reservation.user.fullName.toLowerCase().includes(search.toLowerCase()) ||
        reservation.book.title.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "All" || reservation.status === statusFilter;

    return matchesSearch && matchesStatus;

    });

  const handleCancelReservation = async (reservationId) => {

    if (!window.confirm("Cancel this reservation?")) return;

    try {

        await cancelReservation(reservationId);

        toast.success("Reservation cancelled successfully!");

        loadReservations();

    } catch (error) {

        console.error(error);

        toast.error("Unable to cancel reservation.");

    }
};

  useEffect(() => {
    loadReservations();
}, []);

const loadReservations = async () => {
    try {
        const response = await getAllReservations();
        setReservations(response.data);
    } catch (error) {
        console.error(error);
        toast.error("Unable to load reservations.");
    }
};

  return (
    <div className="reservation-container">

        <div className="title-row">

      <h2>Reservation History</h2>

      <div className="summary-cards">

        <div className="summary-card">
            <h3>{reservations.length}</h3>
            <p>Total</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "PENDING").length}</h3>
            <p>PENDING</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "APPROVED").length}</h3>
            <p>APPROVED</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "CANCELLED").length}</h3>
            <p>CANCELLED</p>
        </div>
        </div>

        </div>

      <input
        type="text"
        placeholder="Search by User or Book..."
        className="reservation-search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-row">

        <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
        >
            <option>All</option>
            <option>PENDING</option>
            <option>APPROVED</option>
            <option>CANCELLED</option>
        </select>

        <p className="record-count">
            Records : <strong>{filteredReservations.length}</strong>
        </p>

        </div>

      <table className="reservation-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Book</th>
            <th>Reservation Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredReservations.length > 0 ? (
            filteredReservations.map((reservation) => (

              <tr key={reservation.reservationId}>

                <td>{reservation.reservationId}</td>
                <td>{reservation.user.fullName}</td>
                <td>{reservation.book.title}</td>
                <td>{new Date(reservation.reservationDate).toLocaleDateString()}</td>

                <td>
                  <span className={`status ${reservation.status.toLowerCase()}`}>
                    {reservation.status}
                  </span>
                </td>

                <td>

                  {reservation.status !== "CANCELLED" ? (

                    <button
                      className="cancel-btn"
                      onClick={() => handleCancelReservation(reservation.reservationId)}
                    >
                      Cancel
                    </button>

                  ) : (
                    "-"
                  )}

                </td>

              </tr>

            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-data">
                No reservations found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default ReservationHistory;