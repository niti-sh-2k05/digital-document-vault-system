import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import "./AuthForm.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = ({ onSuccess }) => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            toast.warning("Please fill all fields");
            return;
        }

        setLoading(true);

        // --- Admin shortcut login ---
        if (form.email === "admin@vault.com" && form.password === "vault123") {
            localStorage.setItem("token", "dummy-token");
            localStorage.setItem("role", "admin");
            toast.success("Welcome Admin!");
            setTimeout(() => {
                if (onSuccess) onSuccess("admin");
            }, 1000);
            return;
        }

        // --- Normal user login ---
        try {
            const data = await loginUser({
                email: form.email,
                password: form.password,
            });

            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", "user");
                toast.success("Login successful!");
                setTimeout(() => {
                    if (onSuccess) onSuccess("user");
                }, 1000);
            } else {
                toast.error(data.error || "Invalid credentials");
            }
        } catch (err) {
            toast.error("Invalid Email or Password, try again");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <ToastContainer position="top-center" autoClose={4000} />
            <div className="auth-card">
                <h2 className="fade-inn">Welcome Back</h2>
                <p className="subtitle">Login to your Digital Vault</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />
                    <button type="submit" disabled={loading} className="login-btn">
                        {loading ? <span className="loader-small"></span> : "Login"}
                    </button>
                </form>

                <div className="social-login">
                    <p>Or sign in with</p>
                    <div className="social-buttons">
                        <button type="button" className="google-btn">
                            <i className="fab fa-google"></i> Google
                        </button>
                        <button type="button" className="fb-btn">
                            <i className="fab fa-facebook-f"></i> Facebook
                        </button>
                    </div>
                </div>


                <p className="switch-text">
                    Don’t have an account?{" "}
                    <span className="link-text" onClick={() => navigate("/register")}>
                        Register here
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
