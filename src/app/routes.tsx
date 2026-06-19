import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { InvoicesPage } from "@/features/invoices/InvoicesPage";
import { UploadsPage } from "@/features/uploads/UploadsPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function SettingsPlaceholder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-[var(--text-muted)]">
        Settings are intentionally out of scope for this POC.
      </CardContent>
    </Card>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate replace to="/dashboard" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/uploads" element={<UploadsPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/settings" element={<SettingsPlaceholder />} />
      </Route>
    </Routes>
  );
}
