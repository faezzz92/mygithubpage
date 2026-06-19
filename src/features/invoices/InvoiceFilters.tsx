import { SearchInput } from "@/components/common/SearchInput";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { InvoiceStatus, UploadRecord } from "@/types/invoice";

type InvoiceFiltersProps = {
  searchText: string;
  setSearchText: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  uploadFilter: string;
  setUploadFilter: (value: string) => void;
  uploads: UploadRecord[];
};

const statuses: InvoiceStatus[] = ["unpaid", "paid", "overdue", "cancelled"];

export function InvoiceFilters({
  searchText,
  setSearchText,
  statusFilter,
  setStatusFilter,
  uploadFilter,
  setUploadFilter,
  uploads,
}: InvoiceFiltersProps) {
  return (
    <Card>
      <CardContent className="grid gap-4 p-5 lg:grid-cols-[minmax(0,1.5fr)_220px_220px]">
        <div>
          <Label htmlFor="invoice-search">Search invoices</Label>
          <SearchInput
            id="invoice-search"
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by invoice number or customer name"
            value={searchText}
          />
        </div>

        <div>
          <Label htmlFor="invoice-status">Status</Label>
          <Select
            id="invoice-status"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="invoice-upload">Source upload</Label>
          <Select
            id="invoice-upload"
            onChange={(event) => setUploadFilter(event.target.value)}
            value={uploadFilter}
          >
            <option value="all">All uploads</option>
            {uploads.map((upload) => (
              <option key={upload.id} value={upload.id}>
                {upload.fileName}
              </option>
            ))}
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
