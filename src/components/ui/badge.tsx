import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "danger";
  className?: string;
}

const variantStyles = {
  default: "bg-bg-rail text-fg-secondary border border-border-grid",
  accent: "bg-signal-accent-dim text-signal-accent border border-signal-accent/30",
  danger: "bg-danger/10 text-danger border border-danger/30",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 text-[0.75rem] font-mono font-medium rounded-[2px] ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
