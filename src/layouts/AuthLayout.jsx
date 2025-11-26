// src/layouts/AuthLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen flex-item-center justify-center ">
      <Outlet /> 
    </div>
  );
}

export default AuthLayout;
