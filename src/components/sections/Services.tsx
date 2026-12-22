import Image from "next/image";
import { HeartHandshake, MoveUpRight, Leaf } from "lucide-react";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
const icons = { heart: HeartHandshake, move: MoveUpRight, leaf: Leaf };
export default function Services() {
  return <section id="o-que-faco" className="py-18 sm:py-24">
    <Container>
      <SectionTitle label="O que eu faço" description={site.approach}>Aqui não é um ajuste rápido.</SectionTitle>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {site.services.map(service => { const Icon = icons[service.icon]; return <Card key={service.title} className="transition-shadow hover:shadow-soft">
          <div className="mb-8 grid size-14 place-items-center rounded-full border border-accent/70 text-secondary"><Icon size={26} strokeWidth={1.4} /></div>
          <h3 className="font-heading text-3xl text-primary">{service.title}</h3>
          <p className="mt-4 text-sm leading-[1.8] text-muted">{service.description}</p>
        </Card>; })}
      </div>
      <div className="mt-16 grid gap-8 border-t border-accent/50 pt-14 lg:grid-cols-[.85fr_1fr] lg:gap-20">
        <div>
          <SectionTitle label="Técnicas" description="Cada sessão é pensada para o seu corpo naquele dia. A avaliação orienta quais técnicas faz sentido combinar.">O que eu uso no seu cuidado</SectionTitle>
          <Image
            src={site.assets.techniques}
            alt="Thaís posiciona os braços do paciente sobre o peito durante um ajuste torácico."
            width={1536}
            height={1584}
            sizes="(max-width: 480px) 88vw, (max-width: 1023px) 420px, 360px"
            className="mx-auto mt-7 h-auto w-full max-w-[420px] rounded-card border border-accent/50 lg:mx-0 lg:max-w-[360px]"
          />
        </div>
        <dl className="divide-y divide-accent/40 lg:self-center">
          {site.techniques.map(([name, text]) => <div key={name} className="py-4 first:pt-0">
            <dt className="font-semibold text-primary">{name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{text}</dd>
          </div>)}
        </dl>
      </div>
    </Container>
  </section>;
}
