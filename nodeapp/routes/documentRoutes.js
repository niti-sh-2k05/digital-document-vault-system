const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Document = require("../models/Document");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Get all documents
router.get("/documents", async (req, res) => {
  try {
    const documents = await Document.find();
    res.json(documents);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch documents" });
  }
});

// Upload document
router.post("/documents", upload.single("file"), async (req, res) => {
  try {
    const { documentTitle, category } = req.body;
    const filePath = req.file.path;

    const newDoc = new Document({ documentTitle, category, filePath });
    await newDoc.save();

    res.json({ message: "Document uploaded successfully", doc: newDoc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to upload document" });
  }
});

// Delete document
router.delete("/documents/:id", async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.id);
    res.json({ message: "Document deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete document" });
  }
});

//Download document
router.get("/documents/download/:id", async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);

    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    const filePath = path.resolve(doc.filePath);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found on server" });
    }

    console.log("Downloading document:", { id: doc._id, title: doc.documentTitle, filePath });

    res.download(filePath, doc.documentTitle, (err) => {
      if (err) {
        console.error("Error sending file:", err);
        res.status(500).json({ message: "Error downloading document" });
      }
    });
  } catch (err) {
    console.error("Download route error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
