import { useState } from "react";
import { addBook } from "../services/BookService";

function BookForm() {
  const [book, setBook] = useState({
    bookId: "",
    title: "",
    author: "",
    price: "",
    quantity: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let temp = {};

    if (!book.bookId) temp.bookId = "Book ID is required";
    if (!book.title) temp.title = "Title is required";
    if (!book.author) temp.author = "Author is required";

    if (!book.price) {
      temp.price = "Price is required";
    } else if (book.price <= 0) {
      temp.price = "Price must be greater than 0";
    }

    if (!book.quantity) {
      temp.quantity = "Quantity is required";
    } else if (book.quantity < 0) {
      temp.quantity = "Quantity cannot be negative";
    }

    return temp;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      addBook(book).then(()=> {
        toast.success("Book Added Successfully!");
      })
      .catch((error) => {
        console.log("Post error: ", error);
        toast.error("Failed to add book.");
      });      
    }
  };

  return (
    <div>
      <h2>Book Form (Controlled Form)</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Book ID:</label><br />
          <input
            type="number"
            name="bookId"
            value={book.bookId}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.bookId}</p>
        </div>

        <div>
          <label>Title:</label><br />
          <input
            type="text"
            name="title"
            value={book.title}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.title}</p>
        </div>

        <div>
          <label>Author:</label><br />
          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.author}</p>
        </div>

        <div>
          <label>Price:</label><br />
          <input
            type="number"
            name="price"
            value={book.price}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.price}</p>
        </div>

        <div>
          <label>Quantity:</label><br />
          <input
            type="number"
            name="quantity"
            value={book.quantity}
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.quantity}</p>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default BookForm;