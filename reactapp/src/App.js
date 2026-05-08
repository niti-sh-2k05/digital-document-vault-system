import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import DocumentUploadForm from "./components/DocumentUploadForm";
import DocumentList from "./components/DocumentList";
import { getAllDocuments } from "./api";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import MyIcon from "./assests/document1img";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// --------------------- Manage Files Page ---------------------
const ManageFilesPage = () => {
  const [documents, setDocuments] = useState([]);
  const navigate = useNavigate();

  const fetchDocuments = async () => {
    try {
      const docs = await getAllDocuments();
      setDocuments(docs);
    } catch (err) {
      console.error("Error fetching documents:", err);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <div
      className="app-container"
      style={{ background: "linear-gradient(to top, #7eaef1ff 0%, #1a2235 100%)" }}
    >
      <header
        className="app-header"
        style={{
          width: "96%",
          backgroundColor: "#496993ff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <MyIcon size={40} />
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Manage Files</h1>
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "white",
            color: "#007bff",
            border: "none",
            borderRadius: "6px",
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Back to Dashboard
        </button>
      </header>

      <main className="app-content" style={{ padding: "20px" }}>
        <DocumentList documents={documents} onDelete={fetchDocuments} />
      </main>

      <footer
        className="app-footer"
        style={{ textAlign: "center", padding: "10px", backgroundColor: "#496993ff" }}
      >
        <p>© 2025 Digital Vault | Secure. Smart. Simple.</p>
      </footer>
    </div>
  );
};

// --------------------- Upload Page ---------------------
const UploadPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="app-container"
      style={{ background: "linear-gradient(to top, #7eaef1ff 0%, #1a2235 100%)" }}
    >
      <header
        className="app-header"
        style={{
          width: "96%",
          backgroundColor: "#496993ff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <MyIcon size={40} />
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Upload Documents</h1>
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "white",
            color: "#007bff",
            border: "none",
            borderRadius: "6px",
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Back to Dashboard
        </button>
      </header>

      <main className="app-content" style={{ padding: "20px" }}>
        <DocumentUploadForm onUpload={() => navigate("/manage-files")} />
      </main>

      <footer
        className="app-footer"
        style={{ textAlign: "center", padding: "10px", backgroundColor: "#496993ff" }}
      >
        <p>© 2025 Digital Vault | Secure. Smart. Simple.</p>
      </footer>
    </div>
  );
};

// --------------------- Main App Content ---------------------
const AppContent = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const navigate = useNavigate();

  const handleLoginSuccess = (userRole) => {
    setIsAuth(true);
    setRole(userRole);
    localStorage.setItem("role", userRole);
    localStorage.setItem("token", "dummy-token");

    // Redirect by role
    if (userRole === "admin") navigate("/adminDashboard");
    else navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsAuth(false);
    setRole("");
    navigate("/login");
  };

  if (showLanding) return <LandingPage onFinish={() => setShowLanding(false)} />;

  if (!isAuth) {
    return (
      <>
        <ToastContainer position="top-right" autoClose={4000} />
        <Routes>
          <Route path="/login" element={<Login onSuccess={handleLoginSuccess} />} />
          <Route path="/register" element={<Register onSuccess={handleLoginSuccess} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard onLogout={handleLogout} />} />
      <Route path="/manage-files" element={<ManageFilesPage />} />
      <Route path="/upload" element={<UploadPage />} />
      <Route path="/adminDashboard" element={<AdminDashboard onLogout={handleLogout} />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

// --------------------- Main App Wrapper ---------------------
const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
