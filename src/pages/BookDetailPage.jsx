// src/pages/BookDetailPage.jsx
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";

function BookDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [book, setBook] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);

  useEffect(() => {
    const fetchBook = async () => {
      if (!book) {
        try {
          const response = await api.get(`books/${id}/`);
          setBook(response.data);
        } catch (err) {
          console.error("Failed to fetch book details:", err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-gray-600">Loading book details...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] pt-[80px] bg-gray-100">
        <p className="text-gray-600 mb-4">No book details found.</p>
        <button
          onClick={() => navigate("/books")}
          className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:bg-indigo-600"
        >
          Back to Books
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-50px)] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center w-full px-4 md:px-0 pt-10">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-4xl flex flex-col md:flex-row gap-6 md:gap-8">
        <div className="flex-shrink-0 w-full md:w-1/3">
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {book.title}
            </h1>
            <p className="text-lg text-gray-600 mb-4">by {book.author.name}</p>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {book.description || "No description available for this book."}
            </p>


            <p className="text-2xl font-semibold text-indigo-600 mb-3">
              Price: ${book.price ?? "N/A"}
            </p>

            <p
              className={`font-medium mb-4 ${
                book.stock > 0 ? "text-green-600" : "text-red-500"
              }`}
            >
              {book.stock > 0
                ? `In Stock (${book.stock} available)`
                : "Out of Stock"}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mt-4">
            {book.stock > 0 ? (
              <button
                onClick={() => alert(`You selected "${book.title}"`)}
                className="flex-1 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
              >
                Borrow / Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="flex-1 bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed"
              >
                Not Available
              </button>
            )}

            <button
              onClick={() => navigate("/books")}
              className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Back to Books
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailPage;
