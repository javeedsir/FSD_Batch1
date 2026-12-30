import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookById } from "../../services/BookService";
import { borrowBook, getBorrowHistory, returnBook } from "../../services/BorrowService";
import { reserveBook } from "../../services/ReservationService";
import "./BookDetails.css";
import { toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function BookDetails() {

    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [borrowing, setBorrowing] = useState(false);
    const [reserving, setReserving] = useState(false);
    const [borrowed, setBorrowed] = useState(false);
    const [borrowId, setBorrowId] = useState(null);

    useEffect(() => {
        loadBook();
        checkBorrowStatus();
    }, [id]);

    const loadBook = async () => {

        try {

            const response = await getBookById(id);

            setBook(response.data);
            console.log("Books:", response.data);

        } catch (err) {

            console.error(err);
            setError("Unable to load book details.");

        } finally {

            setLoading(false);

        }

    };

    const checkBorrowStatus = async () => {

        try {

            const userId = localStorage.getItem("userId");

            const response = await getBorrowHistory(userId);

            const activeBorrow = response.data.find(
                (record) =>
                    record.book.bookId === Number(id) &&
                    record.status === "BORROWED"
            );


            if(activeBorrow){

                setBorrowed(true);
                setBorrowId(activeBorrow.borrowId);

            }
            else{

                setBorrowed(false);
                setBorrowId(null);

            }


        } catch(err){

            console.error("Borrow status error", err);

        }

    };

    const handleBorrow = async () => {

        console.log("Borrow success");

            try {

                setBorrowing(true);

                const userId = localStorage.getItem("userId");

                const borrowData = {
                    user: {
                        userId: Number(userId)
                    },
                    book: {
                        bookId: Number(id)
                    }
                };

                console.log("Borrow Data:", borrowData);

                await borrowBook(borrowData);

                toast.success("Book borrowed successfully!");

setBorrowed(true);

const response = await getBorrowHistory(
    localStorage.getItem("userId")
);

const activeBorrow = response.data.find(
    (record) =>
        record.book.bookId === Number(id) &&
        record.status === "BORROWED"
);

if (activeBorrow) {
    setBorrowId(activeBorrow.borrowId);
}

loadBook();
            } catch (err) {

                console.error(err);

                alert(
                    err.response?.data?.message ||
                    "Unable to borrow the book."
                );

            } finally {

                setBorrowing(false);

            }

        };

        const handleReturn = async () => {

            try {

                await returnBook(borrowId);

                alert("Book returned successfully!");

                loadBook();
                checkBorrowStatus();


            } catch(err){

                console.error(err);

                alert(
                    err.response?.data?.message ||
                    "Unable to return book."
                );

            }

        };

        const handleReserve = async () => {

            try {

                setReserving(true);

                const userId = localStorage.getItem("userId");

                const reservationData = {
                    user: {
                        userId: Number(userId)
                    },
                    book: {
                        bookId: Number(id)
                    }
                };

                console.log("Reservation Data:", reservationData);

                await reserveBook(reservationData);

                toast.success("Book reserved successfully!");
                loadBook();

            } catch (err) {

                console.error(err);

                alert(
                    err.response?.data?.message ||
                    "Unable to reserve the book."
                );

            } finally {

                setReserving(false);

            }

        };

    if (loading) {
        return <h2 className="loading">Loading book...</h2>;
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    return (

        <div className="book-details">

            <div className="details-card">

                <img
                    src={book.imageUrl || "https://via.placeholder.com/250x350?text=Book"}
                    alt={book.title}
                />

                <div className="details-content">

                    <h1>{book.title}</h1>

                    <h3>{book.author}</h3>

                    <p><strong>ISBN:</strong> {book.isbn}</p>

                    <p><strong>Publisher:</strong> {book.publisherName}</p>

                    <p><strong>Publication Date:</strong> {book.publicationDate}</p>

                    <p><strong>Edition:</strong> {book.edition}</p>

                    <p><strong>Language:</strong> {book.language}</p>

                    <p><strong>Pages:</strong> {book.numberOfPages}</p>

                    <p><strong>Category:</strong> {book.category?.categoryName}</p>

                    <p><strong>Available:</strong> {book.availableQuantity}</p>

                    <p><strong>Cost:</strong> ₹{book.cost}</p>

                    <p className="description">
                        {book.description}
                    </p>

                    {
                    borrowed ? (

                    <button
                        className="borrow-btn"
                        onClick={handleReturn}
                    >
                        Return Book
                    </button>


                    ) : book.availableQuantity === 0 ? (

                    <button
                        className="borrow-btn"
                        disabled={reserving}
                        onClick={handleReserve}
                    >
                        {reserving
                            ? "Reserving..."
                            : "Reserve Book"}
                    </button>


                    ) : (

                    <button
                        className="borrow-btn"
                        disabled={borrowing}
                        onClick={handleBorrow}
                    >
                        {borrowing
                            ? "Borrowing..."
                            : "Borrow Book"}
                    </button>


                    )
                    }

                </div>

            </div>

        </div>

    );

}

export default BookDetails;