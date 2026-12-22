"use client";
import { useEffect, useState } from "react";
import { CalendarDays, MessageCircle, Check, Copy } from "lucide-react";
import { site, type AttendanceId } from "@/config/site";
import { bookingMessage, whatsappUrl } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
export default function Booking() {
  const [selected, setSelected] = useState<AttendanceId>("consultorio");
  const [status, setStatus] = useState("");
  useEffect(() => {
    function readHash() {
      const hash = window.location.hash;
      if (hash === "#agendamento-domicilio") setSelected("domicilio");
      if (hash === "#agendamento-consultorio") setSelected("consultorio");
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);
  const message = bookingMessage(selected === "consultorio" ? "no consultório" : "em domicílio");
  const url = whatsappUrl(site.contact.whatsapp, message);
  async function copy() {
    try { await navigator.clipboard.writeText(message); setStatus("Mensagem copiada."); }
    catch { setStatus("Não foi possível copiar automaticamente. Selecione o texto acima para copiá-lo."); }
  }
  return <section id="agendamento" className="relative py-18 sm:py-24">
    <span id="agendamento-consultorio" className="absolute top-0" aria-hidden="true" /><span id="agendamento-domicilio" className="absolute top-0" aria-hidden="true" />
    <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <div>
        <CalendarDays strokeWidth={1.2} className="mb-6 text-gold-ink" size={36} />
        <SectionTitle label="Agendamento" description={site.booking.text}>{site.booking.title}</SectionTitle>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">A consulta só fica marcada depois que eu confirmar o horário com você.</p>
      </div>
      <div className="rounded-card border border-accent/50 bg-white p-6 shadow-soft sm:p-9">
        <fieldset>
          <legend className="mb-4 text-sm font-semibold text-primary">Como você prefere o atendimento?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {site.attendance.map(option => <label key={option.id} className={`flex min-h-14 cursor-pointer items-center justify-between gap-2 rounded-button border p-3 text-sm font-medium text-primary transition focus-within:ring-2 focus-within:ring-secondary ${selected === option.id ? "border-primary bg-background" : "border-primary/15"}`}>
              <input type="radio" name="modalidade" value={option.id} checked={selected === option.id} onChange={() => {setSelected(option.id);setStatus("");}} className="sr-only" />
              {option.title}{selected === option.id && <Check size={16} aria-hidden="true" />}
            </label>)}
          </div>
        </fieldset>
        <p className="mt-6 text-xs font-medium text-muted">Mensagem de agendamento</p>
        <p className="mt-2 select-text rounded-button bg-background p-4 text-sm leading-relaxed text-foreground">{message}</p>
        {url ? <Button href={url} target="_blank" rel="noopener noreferrer" className="mt-6 w-full" arrow={false}><MessageCircle size={19} /> Enviar mensagem</Button> : <>
          <p className="mt-4 text-sm text-muted">WhatsApp ainda não configurado. Você pode copiar a mensagem acima.</p>
          <button type="button" onClick={copy} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-button bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-secondary"><Copy size={17} /> Copiar mensagem</button>
        </>}
        <p role="status" className="mt-3 text-xs text-muted">{status}</p>
      </div>
    </Container>
  </section>;
}
