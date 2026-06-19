export type UploadStatus =
  | "pending"
  | "imported"
  | "has_errors"
  | "archived";

export type InvoiceStatus =
  | "unpaid"
  | "paid"
  | "overdue"
  | "cancelled";

export type UploadRowError = {
  rowNumber: number;
  message: string;
  rawData: Record<string, unknown>;
};

export type UploadRecord = {
  id: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  updatedAt: string;
  status: UploadStatus;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  invoiceIds: string[];
  errors: UploadRowError[];
};

export type InvoiceRecord = {
  id: string;
  uploadId: string;
  invoiceNo: string;
  customerName: string;
  invoiceDate: string;
  dueDate?: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  rawData?: Record<string, unknown>;
};
