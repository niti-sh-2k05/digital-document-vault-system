const Document = require('../models/Document');
const fs = require('fs');
const path = require('path');

exports.uploadDocument = async (req, res) => {
  try {
    if (!req.file || !req.body.documentTitle || !req.body.category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const doc = await Document.create({
      documentTitle: req.body.documentTitle,
      category: req.body.category,
      filePath: req.file.path,
    });

    res.status(200).json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllDocuments = async (req, res) => {
  try {
    const docs = await Document.find({});
    res.status(200).json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.downloadDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found' });

    const filePath = path.resolve(doc.filePath);
    res.download(filePath);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found' });

    
    if (fs.existsSync(doc.filePath)) fs.unlinkSync(doc.filePath);

    await Document.deleteOne({ _id: req.params.id });

    res.status(200).json({ message: 'Document deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
