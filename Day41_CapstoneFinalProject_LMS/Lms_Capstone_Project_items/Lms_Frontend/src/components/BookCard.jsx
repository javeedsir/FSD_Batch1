import "./BookCard.css";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { borrowBook } from "../services/BorrowService";
import defaultBook from "../assets/images/default-img.jpg";
import { reserveBook } from "../services/ReservationService";

function BookCard({ book, refreshBooks }) {

    const handleBorrow = async () => {
        try {
            const token = localStorage.getItem("token");
            const decodedToken = jwtDecode(token);
            const userId = decodedToken.userId;
            console.log(decodedToken);
            console.log(userId);
            const borrowData = {
                user:{
                    userId: userId
                },
                book:{
                    bookId: book.bookId
                }
            };
            await borrowBook(borrowData);
            toast.success("Book borrowed successfully 📚");
            refreshBooks();
        } catch(error) {
            console.error(error);
            toast.error(
                error.response?.data || 
                "Unable to borrow book"
            );
        }
    };

    const handleReserve = async () => {

        try {

            const token = localStorage.getItem("token");
            const decodedToken = jwtDecode(token);
            const userId = decodedToken.userId;

            const reservationData = {
                user: {
                    userId: userId
                },
                book: {
                    bookId: book.bookId
                }
            };

            await reserveBook(reservationData);

            toast.success("Book reserved successfully 📚");

        } catch(error) {

            console.error(error);

            toast.error(
                error.response?.data ||
                "Unable to reserve book"
            );

        }
    };
    return (
        <div className="book-card">
            <img
                src={book.imageUrl || defaultBook}
                alt={book.title}
            />
            <h3>{book.title}</h3>
            <p>
                <strong>Author:</strong> {book.author}
            </p>
            <p>
                <strong>Available:</strong> {book.availableQuantity}
            </p>
            <div className="book-buttons">
                <Link
                    to={`/books/${book.bookId}`}
                    className="details-btn"
                >
                    View Details
                </Link>
                {
                        book.availableQuantity === 0 ? (

                            <button onClick={handleReserve}>
                                Reserve Book
                            </button>

                        ) : (

                            <button onClick={handleBorrow}>
                                Borrow Book
                            </button>

                        )
                }
            </div>
        </div>
    );
}

export default BookCard;