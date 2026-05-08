import React, { useState, useRef } from "react";
import { uploadDocument } from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DocumentUploadForm = ({ onUpload }) => {
  const [documentTitle, setDocumentTitle] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!documentTitle || !category || !file) {
      toast.error("Please fill all fields and select a file", { autoClose: 3000 });
      return;
    }

    try {
      await Promise.resolve(uploadDocument(documentTitle, category, file));
      if (onUpload) onUpload();
      toast.success("Document uploaded successfully!", { autoClose: 3000 });

      setDocumentTitle("");
      setCategory("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Error uploading document:", err);
      toast.error("Failed to upload document", { autoClose: 3000 });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="upload-form"
      style={{
        backgroundColor: "#f0f7ff",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        maxWidth: "500px",
        margin: "20px auto",
        animation: "fadeIn 0.6s ease-in-out",
      }}
    >
      <style>
        {`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .input-group {
          margin-bottom: 15px;
        }

        label {
          display: block;
          font-weight: 600;
          margin-bottom: 6px;
          color: #003366;
        }

        input[type="text"], input[type="file"] {
          width: 100%;
          padding: 10px;
          border: 1px solid #bcd0ff;
          border-radius: 6px;
          outline: none;
          transition: border 0.3s;
        }

        input:focus {
          border-color: #007bff;
          box-shadow: 0 0 5px rgba(0,123,255,0.2);
        }

        .upload-btn {
          background-color: #007bff;
          color: white;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          width: 100%;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .upload-btn:hover {
          background-color: #0056b3;
        }
      `}
      </style>

      <h2 style={{ color: "#003366", textAlign: "center", marginBottom: "20px" }}>
        Upload New Document
      </h2>

      <div className="input-group">
        <label>Document Title</label>
        <input
          type="text"
          placeholder="Document Title"
          value={documentTitle}
          onChange={(e) => setDocumentTitle(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Category</label>
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Select File</label>
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>

      <button type="submit" className="upload-btn">Upload</button>


      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </form>
  );
};

export default DocumentUploadForm;
