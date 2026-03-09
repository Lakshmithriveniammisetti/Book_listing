import { useParams } from "react-router-dom";

function BookDetails({ books }) {

  const { id } = useParams();

  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return <h2>Book Not Found</h2>;
  }

  return (
    <div>

      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>{book.description}</p>

    </div>
  );
}

export default BookDetails;