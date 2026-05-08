import axios from "axios";

const API_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Fetch all documents
export const getAllDocuments = async () => {
  try {
    const response = await api.get("/documents");
    return response.data;
  } catch (err) {
    console.error("API error fetching documents:", err);
    throw new Error("Failed to fetch documents from server");
  }
};

// Upload a new document
export const uploadDocument = async (title, category, file) => {
  const formData = new FormData();
  formData.append("documentTitle", title);
  formData.append("category", category);
  formData.append("file", file);

  try {
    const response = await api.post("/documents", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (err) {
    console.error("API error uploading document:", err);
    throw new Error("Failed to upload document");
  }
};

// Delete a document
export const deleteDocument = async (id) => {
  try {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
  } catch (err) {
    console.error("API error deleting document:", err);
    throw new Error("Failed to delete document");
  }
};

// Download a document
export const downloadDocument = async (id) => {
  try {
    const response = await api.get(`/documents/download/${id}`, {
      responseType: "blob",
    });
    return response.data;
  } catch (err) {
    console.error("API error downloading document:", err);
    throw new Error("Failed to download document");
  }
};
