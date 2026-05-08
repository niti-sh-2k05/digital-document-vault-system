import React from "react";
import { deleteDocument, downloadDocument } from "../api";
import MyIcon2 from "../assests/mydocumentimg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DocumentList = ({ documents, onDelete }) => {
  const handleDelete = async (id) => {
    if (!id) {
      toast.error("Invalid document ID", { autoClose: 3000 });
      return;
    }

    try {
      await deleteDocument(id);
      onDelete();
      toast.success("Document deleted successfully!", { autoClose: 3000 });
    } catch (err) {
      console.error("Error deleting document:", err);
      toast.error("Failed to delete document", { autoClose: 3000 });
    }
  };

  const handleDownload = async (id) => {
    if (!id) {
      toast.error("Invalid document ID", { autoClose: 3000 });
      return;
    }

    try {
      const blob = await downloadDocument(id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "document_" + id);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.info("Download started!", { autoClose: 3000 });
    } catch (err) {
      console.error("Error downloading document:", err);
      toast.error("Failed to download document", { autoClose: 3000 });
    }
  };

  if (!documents || documents.length === 0)
    return <p style={{ color: "darkblue", textAlign: "center" }}>No documents available.</p>;

  return (
    <div
      className="document-list"
      style={{
        color: "black",
        backgroundColor: "#f7faff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        animation: "fadeIn 0.6s ease-in-out",
        margin: "20px auto",
        width: "90%",
        maxWidth: "800px",
      }}
    >
      <style>
        {`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .styled-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          font-size: 1rem;
          color: black;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 255, 0.1);
        }

        .styled-table th {
          background-color: #007bff;
          color: white;
          text-align: left;
          padding: 12px;
        }

        .styled-table td {
          padding: 10px 12px;
          border-bottom: 1px solid #e0e0e0;
        }

        .styled-table tr:hover {
          background-color: #f0f7ff;
          transition: background 0.3s ease;
        }

        .download-btn, .delete-btn {
          margin-right: 10px;
          padding: 6px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .download-btn {
          background-color: #007bff;
          color: white;
        }

        .download-btn:hover {
          background-color: #0056b3;
        }

        .delete-btn {
          background-color: #e74c3c;
          color: white;
        }

        .delete-btn:hover {
          background-color: #c0392b;
        }
      `}
      </style>

      <h2 className="app" style={{ borderBottom: "3px solid #007bff", paddingBottom: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <MyIcon2 size={40} />
          <h1 style={{ margin: 0, fontSize: "1.6rem", color: "#003366" }}>Stored Documents</h1>
        </div>
      </h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Uploaded On</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id || doc._id}>
              <td>{doc.documentTitle}</td>
              <td>{doc.category}</td>
              <td>{new Date(doc.uploadDate).toLocaleString()}</td>
              <td>
                <button className="download-btn" onClick={() => handleDownload(doc.id || doc._id)}>
                  Download
                </button>
                <button className="delete-btn" onClick={() => handleDelete(doc.id || doc._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>


      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default DocumentList;
