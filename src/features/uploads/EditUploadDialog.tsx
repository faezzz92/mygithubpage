import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { UploadRecord, UploadStatus } from "@/types/invoice";

type EditUploadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (status: UploadStatus) => void;
  upload?: UploadRecord;
};

const statuses: UploadStatus[] = ["pending", "imported", "has_errors", "archived"];

export function EditUploadDialog({
  open,
  onOpenChange,
  onSave,
  upload,
}: EditUploadDialogProps) {
  const [status, setStatus] = useState<UploadStatus>(upload?.status ?? "pending");

  if (!upload) {
    return null;
  }

  return (
    <Dialog
      description="Update the saved status for this upload record."
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(status);
              onOpenChange(false);
            }}
          >
            Save changes
          </Button>
        </div>
      }
      onOpenChange={onOpenChange}
      open={open}
      title="Edit Upload Status"
    >
      <div className="space-y-4">
        <div>
          <Label htmlFor="upload-status">Upload status</Label>
          <Select
            id="upload-status"
            onChange={(event) => setStatus(event.target.value as UploadStatus)}
            value={status}
          >
            {statuses.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </Dialog>
  );
}
