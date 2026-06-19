import { PencilLine, Trash2 } from "lucide-react";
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
import { formatCurrency, formatDate } from "@/lib/format";
import { InvoiceRecord, InvoiceStatus, UploadRecord } from "@/types/invoice";

type InvoiceTableProps = {
  invoices: InvoiceRecord[];
  uploads: UploadRecord[];
  onDelete: (invoice: InvoiceRecord) => void;
  onEdit: (invoice: InvoiceRecord) => void;
  onSetStatus: (invoice: InvoiceRecord, status: InvoiceStatus) => void;
};

const quickStatuses: InvoiceStatus[] = ["paid", "unpaid", "cancelled"];

export function InvoiceTable({
  invoices,
  uploads,
  onDelete,
  onEdit,
  onSetStatus,
}: InvoiceTableProps) {
  if (invoices.length === 0) {
    return (
      <EmptyState
        description="Try adjusting your filters or import a new workbook to populate this table."
        title="No invoices match the current filters"
      />
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox aria-label="Select all invoices" />
            </TableHead>
            <TableHead>Invoice No</TableHead>
            <TableHead>Customer Name</TableHead>
            <TableHead>Invoice Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Currency</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Source Upload</TableHead>
            <TableHead className="w-16 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => {
            const sourceUpload = uploads.find((upload) => upload.id === invoice.uploadId);

            return (
              <TableRow key={invoice.id}>
                <TableCell>
                  <Checkbox aria-label={`Select invoice ${invoice.invoiceNo}`} />
                </TableCell>
                <TableCell className="font-medium">{invoice.invoiceNo}</TableCell>
                <TableCell>{invoice.customerName}</TableCell>
                <TableCell>{formatDate(invoice.invoiceDate)}</TableCell>
                <TableCell>{formatDate(invoice.dueDate)}</TableCell>
                <TableCell>{formatCurrency(invoice.amount, invoice.currency)}</TableCell>
                <TableCell>{invoice.currency}</TableCell>
                <TableCell>
                  <StatusBadge status={invoice.status} />
                </TableCell>
                <TableCell>{sourceUpload?.fileName ?? "Deleted upload"}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuItem onClick={() => onEdit(invoice)}>
                      <PencilLine className="mr-2 h-4 w-4" />
                      Edit invoice
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {quickStatuses.map((status) => (
                      <DropdownMenuItem
                        key={`${invoice.id}_${status}`}
                        onClick={() => onSetStatus(invoice, status)}
                      >
                        Mark as {status}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onDelete(invoice)} tone="danger">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete invoice
                    </DropdownMenuItem>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
