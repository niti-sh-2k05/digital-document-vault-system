// src/api/auth.js
import axios from "axios";

const API_BASE = "http://localhost:8080/api/auth";

export const registerUser = async (userData) => {
    try {
        const res = await axios.post(`${API_BASE}/register`, userData, {
            headers: { "Content-Type": "application/json" },
        });
        return res.data;
    } catch (err) {
        console.error("Register error:", err.response?.data || err.message);
        throw err;
    }
};

export const loginUser = async (userData) => {
    try {
        const res = await axios.post(`${API_BASE}/login`, userData, {
            headers: { "Content-Type": "application/json" },
        });
        return res.data;
    } catch (err) {
        console.error("Login error:", err.response?.data || err.message);
        throw err;
    }
};
