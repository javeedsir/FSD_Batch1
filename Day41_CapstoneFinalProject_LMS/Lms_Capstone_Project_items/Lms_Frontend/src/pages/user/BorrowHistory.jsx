import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { getBorrowHistory, returnBook } from "../../services/BorrowService";
import "./BorrowHistory.css";

function BorrowHistory() {

    const [history, setHistory] = useState([]);

    const loadHistory = async () => {

        try {

            const token = localStorage.getItem("token");

            const decodedToken = jwtDecode(token);

            const userId = decodedToken.userId;

            const response = await getBorrowHistory(userId);

            setHistory(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const handleReturn = async (borrowId) => {

        try {

            await returnBook(borrowId);

            alert("Book returned successfully!");

            loadHistory();

        } catch (error) {

            console.error(error);

            alert("Unable to return book.");

        }

    };

    useEffect(() => {

        loadHistory();

    }, []);

    return (

        <div className="borrow-history">

            <h1>My Borrow History</h1>

            <table>

                <thead>

                    <tr>

                        <th>Book</th>

                        <th>Borrow Date</th>

                        <th>Due Date</th>

                        <th>Status</th>

                        <th>Fine</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>
                    {history.length > 0 ? (

                    history.map((record) => (

                        <tr key={record.borrowId}>

                            <td>{record.book.title}</td>

                            <td>{record.borrowDate}</td>

                            <td>{record.dueDate}</td>

                            <td>{record.status}</td>

                            <td>₹{record.fineAmount}</td>

                            <td>

                                {record.status === "BORROWED" ? (

                                    <button
                                        className="return-btn"
                                        onClick={() => handleReturn(record.borrowId)}
                                    >
                                        Return
                                    </button>

                                ) : (

                                    <span>Returned</span>

                                )}

                            </td>

                        </tr>

                    ))) : (<div className="empty-state">
                        <h2>No Borrow History 📚</h2>
                        <p>You haven't borrowed any books yet.</p>
                    </div>)}

                </tbody>

            </table>

        </div>

    );

}

export default BorrowHistory;