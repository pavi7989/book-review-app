import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../axios";

const AddEditBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    description: "",
  });

  useEffect(() => {
    if (id) {
      axios.get(`/books/${id}`).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await axios.put(`/books/${id}`, form);
        alert("Book updated successfully!");
      } else {
        await axios.post("/books", form);
        alert("Book added successfully!");
      }
      navigate("/");
    } catch (err) {
      console.error("Error saving book:", err);
      alert(err.response?.data?.msg || "Failed to save book");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-lg mt-6"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">
        {id ? "Edit Book" : "Add Book"}
      </h2>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <input
        name="genre"
        placeholder="Genre"
        value={form.genre}
        onChange={handleChange}
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <input
        name="year"
        placeholder="Year"
        type="number"
        value={form.year}
        onChange={handleChange}
        className="border p-2 w-full mb-3 rounded"
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="border p-2 w-full mb-4 rounded"
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        {id ? "Update Book" : "Add Book"}
      </button>
    </form>
  );
};

export default AddEditBookPage;
