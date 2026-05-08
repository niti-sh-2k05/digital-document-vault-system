import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import { getAllDocuments } from "../api";
import WelcomeCard from "../components/WelcomeCard";

const Dashboard = ({ onLogout }) => {
    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: "uploadDate", direction: "desc" });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const navigate = useNavigate();

    // Fetch all docs
    useEffect(() => {
        let mounted = true;
        const fetchDocs = async () => {
            try {
                const docs = await getAllDocuments();
                if (mounted) setDocuments(docs || []);
            } catch (err) {
                console.error("Error fetching docs:", err);
            }
        };
        fetchDocs();
        return () => {
            mounted = false;
        };
    }, []);

    // Filter logic
    const filteredDocs = useMemo(() => {
        const q = search.toLowerCase();
        return documents.filter(
            (doc) =>
                (doc.documentTitle || "").toLowerCase().includes(q) ||
                (doc.category || "").toLowerCase().includes(q)
        );
    }, [documents, search]);

    // Sorting logic
    const sortedDocs = useMemo(() => {
        const sorted = [...filteredDocs];
        sorted.sort((a, b) => {
            const aValue = a[sortConfig.key] || "";
            const bValue = b[sortConfig.key] || "";
            if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
            return 0;
        });
        return sorted;
    }, [filteredDocs, sortConfig]);

    // Pagination logic
    const totalPages = Math.ceil(sortedDocs.length / itemsPerPage);
    const paginatedDocs = sortedDocs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleSort = (key) => {
        setSortConfig((prev) => {
            if (prev.key === key) {
                return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
            }
            return { key, direction: "asc" };
        });
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <div className="nav-left">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="40"
                        height="40"
                        fill="currentColor"
                        className="vault-logoo"
                    >
                        <path d="m21.95,5.551l-3.485-3.485C17.143.743,15.385.015,13.515.015h-4.515C6.727.015,4.737,1.55,4.163,3.747c-.14.534.18,1.081.714,1.221.538.137,1.082-.181,1.22-.715.345-1.317,1.539-2.238,2.903-2.238h4.515c.165,0,.323.032.485.047v4.953c0,1.654,1.346,3,3,3h4.951c.016.162.049.322.049.485v8.515c0,1.654-1.346,3-3,3h-10c-.69,0-1.338-.228-1.875-.657-.43-.343-1.059-.276-1.406.154-.345.432-.276,1.061.155,1.406.882.707,1.992,1.097,3.125,1.097h10c2.757,0,5-2.243,5-5v-8.515c0-1.869-.728-3.627-2.05-4.949Zm-4.95,2.464c-.551,0-1-.448-1-1V2.698c.376.217.735.466,1.05.781l3.485,3.485c.311.311.559.672.776,1.05h-4.312Zm-7,7.985h8c.552,0,1,.447,1,1s-.448,1-1,1h-8c-.552,0-1-.447-1-1s.448-1,1-1Zm-3,2.847v-4.75c.907-.734,1.5-1.842,1.5-3.097,0-2.206-1.794-4-4-4S.5,8.794.5,11c0,1.255.593,2.363,1.5,3.097v4.75c0,.623.791.89,1.169.395l1.331-1.743,1.331,1.743c.378.495,1.169.228,1.169-.395Zm-2.5-9.847c1.103,0,2,.897,2,2s-.897,2-2,2-2-.897-2-2,.897-2,2-2Zm6.5,5c-.552,0-1-.447-1-1s.448-1,1-1h7c.552,0,1,.447,1,1s-.448,1-1,1h-7Z" />
                    </svg>

                    <div className="brand">
                        <h2>Vault</h2>
                        <div className="brand-sub">Digital Vault</div>
                    </div>
                </div>

                <div className="nav-center">
                    <div className="search-wrap">
                        <input
                            type="search"
                            placeholder="Search files, titles, categories..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="big-search"
                        />
                        {search && (
                            <button className="clear-search" onClick={() => setSearch("")}>

                            </button>
                        )}
                    </div>
                </div>

                <div className="nav-right">
                    <button className="nav-btn" onClick={() => navigate("/dashboard")}>
                        Home
                    </button>
                    <button className="nav-btn" onClick={() => navigate("/about")}>
                        About Us
                    </button>
                    <button className="nav-btn" onClick={() => navigate("/contact")}>
                        Contact
                    </button>
                    <button className="logout-btn" onClick={onLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            {/* Welcome Card */}
            <div className={`cards-container ${search ? "cards-hidden" : ""}`}>
                <WelcomeCard isSearching={!!search} />
                <div className="action-cards"><div className="quote-container">
                    <h3 className="quote-line line1">“Upload. Organize. Relax. The vault’s got it handled.”</h3>
                    <h4 className="quote-line line2">*Hover around to find the magic ✨</h4>
                </div>

                    <div className="bin-card">
                        {/* Bin Image */}
                        <img
                            src={require("../assests/bag.png")}
                            alt="Files Bin"
                            className="bin-image"
                        />

                        {/* Manage Files */}
                        <div
                            className="bin-item manage"
                            onClick={() => navigate("/manage-files")}
                        >
                            <img
                                src={require("../assests/manage.png")}
                                alt="Manage Files"
                            />
                        </div>

                        {/* Upload Files */}
                        <div
                            className="bin-item upload"
                            onClick={() => navigate("/upload")}
                        >
                            <img
                                src={require("../assests/upload.png")}
                                alt="Upload Files"
                            />
                        </div>
                    </div>
                </div>
            </div>



            {/* Files Table */}
            <div className="table-section">
                <h3>{search ? `Search Results for "${search}"` : "All Files"}</h3>

                {paginatedDocs.length > 0 ? (
                    <>
                        <table className="styled-table">
                            <thead>
                                <tr>
                                    <th onClick={() => handleSort("documentTitle")} style={{ cursor: "pointer" }}>
                                        Title {sortConfig.key === "documentTitle" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
                                    </th>
                                    <th onClick={() => handleSort("category")} style={{ cursor: "pointer" }}>
                                        Category {sortConfig.key === "category" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
                                    </th>
                                    <th onClick={() => handleSort("uploadDate")} style={{ cursor: "pointer" }}>
                                        Uploaded On {sortConfig.key === "uploadDate" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedDocs.map((doc) => (
                                    <tr key={doc._id}>
                                        <td>{doc.documentTitle}</td>
                                        <td>{doc.category}</td>
                                        <td>{new Date(doc.uploadDate).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="pagination-controls">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => p - 1)}
                            >
                                Previous
                            </button>
                            <span>
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((p) => p + 1)}
                            >
                                Next
                            </button>
                        </div>
                    </>
                ) : (
                    <p className="no-files-text">
                        {search ? "No results found." : "No files found."}
                    </p>
                )}
            </div>

            <footer className="dashboard-footer">
                © 2025 Vault | Secure. Smart. Simple.
            </footer>
        </div>
    );
};

export default Dashboard;
