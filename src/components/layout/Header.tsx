"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/config/site";
import Brand from "@/components/ui/Brand";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/95 backdrop-blur">
    <Container className="flex min-h-[80px] items-center justify-between gap-4">
      <Brand />
      <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex">
        {navigation.map(item => <a key={item.href} href={item.href} className="text-[13px] font-medium text-primary transition hover:text-gold-ink">{item.label}</a>)}
      </nav>
      <div className="hidden lg:block"><Button href="#agendamento">Agendar consulta</Button></div>
      <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="grid size-12 shrink-0 place-items-center rounded-button border border-primary/20 text-primary lg:hidden">{open ? <X /> : <Menu />}</button>
    </Container>
    {open && <nav id="mobile-nav" aria-label="Navegação móvel" className="absolute inset-x-0 top-full border-b border-primary/10 bg-background px-6 pb-6 shadow-lg lg:hidden" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      {navigation.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-primary/10 py-4 text-sm font-medium text-primary">{item.label}</a>)}
      <Button href="#agendamento" onClick={() => setOpen(false)} className="mt-5 w-full">Agendar consulta</Button>
    </nav>}
  </header>;
}
