import { Badge } from "@/components/ui/badge";
import { formatStatusLabel } from "@/lib/format";
import { InvoiceStatus, UploadStatus } from "@/types/invoice";

const badgeClasses: Record<InvoiceStatus | UploadStatus, string> = {
  archived: "bg-slate-100 text-slate-700",
  cancelled: "bg-[var(--danger-soft)] text-[var(--danger-text)]",
  has_errors: "bg-[var(--warning-soft)] text-[var(--warning-text)]",
  imported: "bg-[var(--success-soft)] text-[var(--success-text)]",
  overdue: "bg-[#ffe4e6] text-[#9f1239]",
  paid: "bg-[var(--success-soft)] text-[var(--success-text)]",
  pending: "bg-[#ede9fe] text-[#6d28d9]",
  unpaid: "bg-[var(--brand-soft)] text-[var(--brand)]",
};

type StatusBadgeProps = {
  status: InvoiceStatus | UploadStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge className={badgeClasses[status]}>{formatStatusLabel(status)}</Badge>;
}
