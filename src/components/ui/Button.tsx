import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "outline" | "gold"; arrow?: boolean };
export default function Button({ variant = "primary", arrow = true, className = "", children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-secondary",
    outline: "border border-primary/35 text-primary hover:bg-primary hover:text-white",
    gold: "bg-accent text-primary hover:bg-[#dec39c]",
  };
  return <a {...props} className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-button px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}>{children}{arrow && <ArrowUpRight size={17} aria-hidden="true" />}</a>;
}
