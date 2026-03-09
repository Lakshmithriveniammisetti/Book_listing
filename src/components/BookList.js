import { useState } from "react";
import { Link } from "react-router-dom";

function BookList({ books }) {

  const [category, setCategory] = useState("All");

  const filteredBooks =
    category === "All"
      ? books
      : books.filter((b) => b.category === category);

  return (
    <div className="container">

      <h2>Book List</h2>

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Programming</option>
        <option>Fiction</option>
      </select>

      {filteredBooks.map((book) => (
        <div className="book-card" key={book.id}>

          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>

          <Link to={`/book/${book.id}`}>
            <button>View Details</button>
          </Link>

        </div>
      ))}

    </div>
  );
}

export default BookList;