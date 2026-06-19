import { useState } from "react";
import { useLocation } from "react-router-dom";
import { SearchInput } from "@/components/common/SearchInput";

const routeMeta: Record<string, { title: string; breadcrumb: string }> = {
  "/dashboard": {
    title: "Invoices & Billing",
    breadcrumb: "Dashboard / Overview",
  },
  "/uploads": {
    title: "Invoices & Billing",
    breadcrumb: "Dashboard / Uploads",
  },
  "/invoices": {
    title: "Invoices & Billing",
    breadcrumb: "Dashboard / Invoices",
  },
  "/settings": {
    title: "Invoices & Billing",
    breadcrumb: "Dashboard / Settings",
  },
};

export function Topbar() {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const meta = routeMeta[location.pathname] ?? routeMeta["/dashboard"];

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border-soft)] bg-[rgba(248,246,249,0.92)] px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-muted)]">
            {meta.title}
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{meta.breadcrumb}</p>
        </div>
        <SearchInput
          className="md:w-80"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Quick search"
          value={search}
        />
      </div>
    </header>
  );
}
