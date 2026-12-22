import type { ReactNode } from "react";
export default function SectionTitle({ label, children, description, light = false }: { label: string; children: ReactNode; description?: string; light?: boolean }) {
  return <div className="max-w-2xl">
    <p className={`eyebrow mb-4 ${light ? "text-accent" : "text-gold-ink"}`}>{label}</p>
    <h2 className={`font-heading text-4xl leading-[1.03] sm:text-5xl lg:text-6xl ${light ? "text-white" : "text-primary"}`}>{children}</h2>
    {description && <p className={`mt-5 max-w-xl leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>{description}</p>}
  </div>;
}
