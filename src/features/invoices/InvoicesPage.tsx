import { useDeferredValue, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EditInvoiceDialog } from "@/features/invoices/EditInvoiceDialog";
import { InvoiceFilters } from "@/features/invoices/InvoiceFilters";
import { InvoiceTable } from "@/features/invoices/InvoiceTable";
import { useInvoiceStore } from "@/store/useInvoiceStore";
import { InvoiceRecord, InvoiceStatus } from "@/types/invoice";

export function InvoicesPage() {
  const uploads = useInvoiceStore((state) => state.uploads);
  const invoices = useInvoiceStore((state) => state.invoices);
  const updateInvoice = useInvoiceStore((state) => state.updateInvoice);
  const deleteInvoice = useInvoiceStore((state) => state.deleteInvoice);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [uploadFilter, setUploadFilter] = useState("all");
  const [editingInvoice, setEditingInvoice] = useState<InvoiceRecord>();
  const [deletingInvoice, setDeletingInvoice] = useState<InvoiceRecord>();

  const deferredSearchText = useDeferredValue(searchText);
  const normalizedSearch = deferredSearchText.trim().toLowerCase();

  const filteredInvoices = [...invoices]
    .filter((invoice) => {
      if (!normalizedSearch) {
        return true;
      }

      return (
        invoice.invoiceNo.toLowerCase().includes(normalizedSearch) ||
        invoice.customerName.toLowerCase().includes(normalizedSearch)
      );
    })
    .filter((invoice) => (statusFilter === "all" ? true : invoice.status === statusFilter))
    .filter((invoice) => (uploadFilter === "all" ? true : invoice.uploadId === uploadFilter))
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));

  const handleStatusChange = (invoice: InvoiceRecord, status: InvoiceStatus) => {
    updateInvoice(invoice.id, { status });
    toast.success(`Invoice marked as ${status}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        description="Search across imported invoices, update billing fields, and manage status directly from the table."
        title="Invoices"
      />

      <InvoiceFilters
        searchText={searchText}
        setSearchText={setSearchText}
        setStatusFilter={setStatusFilter}
        setUploadFilter={setUploadFilter}
        statusFilter={statusFilter}
        uploadFilter={uploadFilter}
        uploads={uploads}
      />

      <Card>
        <CardHeader>
          <CardTitle>Imported Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <InvoiceTable
            invoices={filteredInvoices}
            onDelete={setDeletingInvoice}
            onEdit={setEditingInvoice}
            onSetStatus={handleStatusChange}
            uploads={uploads}
          />
        </CardContent>
      </Card>

      {editingInvoice ? (
        <EditInvoiceDialog
          invoice={editingInvoice}
          key={editingInvoice.id}
          onOpenChange={(open) => {
            if (!open) {
              setEditingInvoice(undefined);
            }
          }}
          onSave={(patch) => {
            updateInvoice(editingInvoice.id, patch);
            toast.success("Invoice updated.");
          }}
          open
        />
      ) : null}

      <ConfirmDialog
        confirmLabel="Delete invoice"
        description="This removes the invoice and detaches it from the related upload record."
        onConfirm={() => {
          if (!deletingInvoice) {
            return;
          }

          deleteInvoice(deletingInvoice.id);
          toast.success("Invoice deleted.");
          setDeletingInvoice(undefined);
        }}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingInvoice(undefined);
          }
        }}
        open={Boolean(deletingInvoice)}
        title="Delete invoice?"
        tone="destructive"
      />
    </div>
  );
}
