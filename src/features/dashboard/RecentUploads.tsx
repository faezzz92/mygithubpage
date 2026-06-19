import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDateTime } from "@/lib/format";
import { UploadRecord } from "@/types/invoice";

type RecentUploadsProps = {
  uploads: UploadRecord[];
};

export function RecentUploads({ uploads }: RecentUploadsProps) {
  const recentUploads = [...uploads]
    .sort((left, right) => right.uploadedAt.localeCompare(left.uploadedAt))
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Uploads</CardTitle>
      </CardHeader>
      <CardContent>
        {recentUploads.length === 0 ? (
          <EmptyState
            description="Upload your first Excel file to populate recent upload activity."
            title="No uploads yet"
          />
        ) : (
          <TableContainer>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Upload Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Invoice Count</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentUploads.map((upload) => (
                  <TableRow key={upload.id}>
                    <TableCell className="font-medium">{upload.fileName}</TableCell>
                    <TableCell>{formatDateTime(upload.uploadedAt)}</TableCell>
                    <TableCell>
                      <StatusBadge status={upload.status} />
                    </TableCell>
                    <TableCell className="text-right">{upload.invoiceIds.length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}
