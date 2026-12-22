import { whatsappUrl } from "@/lib/whatsapp";
import Image from "next/image";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
export default function Hero() {
  const url = whatsappUrl(site.contact.whatsapp, site.hero.message);
  return <section id="inicio" className="relative overflow-hidden bg-background">
    <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_.9fr] lg:gap-20 lg:py-24">
      <div className="relative z-10">
        <p className="eyebrow mb-2 text-gold-ink">{site.hero.name}</p>
        <p className="mb-6 text-sm text-muted">{site.hero.role}</p>
        <h1 className="max-w-[650px] font-heading text-[clamp(2.75rem,5vw,4.6rem)] leading-[.99] tracking-[-.035em] text-balance text-primary">{site.hero.title} <em className="font-normal text-secondary">{site.hero.emphasis}</em></h1>
        <p className="mt-6 max-w-lg leading-relaxed text-muted">{site.hero.text}</p>
        <div className="mt-8 flex flex-col items-start gap-3">
          <Button href={url ?? "#agendamento"} className="text-center">Quero agendar minha primeira sessão</Button>
          <Button href="#o-que-faco" variant="outline" arrow={false} className="text-center">Como funciona o acompanhamento ↓</Button>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[490px]">
        <div aria-hidden="true" className="absolute -inset-x-3 -inset-y-3 rounded-t-[50%] rounded-b-[10px] border border-accent/80 sm:-inset-x-5 sm:-inset-y-5" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50%] rounded-b-[10px] bg-[#e7d7c4]">
          <Image src={site.assets.hero} alt="Thaís posiciona as mãos nas costas de um paciente durante um ajuste torácico" fill priority sizes="(max-width: 544px) 90vw, 490px" className="object-cover" />
        </div>
        <div className="absolute right-[-6px] bottom-9 rounded-full border-4 border-background bg-background shadow-xl sm:right-[-32px]">
          <Image src={site.assets.logo} alt="Logotipo oficial de Thaís Quiropraxia" width={106} height={106} className="size-[82px] rounded-full sm:size-[106px]" />
        </div>
      </div>
    </Container>
  </section>;
}
