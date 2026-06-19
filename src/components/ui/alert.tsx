import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Alert({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-soft)] bg-slate-50 px-4 py-3 text-sm text-[var(--text-main)]",
        className,
      )}
      {...props}
    />
  );
}
