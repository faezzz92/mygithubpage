import {
  ButtonHTMLAttributes,
  CSSProperties,
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

type DropdownMenuContextValue = {
  closeMenu: () => void;
};

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

type DropdownMenuProps = {
  align?: "start" | "end";
  children: ReactNode;
};

export function DropdownMenu({ align = "end", children }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;

    if (!trigger || !menu) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const gap = 8;
    const viewportPadding = 12;

    const left =
      align === "end"
        ? Math.max(
            viewportPadding,
            Math.min(
              triggerRect.right - menuRect.width,
              window.innerWidth - menuRect.width - viewportPadding,
            ),
          )
        : Math.max(
            viewportPadding,
            Math.min(triggerRect.left, window.innerWidth - menuRect.width - viewportPadding),
          );

    const top = Math.min(
      triggerRect.bottom + gap,
      window.innerHeight - menuRect.height - viewportPadding,
    );

    setMenuStyle({
      left,
      position: "fixed",
      top: Math.max(viewportPadding, top),
    });
  }, [align]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!wrapperRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };

    updatePosition();
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  return (
    <DropdownMenuContext.Provider value={{ closeMenu: () => setOpen(false) }}>
      <div className="relative inline-block" ref={wrapperRef}>
        <Button
          aria-expanded={open}
          aria-haspopup="menu"
          className="h-9 w-9 rounded-full p-0"
          variant="ghost"
          onClick={() => setOpen((current) => !current)}
          ref={triggerRef}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
        {open ? (
          createPortal(
            <div
              className={cn(
                "z-[60] min-w-44 rounded-2xl border border-[var(--border-strong)] bg-[rgba(255,255,255,0.98)] p-1.5 backdrop-blur-sm",
              )}
              ref={menuRef}
              role="menu"
              style={menuStyle}
            >
              {children}
            </div>,
            document.body,
          )
        ) : null}
      </div>
    </DropdownMenuContext.Provider>
  );
}

type DropdownMenuItemProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "default" | "danger";
};

export function DropdownMenuItem({
  className,
  children,
  onClick,
  tone = "default",
  ...props
}: DropdownMenuItemProps) {
  const context = useContext(DropdownMenuContext);

  return (
    <button
      className={cn(
        "flex w-full items-center rounded-xl px-3 py-2 text-left text-sm transition hover:bg-slate-100",
        tone === "danger" ? "text-[#8f1d31]" : "text-[var(--text-main)]",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        context?.closeMenu();
      }}
      role="menuitem"
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuSeparator() {
  return <div className="my-1 h-px bg-[var(--border-soft)]" />;
}
