import { PageHeader } from "@/components/layout/PageHeader";
import { DashboardStats } from "@/features/dashboard/DashboardStats";
import { RecentInvoices } from "@/features/dashboard/RecentInvoices";
import { RecentUploads } from "@/features/dashboard/RecentUploads";
import { useInvoiceStore } from "@/store/useInvoiceStore";

export function DashboardPage() {
  const uploads = useInvoiceStore((state) => state.uploads);
  const invoices = useInvoiceStore((state) => state.invoices);

  const totalInvoices = invoices.length;
  const totalUploads = uploads.length;
  const paidInvoices = invoices.filter((invoice) => invoice.status === "paid").length;
  const unpaidInvoices = invoices.filter((invoice) => invoice.status === "unpaid").length;
  const totalAmount = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Track overall invoice volume, recent uploads, and payment status at a glance."
        title="Dashboard"
      />

      <DashboardStats
        paidInvoices={paidInvoices}
        totalAmount={totalAmount}
        totalInvoices={totalInvoices}
        totalUploads={totalUploads}
        unpaidInvoices={unpaidInvoices}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <RecentUploads uploads={uploads} />
        <RecentInvoices invoices={invoices} />
      </div>
    </div>
  );
}
