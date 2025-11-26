import React, { useEffect, useState } from "react";
import api from "../utils/api"; // ✅ use api.js

function InvoicePage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await api.get("accounts/invoices/");
        setInvoices(response.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch invoices.");
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-medium">Loading invoices...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Your Invoices</h1>
      {invoices.length === 0 ? (
        <p>No invoices found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold">Invoice #{invoice.id}</h2>
              <p>
                Plan: <span className="font-medium">{invoice.plan_name || "Membership"}</span>
              </p>
              <p>
                Amount: ${(invoice.amount_cents / 100).toFixed(2)}{" "}
                {invoice.currency.toUpperCase()}
              </p>
              <p>Status: {invoice.paid ? "Paid" : "Pending"}</p>
              <p>Date: {new Date(invoice.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InvoicePage;
