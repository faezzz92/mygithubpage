import { InvoiceStatus } from "@/types/invoice";

export type NormalizedInvoiceRow = {
  invoiceNo: unknown;
  customerName: unknown;
  invoiceDate: unknown;
  dueDate: unknown;
  amount: unknown;
  currency: unknown;
  status: unknown;
  notes: unknown;
  rawData: Record<string, unknown>;
};

const headerMap: Record<string, keyof Omit<NormalizedInvoiceRow, "rawData">> = {
  amount: "amount",
  currency: "currency",
  customer: "customerName",
  customername: "customerName",
  customer_name: "customerName",
  date: "invoiceDate",
  duedate: "dueDate",
  due_date: "dueDate",
  invoice_date: "invoiceDate",
  invoicedate: "invoiceDate",
  invoiceid: "invoiceNo",
  invoiceno: "invoiceNo",
  invoicenumber: "invoiceNo",
  invoice_no: "invoiceNo",
  name: "customerName",
  notes: "notes",
  remark: "notes",
  remarks: "notes",
  status: "status",
  total: "amount",
  totalamount: "amount",
  total_amount: "amount",
};

function normalizeHeader(header: string) {
  return header.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function sanitizeValue(value: unknown) {
  return typeof value === "string" ? value.trim() : value;
}

export function normalizeExcelRow(rawData: Record<string, unknown>): NormalizedInvoiceRow {
  const normalized: NormalizedInvoiceRow = {
    invoiceNo: "",
    customerName: "",
    invoiceDate: "",
    dueDate: "",
    amount: "",
    currency: "",
    status: "",
    notes: "",
    rawData,
  };

  Object.entries(rawData).forEach(([header, value]) => {
    const targetField = headerMap[normalizeHeader(header)];
    if (targetField) {
      normalized[targetField] = sanitizeValue(value);
    }
  });

  return normalized;
}

export const validInvoiceStatuses: InvoiceStatus[] = [
  "unpaid",
  "paid",
  "overdue",
  "cancelled",
];
