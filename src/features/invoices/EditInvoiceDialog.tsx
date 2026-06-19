import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { InvoiceRecord, InvoiceStatus } from "@/types/invoice";

type InvoiceFormState = {
  amount: string;
  currency: string;
  customerName: string;
  dueDate: string;
  invoiceDate: string;
  invoiceNo: string;
  notes: string;
  status: InvoiceStatus;
};

type EditInvoiceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (patch: Partial<InvoiceRecord>) => void;
  invoice?: InvoiceRecord;
};

const statuses: InvoiceStatus[] = ["unpaid", "paid", "overdue", "cancelled"];

function toFormState(invoice: InvoiceRecord): InvoiceFormState {
  return {
    amount: String(invoice.amount),
    currency: invoice.currency,
    customerName: invoice.customerName,
    dueDate: invoice.dueDate ?? "",
    invoiceDate: invoice.invoiceDate,
    invoiceNo: invoice.invoiceNo,
    notes: invoice.notes ?? "",
    status: invoice.status,
  };
}

export function EditInvoiceDialog({
  open,
  onOpenChange,
  onSave,
  invoice,
}: EditInvoiceDialogProps) {
  const [form, setForm] = useState<InvoiceFormState>(
    invoice
      ? toFormState(invoice)
      : {
          amount: "",
          currency: "MYR",
          customerName: "",
          dueDate: "",
          invoiceDate: "",
          invoiceNo: "",
          notes: "",
          status: "unpaid",
        },
  );

  if (!invoice) {
    return null;
  }

  return (
    <Dialog
      description="Update invoice fields stored in the browser."
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              const amount = Number(form.amount);
              if (!form.invoiceNo || !form.customerName || !form.invoiceDate || !Number.isFinite(amount)) {
                toast.error("Invoice number, customer, invoice date, and numeric amount are required.");
                return;
              }

              onSave({
                amount,
                currency: form.currency || "MYR",
                customerName: form.customerName.trim(),
                dueDate: form.dueDate || undefined,
                invoiceDate: form.invoiceDate,
                invoiceNo: form.invoiceNo.trim(),
                notes: form.notes.trim() || undefined,
                status: form.status,
              });
              onOpenChange(false);
            }}
          >
            Save invoice
          </Button>
        </div>
      }
      onOpenChange={onOpenChange}
      open={open}
      size="lg"
      title="Edit Invoice"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="invoice-no">Invoice No</Label>
          <Input
            id="invoice-no"
            onChange={(event) => setForm((current) => ({ ...current, invoiceNo: event.target.value }))}
            value={form.invoiceNo}
          />
        </div>
        <div>
          <Label htmlFor="customer-name">Customer Name</Label>
          <Input
            id="customer-name"
            onChange={(event) =>
              setForm((current) => ({ ...current, customerName: event.target.value }))
            }
            value={form.customerName}
          />
        </div>
        <div>
          <Label htmlFor="invoice-date">Invoice Date</Label>
          <Input
            id="invoice-date"
            onChange={(event) =>
              setForm((current) => ({ ...current, invoiceDate: event.target.value }))
            }
            type="date"
            value={form.invoiceDate}
          />
        </div>
        <div>
          <Label htmlFor="due-date">Due Date</Label>
          <Input
            id="due-date"
            onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))}
            type="date"
            value={form.dueDate}
          />
        </div>
        <div>
          <Label htmlFor="amount">Amount</Label>
          <Input
            id="amount"
            min="0"
            onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))}
            step="0.01"
            type="number"
            value={form.amount}
          />
        </div>
        <div>
          <Label htmlFor="currency">Currency</Label>
          <Input
            id="currency"
            onChange={(event) => setForm((current) => ({ ...current, currency: event.target.value }))}
            value={form.currency}
          />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Select
            id="status"
            onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as InvoiceStatus }))}
            value={form.status}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
            value={form.notes}
          />
        </div>
      </div>
    </Dialog>
  );
}
