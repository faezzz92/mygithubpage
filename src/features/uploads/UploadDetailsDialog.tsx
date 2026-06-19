import { Alert } from "@/components/ui/alert";
import { Dialog } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatDateTime } from "@/lib/format";
import { UploadRecord } from "@/types/invoice";

type UploadDetailsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  upload?: UploadRecord;
};

export function UploadDetailsDialog({
  open,
  onOpenChange,
  upload,
}: UploadDetailsDialogProps) {
  if (!upload) {
    return null;
  }

  return (
    <Dialog
      description="Review upload metadata and any skipped invoice rows."
      onOpenChange={onOpenChange}
      open={open}
      size="lg"
      title={upload.fileName}
    >
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Alert>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Uploaded At
            </p>
            <p className="mt-2 font-semibold">{formatDateTime(upload.uploadedAt)}</p>
          </Alert>
          <Alert>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Status</p>
            <p className="mt-2 font-semibold">{upload.status}</p>
          </Alert>
          <Alert>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Rows</p>
            <p className="mt-2 font-semibold">
              {upload.validRows} valid / {upload.invalidRows} invalid
            </p>
          </Alert>
          <Alert>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              File Size
            </p>
            <p className="mt-2 font-semibold">{(upload.fileSize / 1024).toFixed(1)} KB</p>
          </Alert>
        </div>

        <Separator />

        <div>
          <h4 className="text-base font-semibold">Invalid row errors</h4>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Rows that failed validation were skipped and captured here.
          </p>
        </div>

        {upload.errors.length === 0 ? (
          <Alert className="bg-[#f0fdf4] text-[#166534]">
            All rows imported successfully. No validation issues were detected.
          </Alert>
        ) : (
          <div className="space-y-3">
            {upload.errors.map((error) => (
              <div
                key={`${upload.id}_${error.rowNumber}`}
                className="rounded-2xl border border-[var(--border-soft)] bg-slate-50 p-4"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <p className="font-semibold">Row {error.rowNumber}</p>
                  <p className="text-sm text-[#92400e]">{error.message}</p>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-100">
                  {JSON.stringify(error.rawData, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </Dialog>
  );
}
