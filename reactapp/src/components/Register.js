import React, { useState } from "react";
import { registerUser } from "../api/auth";
import "./AuthForm.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom"; // ✅ Add this

const Register = ({ onSuccess }) => {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); // ✅ Add this

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.username || !form.email || !form.password) {
            toast.warning("Please fill all fields");
            return;
        }

        if (form.password.length < 6) {
            toast.warning("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            const data = await registerUser({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
            });

            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", "user");
                toast.success("Registration successful!");
                setTimeout(() => {
                    if (onSuccess) onSuccess("user");
                }, 1000);
            } else {
                toast.error(data.error || "Something went wrong.");
            }
        } catch (err) {
            if (err.response?.data?.errors?.length) {
                const messages = err.response.data.errors.map((e) => e.msg).join(", ");
                toast.error(messages);
            } else if (err.response?.data?.error) {
                toast.error(err.response.data.error);
            } else {
                toast.error("Server error, please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

            <div className="auth-card">
                <h2 className="fade-inn">Create Account</h2>
                <p className="subtitle">Join the Digital Document Vault</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                    />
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

                    <button type="submit" disabled={loading}>
                        {loading ? <span className="loader-small"></span> : "Register"}
                    </button>
                </form>

                <div className="social-login">
                    <p>Or sign up with</p>
                    <div className="social-buttons">
                        <button type="button" className="google-btn">Google</button>
                        <button type="button" className="fb-btn">Facebook</button>
                    </div>
                </div>


                <p className="switch-text">
                    Already have an account?{" "}
                    <span className="link-text" onClick={() => navigate("/login")}>
                        Login here
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
