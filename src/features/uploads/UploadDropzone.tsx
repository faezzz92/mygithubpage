import { ChangeEvent, DragEvent, useRef, useState } from "react";
import { FileSpreadsheet, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { parseInvoiceExcel } from "@/lib/excel/parseInvoiceExcel";
import { useInvoiceStore } from "@/store/useInvoiceStore";

function isExcelFile(file: File) {
  return /\.xlsx?$/.test(file.name.toLowerCase());
}

export function UploadDropzone() {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const addUpload = useInvoiceStore((state) => state.addUpload);

  const handleFile = async (file: File) => {
    if (!isExcelFile(file)) {
      toast.error("Only .xlsx and .xls files are supported.");
      return;
    }

    setIsUploading(true);

    try {
      const parsed = await parseInvoiceExcel(file);
      addUpload(parsed.upload, parsed.invoices);

      if (parsed.upload.invalidRows > 0) {
        toast.warning("Some rows have errors and were skipped.");
      } else {
        toast.success("Excel imported successfully.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to parse the uploaded file.";
      toast.error(message);
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const onInputChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await handleFile(file);
    }
  };

  const onDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      await handleFile(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Excel File</CardTitle>
        <CardDescription>
          Parse the first worksheet only. Valid rows become invoices, invalid rows are preserved as
          upload errors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={`rounded-[28px] border border-dashed p-8 transition ${
            isDragging
              ? "border-[var(--brand)] bg-[var(--brand-soft)]"
              : "border-[var(--border-soft)] bg-slate-50/70"
          }`}
          onDragEnter={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setIsDragging(false);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={onDrop}
        >
          <div className="flex flex-col items-center text-center">
            <div className="rounded-3xl border border-[var(--border-soft)] bg-white/80 p-4 text-[var(--brand)]">
              {isUploading ? (
                <UploadCloud className="h-8 w-8 animate-pulse" />
              ) : (
                <FileSpreadsheet className="h-8 w-8" />
              )}
            </div>

            <p className="mt-4 text-lg font-semibold">
              {isUploading ? "Importing workbook..." : "Drag and drop an invoice workbook"}
            </p>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
              Accepted formats: <span className="font-semibold text-[var(--text-main)]">.xlsx</span>{" "}
              and <span className="font-semibold text-[var(--text-main)]">.xls</span>. Flexible
              column names are supported for invoice number, customer, dates, amount, status, and
              notes.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button disabled={isUploading} onClick={() => inputRef.current?.click()}>
                Browse files
              </Button>
              <Button disabled={isUploading} variant="outline" onClick={() => inputRef.current?.click()}>
                Re-import latest format
              </Button>
            </div>

            <input
              accept=".xlsx,.xls"
              className="hidden"
              onChange={onInputChange}
              ref={inputRef}
              type="file"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
