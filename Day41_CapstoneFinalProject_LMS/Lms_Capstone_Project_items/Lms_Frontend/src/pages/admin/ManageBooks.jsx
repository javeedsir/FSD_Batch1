import { useState } from "react";
import "./ManageBooks.css";
import {getAllBooks, addBook, updateBook, deleteBook} from "../../services/bookService";
import { toast } from "react-toastify";
import { useEffect } from "react";

function ManageBooks() {

    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("");
    const [isbn, setIsbn] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const filteredBooks = books.filter(
    (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.category?.categoryName
            .toLowerCase()
            .includes(search.toLowerCase())
);

    const handleAddBook = async () => {

    if (!title || !author || !category || !isbn) {
        toast.error("Please fill all fields!");
        return;
    }

    try {

        await addBook({
            title,
            author,
            isbn,
            category:{
                categoryId: Number(category)
            }
        });


        toast.success("Book added successfully!");

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");

        loadBooks();


    } catch(error){

        console.error(error);

        toast.error("Failed to add book.");

    }

};

    const handleUpdateBook = async () => {

    try {

        await updateBook(editId,{
            title,
            author,
            isbn,
            category:{
                categoryId:Number(category)
            }
        });


        toast.success("Book updated successfully!");

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");

        setEditId(null);
        setIsEditing(false);

        loadBooks();


    } catch(error){

        console.error(error);

        toast.error("Failed to update book.");

    }

};

    const handleDeleteBook = async (id) => {

    if(!window.confirm("Are you sure you want to delete this book?"))
        return;


    try{

        await deleteBook(id);

        toast.success("Book deleted successfully!");

        loadBooks();


    }catch(error){

        console.error(error);

        toast.error("Failed to delete book.");

    }

};

    const handleEdit = (book) => {
        setTitle(book.title);
        setAuthor(book.author);
        setCategory(book.category.categoryId);
        setIsbn(book.isbn);

        setEditId(book.bookId);
        setIsEditing(true);
    };

    const loadBooks = async () => {

    try {

        const response = await getAllBooks();

        console.log("Books from backend:", response.data);

        setBooks(response.data);

    } catch(error){

        console.error(error);

        toast.error("Failed to load books.");

    }

};

useEffect(() => {
    loadBooks();
}, []);
    

    return (
        <div className="manage-books">

            <h2>Manage Books</h2>

            <div className="add-book-form">

                <input
                    type="text"
                    placeholder="Book Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="ISBN"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                />

                <button
                    onClick={isEditing ? handleUpdateBook : handleAddBook}
                >
                    {isEditing ? "Update Book" : "Add Book"}
                </button>

            </div>

            <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="books-table">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {filteredBooks.map((book) => (

                        <tr key={book.bookId}>

                            <td>{book.bookId}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.category?.categoryName}</td>

                            <td>

                                <button onClick={() => handleEdit(book)}>Edit</button>

                                <button onClick={() => handleDeleteBook(book.bookId)}>Delete</button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default ManageBooks;