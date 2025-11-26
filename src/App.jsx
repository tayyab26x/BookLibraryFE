import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Layouts
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";

// Pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPassword from "./pages/ForgotPassword";
import BooksPage from "./pages/BooksPage";
import BookDetailPage from "./pages/BookDetailPage";
import LoansPage from "./pages/LoansPage";
import MembershipPage from "./pages/MembershipPage";
import AdminBookForm from "./pages/AdminBookForm"; 
import PaymentSuccessPage from "./pages/PaymentSuccessPage"; // ✅ Added
import InvoicePage from "./pages/InvoicePage"; // ✅ Added

function App() {
  return (
    <Router>
      <Routes>
        {/* 🔐 Auth pages */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* 📚 Main pages (protected by MainLayout) */}
        <Route element={<MainLayout />}>
          {/* Books */}
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/books/add" element={<AdminBookForm />} />
          <Route path="/books/edit/:id" element={<AdminBookForm />} />

          {/* Other sections */}
          <Route path="/loans" element={<LoansPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/invoices" element={<InvoicePage />} /> {/* ✅ Added */}
          <Route path="/payment-success" element={<PaymentSuccessPage />} /> {/* ✅ Added */}
        </Route>

        {/* 🚪 Redirect all unknown routes */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
