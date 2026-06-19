import { Eye, PencilLine, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import { UploadRecord } from "@/types/invoice";

type UploadHistoryTableProps = {
  uploads: UploadRecord[];
  onDelete: (upload: UploadRecord) => void;
  onEdit: (upload: UploadRecord) => void;
  onView: (upload: UploadRecord) => void;
};

export function UploadHistoryTable({
  uploads,
  onDelete,
  onEdit,
  onView,
}: UploadHistoryTableProps) {
  if (uploads.length === 0) {
    return (
      <EmptyState
        description="Once you import files, upload metadata and row-level validation results will appear here."
        title="No upload history yet"
      />
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox aria-label="Select all uploads" />
            </TableHead>
            <TableHead>File Name</TableHead>
            <TableHead>Uploaded At</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Total Rows</TableHead>
            <TableHead>Valid Rows</TableHead>
            <TableHead>Invalid Rows</TableHead>
            <TableHead className="w-16 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {uploads.map((upload) => (
            <TableRow key={upload.id}>
              <TableCell>
                <Checkbox aria-label={`Select upload ${upload.fileName}`} />
              </TableCell>
              <TableCell className="font-medium">{upload.fileName}</TableCell>
              <TableCell>{formatDateTime(upload.uploadedAt)}</TableCell>
              <TableCell>
                <StatusBadge status={upload.status} />
              </TableCell>
              <TableCell>{upload.totalRows}</TableCell>
              <TableCell>{upload.validRows}</TableCell>
              <TableCell>{upload.invalidRows}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuItem onClick={() => onView(upload)}>
                    <Eye className="mr-2 h-4 w-4" />
                    View details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(upload)}>
                    <PencilLine className="mr-2 h-4 w-4" />
                    Edit status
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onDelete(upload)} tone="danger">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete upload
                  </DropdownMenuItem>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
