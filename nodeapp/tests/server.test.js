const mongoose = require('mongoose');
const Document = require('../models/Document');

describe('Document_Model_Validation', () => {
  test('backend_document_should_be_valid_with_correct_data', async () => {
    const validData = {
      documentTitle: 'Report',
      category: 'Finance',
      filePath: '/uploads/report.pdf',
    };
    const doc = new Document(validData);
    await expect(doc.validate()).resolves.toBeUndefined();
  });

  test('backend_document_should_throw_validation_error_without_required_fields', async () => {
    const invalidData = {};
    const doc = new Document(invalidData);
    await expect(doc.validate()).rejects.toThrow();
  });

  test('backend_document_should_set_default_uploadDate', async () => {
    const validData = {
      documentTitle: 'Invoice',
      category: 'Billing',
      filePath: '/uploads/invoice.pdf',
    };
    const doc = new Document(validData);
    await doc.validate();
    expect(doc.uploadDate).toBeDefined();
  });

  test('backend_document_should_fail_if_documentTitle_is_empty_string', async () => {
    const invalidData = {
      documentTitle: '',
      category: 'Finance',
      filePath: '/uploads/file.pdf',
    };
    const doc = new Document(invalidData);
    await expect(doc.validate()).rejects.toThrow();
  });

  test('backend_document_should_fail_if_filePath_is_missing', async () => {
    const invalidData = {
      documentTitle: 'Report',
      category: 'Finance',
    };
    const doc = new Document(invalidData);
    await expect(doc.validate()).rejects.toThrow();
  });

  test('backend_document_should_allow_extra_unexpected_fields_but_not_store_them', async () => {
    const validData = {
      documentTitle: 'Contract',
      category: 'Legal',
      filePath: '/uploads/contract.pdf',
      randomField: 'ignore me',
    };
    const doc = new Document(validData);
    await doc.validate();
    expect(doc.randomField).toBeUndefined(); // should be ignored
  });

  test('backend_document_should_store_uploadDate_as_a_valid_date', async () => {
    const validData = {
      documentTitle: 'Schedule',
      category: 'Planning',
      filePath: '/uploads/schedule.pdf',
    };
    const doc = new Document(validData);
    await doc.validate();
    expect(doc.uploadDate).toBeInstanceOf(Date);
  });

  test('backend_document_should_fail_if_category_is_null', async () => {
    const invalidData = {
      documentTitle: 'Budget',
      category: null,
      filePath: '/uploads/budget.pdf',
    };
    const doc = new Document(invalidData);
    await expect(doc.validate()).rejects.toThrow();
  });

  test('backend_document_should_allow_long_titles_within_reasonable_limits', async () => {
    const validData = {
      documentTitle: 'A'.repeat(200),
      category: 'Research',
      filePath: '/uploads/research.pdf',
    };
    const doc = new Document(validData);
    await expect(doc.validate()).resolves.toBeUndefined();
  });

  test('backend_document_should_fail_if_filePath_is_empty_string', async () => {
    const invalidData = {
      documentTitle: 'Empty Path',
      category: 'Misc',
      filePath: '',
    };
    const doc = new Document(invalidData);
    await expect(doc.validate()).rejects.toThrow();
  });
});
