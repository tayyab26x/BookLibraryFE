// src/pages/BooksPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const BooksPage = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.is_staff || false;

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get("books/");
        setBooks(response.data);
      } catch (err) {
        console.error("Failed to fetch books:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const handleView = (book) => {
    navigate(`/books/${book.id}`, { state: book });
  };

  const handleAddNew = () => {
    navigate("/books/add");
  };

  const handleEdit = (bookId) => {
    navigate(`/books/edit/${bookId}`);
  };

  const handleDelete = async (bookId) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await api.delete(`books/${bookId}/edit/`); 
      setBooks((prev) => prev.filter((book) => book.id !== bookId));
    } catch (err) {
      console.error("Failed to delete book:", err);
      alert("❌ Failed to delete book. Make sure you are an admin.");
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-white">Loading books...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-10 px-5 w-full">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-white mb-10">
          📚 Explore Our Library
        </h1>

        {isAdmin && (
          <div className="text-right mb-6">
            <button
              onClick={handleAddNew}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
            >
              + Add New Book
            </button>
          </div>
        )}

        {books.length === 0 && (
          <p className="text-center text-white text-lg">
            No books available.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <div
              key={book.id}
              className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <img
                src={
                  book.image ||
                  "https://via.placeholder.com/300x400?text=No+Image"
                }
                alt={book.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-5 text-gray-800">
                <h2 className="text-xl font-semibold">{book.title}</h2>
                <p className="text-gray-600 text-sm mb-2">by {book.author.name}</p>

                {book.description && (
                  <p className="text-gray-500 text-sm line-clamp-3 mb-3">
                    {book.description}
                  </p>
                )}

                <p className="text-lg font-semibold text-indigo-600">
                  ${book.price ?? "N/A"}
                </p>

                <p
                  className={`text-sm ${
                    book.stock > 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {book.stock > 0
                    ? `In Stock (${book.stock})`
                    : "Out of Stock"}
                </p>

                <button
                  onClick={() => handleView(book)}
                  className="mt-4 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
                >
                  View Details
                </button>

                {isAdmin && (
                  <div className="flex justify-between mt-3">
                    <button
                      onClick={() => handleEdit(book.id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:opacity-90 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90 transition"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BooksPage;
