import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "border border-[var(--brand)] bg-[var(--brand)] text-white hover:bg-[#43264d] focus-visible:ring-[var(--ring-soft)]",
  secondary:
    "border border-[var(--border-soft)] bg-[var(--surface-muted)] text-[var(--brand)] hover:bg-[var(--surface-strong)] focus-visible:ring-[var(--ring-soft)]",
  outline:
    "border border-[var(--border-soft)] bg-white/70 text-[var(--text-main)] hover:bg-white focus-visible:ring-[var(--ring-soft)]",
  ghost:
    "bg-transparent text-[var(--text-main)] hover:bg-[var(--surface-muted)] focus-visible:ring-[var(--ring-soft)]",
  destructive:
    "border border-[#8f1d31] bg-[#8f1d31] text-white hover:bg-[#7a1629] focus-visible:ring-[rgba(143,29,49,0.25)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
