import "./styles.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import booksData from "./data";

import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";
import AddBook from "./components/AddBook";

function App() {

  const [books, setBooks] = useState(booksData);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/" element={<BookList books={books} />} />
        <Route path="/book/:id" element={<BookDetails books={books} />} />
        <Route path="/add" element={<AddBook addBook={addBook} />} />
      </Routes>

    </Router>
  );
}

export default App;