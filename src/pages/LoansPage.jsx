import React, { useState } from "react";
import { Link } from "react-router-dom";

function LoanPage() {
    // Sample loan data — later this will come from Django API
    const [loans] = useState([
        {
            id: 1,
            title: "The Great Gatsby",
            borrower: "John Doe",
            dueDate: "2025-10-25",
            status: "On Time",
        },
        {
            id: 2,
            title: "To Kill a Mockingbird",
            borrower: "Sarah Smith",
            dueDate: "2025-10-18",
            status: "Overdue",
        },
        {
            id: 3,
            title: "1984",
            borrower: "Michael Lee",
            dueDate: "2025-10-28",
            status: "On Time",
        },
    ]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex justify-center items-center p-6">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-8">
                <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
                    Loaned Books
                </h1>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
                                <th className="py-3 px-4 text-left">Book Title</th>
                                <th className="py-3 px-4 text-left">Borrower</th>
                                <th className="py-3 px-4 text-left">Due Date</th>
                                <th className="py-3 px-4 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loans.map((loan) => (
                                <tr
                                    key={loan.id}
                                    className="border-b hover:bg-gray-50 transition duration-150"
                                >
                                    <td className="py-3 px-4">{loan.title}</td>
                                    <td className="py-3 px-4">{loan.borrower}</td>
                                    <td className="py-3 px-4">{loan.dueDate}</td>
                                    <td
                                        className={`py-3 px-4 font-semibold ${loan.status === "Overdue"
                                                ? "text-red-500"
                                                : "text-green-600"
                                            }`}
                                    >
                                        {loan.status}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="text-center mt-8">
                    <Link
                        to="/books"
                        className="inline-block bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition">
                        Borrow New Book
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default LoanPage;
