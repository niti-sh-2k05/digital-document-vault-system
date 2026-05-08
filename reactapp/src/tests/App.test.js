// src/components/__tests__/DocumentComponents.test.js
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DocumentUploadForm from "../components/DocumentUploadForm";
import DocumentList from "../components/DocumentList";
import { uploadDocument, deleteDocument, downloadDocument } from "../api";

jest.mock("../api");

// ---------------- DocumentUploadForm Tests ----------------
describe("DocumentUploadForm Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders input fields and upload button", () => {
    render(<DocumentUploadForm onUpload={jest.fn()} />);
    expect(screen.getByPlaceholderText("Document Title")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Category")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /upload/i })).toBeInTheDocument();
  });

  test("shows alert if fields are empty and submit is clicked", () => {
    window.alert = jest.fn();
    render(<DocumentUploadForm onUpload={jest.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: /upload/i }));

    expect(window.alert).toHaveBeenCalledWith(
      "Please fill all fields and select a file"
    );
  });

  test("calls uploadDocument and onUpload on successful submit", async () => {
    const onUploadMock = jest.fn();
    uploadDocument.mockResolvedValue({});

    const { container } = render(
      <DocumentUploadForm onUpload={onUploadMock} />
    );

    fireEvent.change(screen.getByPlaceholderText("Document Title"), {
      target: { value: "Test Doc" },
    });
    fireEvent.change(screen.getByPlaceholderText("Category"), {
      target: { value: "Reports" },
    });

    const file = new File(["dummy content"], "test.pdf", {
      type: "application/pdf",
    });
    const fileInput = container.querySelector('input[type="file"]');
    fireEvent.change(fileInput, { target: { files: [file] } });

    fireEvent.click(screen.getByRole("button", { name: /upload/i }));

    await waitFor(() => {
      expect(uploadDocument).toHaveBeenCalledWith("Test Doc", "Reports", file);
      expect(onUploadMock).toHaveBeenCalled();
    });
  });

  test("handles uploadDocument error gracefully", async () => {
    console.error = jest.fn();
    uploadDocument.mockRejectedValue(new Error("Upload failed"));

    const { container } = render(<DocumentUploadForm onUpload={jest.fn()} />);

    fireEvent.change(screen.getByPlaceholderText("Document Title"), {
      target: { value: "Test Doc" },
    });
    fireEvent.change(screen.getByPlaceholderText("Category"), {
      target: { value: "Reports" },
    });

    const file = new File(["dummy content"], "test.pdf", {
      type: "application/pdf",
    });
    const fileInput = container.querySelector('input[type="file"]');
    fireEvent.change(fileInput, { target: { files: [file] } });

    fireEvent.click(screen.getByRole("button", { name: /upload/i }));

    await waitFor(() => {
      expect(uploadDocument).toHaveBeenCalled();
      expect(console.error).toHaveBeenCalledWith(
        "Error uploading document:",
        expect.any(Error)
      );
    });
  });
});

// ---------------- DocumentList Tests ----------------
describe("DocumentList Component", () => {
  const mockDocuments = [
    {
      id: 1,
      documentTitle: "Doc One",
      category: "Category A",
      uploadDate: "2023-10-01",
    },
    {
      id: 2,
      documentTitle: "Doc Two",
      category: "Category B",
      uploadDate: "2023-10-02",
    },
  ];

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders document list with titles and categories", () => {
    render(<DocumentList documents={mockDocuments} onDelete={jest.fn()} />);
    expect(screen.getByText("Doc One")).toBeInTheDocument();
    expect(screen.getByText("Category A")).toBeInTheDocument();
    expect(screen.getByText("Doc Two")).toBeInTheDocument();
    expect(screen.getByText("Category B")).toBeInTheDocument();
  });

  test("calls deleteDocument and onDelete when Delete button is clicked", async () => {
    const onDeleteMock = jest.fn();
    deleteDocument.mockResolvedValue({});

    render(<DocumentList documents={mockDocuments} onDelete={onDeleteMock} />);

    fireEvent.click(screen.getAllByText("Delete")[0]);

    await waitFor(() => {
      expect(deleteDocument).toHaveBeenCalledWith(1);
      expect(onDeleteMock).toHaveBeenCalled();
    });
  });

  test("calls downloadDocument when Download button is clicked", async () => {
    const blob = new Blob(["test file"]);
    downloadDocument.mockResolvedValue({ data: blob });

    render(<DocumentList documents={mockDocuments} onDelete={jest.fn()} />);

    fireEvent.click(screen.getAllByText("Download")[0]);

    await waitFor(() => {
      expect(downloadDocument).toHaveBeenCalledWith(1);
    });
  });

  test("renders correct number of rows in the table", () => {
    render(<DocumentList documents={mockDocuments} onDelete={jest.fn()} />);
    const rows = screen.getAllByRole("row");
    // 1 header row + 2 data rows
    expect(rows).toHaveLength(3);
  });
});
