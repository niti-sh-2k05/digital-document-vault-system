import React, { useState, useEffect } from "react";
import "../styles/AdminDashboard.css";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [authorized, setAuthorized] = useState(false);
    const [secret, setSecret] = useState("");
    const [attempts, setAttempts] = useState(0);

    useEffect(() => {
        if (!authorized) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [authorized]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleSecretSubmit = () => {
        if (secret === "12345") {
            setAuthorized(true);
            toast.success("Access granted! Welcome, Admin.");
        } else {
            setAttempts(prev => prev + 1);
            toast.error("Incorrect super key. Access denied!");
            if (attempts + 1 >= 2) {
                alert("Failed attempts! Redirecting to homepage.");
                navigate("/login");
            }
        }
        setSecret("");
    };


    const users = [
        { id: 1, name: "Arun", plan: "Premium", validity: "2025-12-31", files: 2 },
        { id: 2, name: "Divya", plan: "Pro", validity: "2025-08-12", files: 15 },
        { id: 3, name: "Karthik", plan: "Master", validity: "2026-03-10", files: 10 },
        { id: 4, name: "Priya", plan: "Go", validity: "2025-05-22", files: 8 },
        { id: 5, name: "Ramesh", plan: "Pro Plus", validity: "2026-01-18", files: 4 },
        { id: 6, name: "Sangeetha", plan: "Premium", validity: "2025-11-11", files: 3 },
        { id: 7, name: "Vignesh", plan: "Pro", validity: "2025-09-09", files: 1 },
        { id: 8, name: "Meena", plan: "Master", validity: "2026-07-14", files: 7 },
        { id: 9, name: "Kaviya", plan: "Go", validity: "2025-06-03", files: 1 },
        { id: 10, name: "Senthil", plan: "Pro Plus", validity: "2025-10-25", files: 5 },
    ];

    const totalUsers = users.length;
    const totalFiles = users.reduce((sum, u) => sum + u.files, 0);
    const approxMemory = (totalFiles * 2.5).toFixed(1);


    return (
        <>
            <ToastContainer position="top-right" autoClose={4000} newestOnTop />


            {!authorized && (
                <div className="secret-overlay">
                    <div className="secret-box">
                        <h2>🔐 Admin Access</h2>
                        <p>Please enter the super secret key to continue</p>
                        <input
                            type="password"
                            placeholder="Enter secret key..."
                            value={secret}
                            onChange={(e) => setSecret(e.target.value)}
                        />
                        <button onClick={handleSecretSubmit}>Unlock</button>
                    </div>
                </div>
            )}


            <div className={`admin-dashboard-content ${!authorized ? "blurred" : ""}`}>
                <header className="admin-header">
                    <h1>Vault Admin Panel</h1>
                    <p>Welcome, Admin</p>
                </header>

                <button className="admin-logout-btn" onClick={handleLogout}>
                    Logout
                </button>

                <div className="admin-stats">
                    <div className="stat-card">
                        <h2>{totalUsers}</h2>
                        <p>Total Users</p>
                    </div>
                    <div className="stat-card">
                        <h2>{totalFiles}</h2>
                        <p>Total Files Uploaded</p>
                    </div>
                    <div className="stat-card">
                        <h2>{approxMemory} MB</h2>
                        <p>Approx Storage Used</p>
                    </div>
                </div>

                <div className="progress-container">
                    <div className="stat-card1 space-card">
                        <h2>120 MB/   50 GB</h2>
                        <p>Space Used</p>
                    </div>

                    <div className="stat-card1 fan-card">
                        <div className="fan-circle"></div>
                        <h2>45 MB</h2>
                        <p>Memory Managed / Cache Cleared</p>
                    </div>
                </div>




                <h3 className="users-title">User Overview</h3>
                <table className="user-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Plan</th>
                            <th>Subscription Validity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr
                                key={u.id}
                                onClick={() =>
                                    alert(
                                        "You cannot view user data due to encryption."
                                    )
                                }
                            >
                                <td>{u.name}</td>
                                <td>{u.plan}</td>
                                <td>{u.validity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <footer className="admin-footer">
                    © 2025 Vault Admin | Secure. Smart. Encrypted.
                </footer>
            </div>
        </>
    );
};

export default AdminDashboard;
