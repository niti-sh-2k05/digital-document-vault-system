// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && token !== "admin") {
        return <Navigate to="/user-dashboard" replace />;
    }

    return children;
};

export default ProtectedRoute;
