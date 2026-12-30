import { useEffect, useState } from "react";
import "./BorrowHistoryAdmin.css";
import { getAllBorrowRecords } from "../../services/borrowService";

function BorrowHistoryAdmin() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [borrowRecords, setBorrowRecords] = useState([]);

  const filteredRecords = borrowRecords.filter((record) => {
    const matchesSearch =
    (record.user?.fullName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||

    (record.book?.title || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

    return matchesSearch && matchesStatus;
    });

    const loadBorrowRecords = async () => {

    try {

        const response = await getAllBorrowRecords();

        setBorrowRecords(response.data);

    } catch (error) {

        console.error(error);

    }

};

useEffect(() => {

    loadBorrowRecords();

}, []);

  return (
    <div className="borrow-container">

      <h2>Borrow History</h2>

      <input
        type="text"
        placeholder="Search by User or Book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="borrow-search"
      />

      <div className="filter-row">

        <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
        >
            <option>All</option>
            <option>BORROWED</option>
            <option>RETURNED</option>
        </select>

        <p className="record-count">
            Total Records : <strong>{filteredRecords.length}</strong>
        </p>

        </div>

      <table className="borrow-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Due Date</th>
            <th>Return Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <tr key={record.borrowId}>
                <td>{record.borrowId}</td>
                <td>{record.user?.fullName}</td>
                <td>{record.book?.title}</td>
                <td>{record.borrowDate || "-"}</td>
                <td>{record.dueDate || "-"}</td>
                <td>{record.returnDate || "-"}</td>

                <td>
                  <span
                    className={`status ${record.status.toLowerCase()}`}
                  >
                    {record.status}
                  </span>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-data">
                No borrow records found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default BorrowHistoryAdmin;