import React from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentSuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-100 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-4">
          Payment Successful! 🎉
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Your membership has been activated. You can now enjoy all the benefits!
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/books")}
            className="bg-green-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:opacity-90 transition"
          >
            Back to Books
          </button>
          <button
            onClick={() => navigate("/invoices")}
            className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:opacity-90 transition"
          >
            View Invoices
          </button>
        </div>
      </div>
    </div>
  );
}
