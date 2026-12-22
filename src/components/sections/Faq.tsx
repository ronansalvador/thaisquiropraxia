import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { site } from "@/config/site";

export default function Faq() {
  return <section id="duvidas" className="bg-surface py-18 sm:py-24">
    <Container className="grid gap-8 lg:grid-cols-[.85fr_1fr] lg:gap-20">
      <SectionTitle label="Antes da consulta">Perguntas frequentes</SectionTitle>
      <div className="divide-y divide-accent/40 border-y border-accent/40">
        {site.faq.map(([question, answer]) => <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-primary">
            {question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-gold-ink group-open:rotate-180" />
          </summary>
          <p className="pb-5 leading-relaxed text-muted">{answer}</p>
        </details>)}
      </div>
    </Container>
  </section>;
}
