import { CircleDollarSign, FileText, FolderUp, WalletCards } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

type DashboardStatsProps = {
  totalInvoices: number;
  totalUploads: number;
  paidInvoices: number;
  unpaidInvoices: number;
  totalAmount: number;
};

const stats = [
  {
    key: "totalInvoices",
    label: "Total Invoices",
    icon: FileText,
    accent: "bg-[#ece7ff] text-[#5b3fd6]",
  },
  {
    key: "totalUploads",
    label: "Total Uploads",
    icon: FolderUp,
    accent: "bg-[#f3e8f5] text-[var(--brand)]",
  },
  {
    key: "paidInvoices",
    label: "Paid Invoices",
    icon: WalletCards,
    accent: "bg-[#dcfce7] text-[#166534]",
  },
  {
    key: "unpaidInvoices",
    label: "Unpaid Invoices",
    icon: CircleDollarSign,
    accent: "bg-[#fff1d6] text-[#b45309]",
  },
];

export function DashboardStats({
  totalInvoices,
  totalUploads,
  paidInvoices,
  unpaidInvoices,
  totalAmount,
}: DashboardStatsProps) {
  const values = {
    paidInvoices,
    totalInvoices,
    totalUploads,
    unpaidInvoices,
  };

  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.key}>
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
                <p className="mt-2 text-3xl font-semibold">
                  {values[stat.key as keyof typeof values]}
                </p>
              </div>
              <div className={`rounded-2xl p-3 ${stat.accent}`}>
                <Icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}

      <Card className="overflow-hidden xl:col-span-1">
        <CardContent className="relative h-full p-5">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[radial-gradient(circle,_rgba(94,27,104,0.16),_transparent_68%)]" />
          <p className="text-sm text-[var(--text-muted)]">Total Invoice Amount</p>
          <p className="mt-2 text-2xl font-semibold">{formatCurrency(totalAmount)}</p>
          <p className="mt-3 text-sm text-[var(--brand-muted)]">
            Based on every imported invoice across all uploads.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
