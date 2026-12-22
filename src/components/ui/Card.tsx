import type { ReactNode } from "react";
export default function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`rounded-card border border-primary/10 bg-surface p-7 sm:p-8 ${className}`}>{children}</article>;
}
