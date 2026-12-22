import { Camera as Instagram, Mail, MapPin, MessageCircle, Clock, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { safeInstagram, whatsappUrl } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
export default function Contact() {
  const instagram = safeInstagram(site.contact.instagram);
  const dance = safeInstagram(site.contact.dance);
  const whatsapp = whatsappUrl(site.contact.whatsapp, "Olá, Thaís! Gostaria de mais informações.");
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contact.email) ? "mailto:" + site.contact.email : null;
  const links = [
    { title: "WhatsApp", icon: MessageCircle, href: whatsapp, value: whatsapp && "Enviar mensagem" },
    { title: "Instagram", icon: Instagram, href: instagram, value: instagram && "@" + new URL(instagram).pathname.split("/")[1] },
    { title: "Dança", icon: Instagram, href: dance, value: dance && "@pauloethaisgafieira" },
    { title: "E-mail", icon: Mail, href: email, value: email && site.contact.email },
    { title: "Localização", icon: MapPin, href: null, value: site.contact.address },
    { title: "Horários", icon: Clock, href: null, value: site.contact.hours },
  ];
  return <section id="contato" className="border-t border-accent/30 bg-surface py-18 sm:py-24">
    <Container className="grid gap-10 lg:grid-cols-[.85fr_1fr] lg:gap-20">
      <SectionTitle label="Contato e redes sociais" description="Fique à vontade para entrar em contato e esclarecer suas dúvidas.">Vamos manter contato.</SectionTitle>
      <div className="divide-y divide-primary/10 border-y border-primary/10">
        {links.map(({title, icon: Icon, href, value}) => {
          if (!value) return null;
          const content = <><span className="grid size-12 shrink-0 place-items-center rounded-full bg-background text-secondary"><Icon size={21} strokeWidth={1.5} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-primary">{title}</span><span className="mt-1 block break-words text-xs text-muted">{value}</span></span>{href && <ArrowUpRight className="text-secondary" size={17} />}</>;
          return href ? <a key={title} href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 py-4 hover:bg-background">{content}</a> : <div key={title} className="flex items-center gap-4 py-4">{content}</div>;
        })}
      </div>
    </Container>
  </section>;
}
