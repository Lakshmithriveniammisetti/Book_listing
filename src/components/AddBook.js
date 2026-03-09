import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBook({ addBook }) {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newBook = {
      id: Date.now(),
      ...form
    };

    addBook(newBook);

    navigate("/");
  };

  return (
    <div>

      <h2>Add Book</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="author"
          placeholder="Author"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Add Book
        </button>

      </form>

    </div>
  );
}

export default AddBook;