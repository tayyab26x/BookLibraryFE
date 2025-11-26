// src/components/BookCard.jsx
import React from "react";

const BookCard = ({ book, onView }) => {
  const inStock = book.stock > 0;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-2xl flex flex-col justify-between">
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-1">
            {book.title}
          </h2>
          <p className="text-gray-500 text-sm mb-2">by {book.author}</p>

          <p className="text-indigo-600 font-medium mb-1">
            {book.price ? `$${book.price}` : "Price: N/A"}
          </p>
          <p
            className={`text-sm font-medium ${
              inStock ? "text-green-600" : "text-red-500"
            }`}
          >
            {inStock ? `${book.stock} in stock` : "Out of stock"}
          </p>
        </div>

        <button
          onClick={() => onView(book)}
          className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default BookCard;
