import { format } from "date-fns";
import * as XLSX from "xlsx";
import { InvoiceStatus } from "@/types/invoice";
import { NormalizedInvoiceRow, validInvoiceStatuses } from "@/lib/excel/normalizeExcelRow";

export type ValidatedInvoiceRow = {
  invoiceNo: string;
  customerName: string;
  invoiceDate: string;
  dueDate?: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  notes?: string;
};

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : String(value ?? "").trim();
}

function parseExcelDate(value: unknown) {
  if (value === "" || value == null) {
    return undefined;
  }

  if (value instanceof Date) {
    return format(value, "yyyy-MM-dd");
  }

  if (typeof value === "number") {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (!parsed) {
      return undefined;
    }

    return format(
      new Date(parsed.y, parsed.m - 1, parsed.d, parsed.H, parsed.M, parsed.S),
      "yyyy-MM-dd",
    );
  }

  const normalized = asString(value);
  if (!normalized) {
    return undefined;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return normalized;
  }

  const parsedDate = new Date(normalized);
  if (Number.isNaN(parsedDate.getTime())) {
    return undefined;
  }

  return format(parsedDate, "yyyy-MM-dd");
}

function parseAmount(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }

  const normalized = asString(value).replace(/,/g, "");
  if (!normalized) {
    return undefined;
  }

  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : undefined;
}

export function validateInvoiceRow(row: NormalizedInvoiceRow) {
  const errors: string[] = [];
  const invoiceNo = asString(row.invoiceNo);
  const customerName = asString(row.customerName);
  const invoiceDate = parseExcelDate(row.invoiceDate);
  const dueDate = parseExcelDate(row.dueDate);
  const amount = parseAmount(row.amount);
  const currency = asString(row.currency) || "MYR";
  const rawStatus = asString(row.status).toLowerCase();
  const status = (rawStatus || "unpaid") as InvoiceStatus;
  const notes = asString(row.notes);

  if (!invoiceNo) {
    errors.push("Invoice number is required");
  }

  if (!customerName) {
    errors.push("Customer name is required");
  }

  if (!invoiceDate) {
    errors.push("Invoice date is required and must be valid");
  }

  if (amount == null) {
    errors.push("Amount is required and must be numeric");
  }

  if (!validInvoiceStatuses.includes(status)) {
    errors.push("Status must be unpaid, paid, overdue, or cancelled");
  }

  if (errors.length > 0 || !invoiceDate || amount == null) {
    return {
      errors,
    };
  }

  return {
    errors,
    value: {
      invoiceNo,
      customerName,
      invoiceDate,
      dueDate,
      amount,
      currency,
      status,
      notes: notes || undefined,
    } satisfies ValidatedInvoiceRow,
  };
}
