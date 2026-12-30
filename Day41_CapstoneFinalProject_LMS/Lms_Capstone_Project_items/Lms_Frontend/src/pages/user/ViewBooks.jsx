import { useEffect, useState } from "react";
import { getAllBooks } from "../../services/BookService";
import "./ViewBooks.css";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import LoadingSpinner from "../../components/LoadingSpinner";


function ViewBooks({searchTerm, setSearchTerm}) {

    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const selectedCategory = searchParams.get("category");

    const loadBooks = async () => {

        setLoading(true);

        try {

            const response = await getAllBooks();

            setBooks(response.data);


        } catch(error) {

            console.error(error);

        } finally {
            setLoading(false);
        }

    };

    const handleBorrow = async (bookId) => {

            try {

                const token = localStorage.getItem("token");

                const decodedToken = jwtDecode(token);

                const userId = decodedToken.userId;

                const borrowData = {
                    user: {
                        userId: Number(userId)
                    },
                    book: {
                        bookId: Number(bookId)
                    }
                };

                await borrowBook(borrowData);

                toast.success("Book borrowed successfully!");

                // Refresh books
                loadBooks();

            } catch (error) {
    

    toast.error(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to borrow the book."
    );
}

        };

        const handleReserve = async (bookId) => {

    try {

        const token = localStorage.getItem("token");

        const decodedToken = jwtDecode(token);

        const userId = decodedToken.userId;

        const reservationData = {
            user: {
                userId: Number(userId)
            },
            book: {
                bookId: Number(bookId)
            }
        };
        

        await reserveBook(reservationData);

        toast.success("Book reserved successfully!");

    } catch(error) {

        
toast.error(
    error.response?.data?.message ||
    error.response?.data ||
    error.message
);

    }

};


    useEffect(() => {

        loadBooks();

    }, []);

    const filteredBooks = books.filter((book) => {

    const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category?.categoryName
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    const matchesCategory =
        !selectedCategory ||
        book.category?.categoryName === selectedCategory;

    return matchesSearch && matchesCategory;

});

if (loading) {
    return <LoadingSpinner />;
}

    return (

        <div className="books-page">

            <h1>Library Books</h1>

            {
                selectedCategory && (
                    <h2>
                        Category: {selectedCategory}
                    </h2>
                )
            }

            <div className="books-search">

    <input
        type="text"
        placeholder="Search by title, author or category..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />

</div>


            <div className="book-grid">
                {filteredBooks.length > 0 ? (
                filteredBooks.map((book)=>(


                    <div className="book-card" key={book.bookId}>

                        <h2>{book.title}</h2>

                        <p><strong>Author:</strong> {book.author}</p>

                        <p><strong>Category:</strong> {book.category?.categoryName}</p>

                        <p><strong>Available:</strong> {book.availableQuantity}</p>

                        <div className="book-buttons">
                            <button
    className="borrow-btn"
    onClick={() => navigate(`/books/${book.bookId}`)}
>
    View Details
</button>
                        </div>

                    </div>

                )) ) : (<div className="no-books-found">
                    <h2>No books found 📚</h2>
                    <p>Try searching for another title or author.</p>
                </div>)}


            </div>


        </div>

    );

}


export default ViewBooks;