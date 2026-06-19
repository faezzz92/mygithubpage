import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadDropzone } from "@/features/uploads/UploadDropzone";
import { EditUploadDialog } from "@/features/uploads/EditUploadDialog";
import { UploadDetailsDialog } from "@/features/uploads/UploadDetailsDialog";
import { UploadHistoryTable } from "@/features/uploads/UploadHistoryTable";
import { useInvoiceStore } from "@/store/useInvoiceStore";
import { UploadRecord, UploadStatus } from "@/types/invoice";

export function UploadsPage() {
  const uploads = useInvoiceStore((state) => state.uploads);
  const updateUpload = useInvoiceStore((state) => state.updateUpload);
  const deleteUpload = useInvoiceStore((state) => state.deleteUpload);
  const clearAllData = useInvoiceStore((state) => state.clearAllData);

  const [detailsUpload, setDetailsUpload] = useState<UploadRecord>();
  const [editingUpload, setEditingUpload] = useState<UploadRecord>();
  const [deletingUpload, setDeletingUpload] = useState<UploadRecord>();
  const [resetOpen, setResetOpen] = useState(false);

  const sortedUploads = [...uploads].sort((left, right) =>
    right.uploadedAt.localeCompare(left.uploadedAt),
  );

  const handleStatusSave = (status: UploadStatus) => {
    if (!editingUpload) {
      return;
    }

    updateUpload(editingUpload.id, { status });
    toast.success("Upload status updated.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        action={
          <Button variant="outline" onClick={() => setResetOpen(true)}>
            Clear all data
          </Button>
        }
        description="Upload Excel files, inspect row-level validation issues, and manage import history."
        title="Uploads"
      />

      <UploadDropzone />

      <Card>
        <CardHeader>
          <CardTitle>Upload History</CardTitle>
        </CardHeader>
        <CardContent>
          <UploadHistoryTable
            onDelete={setDeletingUpload}
            onEdit={setEditingUpload}
            onView={setDetailsUpload}
            uploads={sortedUploads}
          />
        </CardContent>
      </Card>

      <UploadDetailsDialog
        onOpenChange={(open) => {
          if (!open) {
            setDetailsUpload(undefined);
          }
        }}
        open={Boolean(detailsUpload)}
        upload={detailsUpload}
      />

      {editingUpload ? (
        <EditUploadDialog
          key={editingUpload.id}
          onOpenChange={(open) => {
            if (!open) {
              setEditingUpload(undefined);
            }
          }}
          onSave={handleStatusSave}
          open
          upload={editingUpload}
        />
      ) : null}

      <ConfirmDialog
        confirmLabel="Delete upload"
        description="Deleting this upload will also delete all invoices imported from it."
        onConfirm={() => {
          if (!deletingUpload) {
            return;
          }

          deleteUpload(deletingUpload.id);
          toast.success("Upload deleted.");
          setDeletingUpload(undefined);
        }}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingUpload(undefined);
          }
        }}
        open={Boolean(deletingUpload)}
        title="Delete upload?"
        tone="destructive"
      />

      <ConfirmDialog
        confirmLabel="Clear everything"
        description="This clears all persisted uploads and invoices from localStorage for testing."
        onConfirm={() => {
          clearAllData();
          toast.success("All persisted data cleared.");
        }}
        onOpenChange={setResetOpen}
        open={resetOpen}
        title="Reset local data?"
        tone="destructive"
      />
    </div>
  );
}
