
const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  documentTitle: {
    type: String,
    required: [true, 'Document title is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
  },
  filePath: {
    type: String,
    required: [true, 'File path is required'],
    trim: true,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Document', documentSchema);
