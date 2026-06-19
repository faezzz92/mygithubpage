import { FileText, LayoutDashboard, Settings, Upload } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";

const items = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
  { label: "Uploads", icon: Upload, to: "/uploads" },
  { label: "Invoices", icon: FileText, to: "/invoices" },
];

export function Sidebar() {
  return (
    <aside className="border-b border-[var(--border-soft)] bg-[var(--sidebar-bg)] backdrop-blur-sm lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col px-5 py-6">
        <div className="mb-6 flex items-center gap-3 px-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand)] text-lg font-bold text-white">
            IM
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-muted)]">
              
            </p>
            <p className="text-lg font-semibold">Invoice Manager</p>
          </div>
        </div>

        <nav className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex min-w-max items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "border-[var(--border-strong)] bg-white text-[var(--brand)]"
                      : "border-transparent text-[var(--text-muted)] hover:border-[var(--border-soft)] hover:bg-white/70 hover:text-[var(--text-main)]",
                  )
                }
                to={item.to}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <button
          className="mt-2 flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-left text-sm font-semibold text-[var(--text-muted)] opacity-60"
          disabled
          type="button"
        >
          <Settings className="h-4 w-4" />
          Settings
        </button>

        <div className="mt-auto hidden rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-muted)] p-5 lg:block">
          <p className="text-sm font-semibold text-[var(--brand)]">Local-first workflow</p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Upload Excel files, review row errors, and keep invoice data persisted in the browser.
          </p>
        </div>
      </div>
    </aside>
  );
}
