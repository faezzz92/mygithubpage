import * as XLSX from "xlsx";
import { createId } from "@/lib/ids";
import { normalizeExcelRow } from "@/lib/excel/normalizeExcelRow";
import { validateInvoiceRow } from "@/lib/excel/validateInvoiceRow";
import { InvoiceRecord, UploadRecord } from "@/types/invoice";

export async function parseInvoiceExcel(file: File): Promise<{
  upload: UploadRecord;
  invoices: InvoiceRecord[];
}> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { cellDates: true });
  const sheetName = workbook.SheetNames[0];

  if (!sheetName) {
    throw new Error("No worksheet found in the uploaded file.");
  }

  const worksheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
    defval: "",
  });

  if (rows.length === 0) {
    throw new Error("The first worksheet is empty.");
  }

  const uploadId = createId("upload");
  const now = new Date().toISOString();
  const invoices: InvoiceRecord[] = [];
  const errors: UploadRecord["errors"] = [];

  rows.forEach((rawData, index) => {
    const normalized = normalizeExcelRow(rawData);
    const result = validateInvoiceRow(normalized);

    if (!result.value) {
      errors.push({
        rowNumber: index + 2,
        message: result.errors.join("; "),
        rawData,
      });
      return;
    }

    invoices.push({
      id: createId("invoice"),
      uploadId,
      invoiceNo: result.value.invoiceNo,
      customerName: result.value.customerName,
      invoiceDate: result.value.invoiceDate,
      dueDate: result.value.dueDate,
      amount: result.value.amount,
      currency: result.value.currency,
      status: result.value.status,
      notes: result.value.notes,
      createdAt: now,
      updatedAt: now,
      rawData,
    });
  });

  const validRows = invoices.length;
  const invalidRows = errors.length;

  return {
    upload: {
      id: uploadId,
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: now,
      updatedAt: now,
      status: invalidRows > 0 || validRows === 0 ? "has_errors" : "imported",
      totalRows: rows.length,
      validRows,
      invalidRows,
      invoiceIds: invoices.map((invoice) => invoice.id),
      errors,
    },
    invoices,
  };
}
