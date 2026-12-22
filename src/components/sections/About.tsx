import Image from "next/image";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
export default function About() {
  return <section id="quem-sou" className="bg-surface py-18 sm:py-24">
    <Container className="grid items-center gap-10 lg:grid-cols-[.8fr_1fr] lg:gap-24">
      <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[420px] overflow-hidden rounded-card border border-accent/50 bg-background">
        <Image src={site.assets.about} alt="Thaís apoia a cabeça e o pescoço de um paciente durante um ajuste cervical" fill sizes="(max-width: 467px) 90vw, 420px" className="object-cover" />
      </div>
      <div>
        <SectionTitle label="Quem eu sou">{site.about.title}</SectionTitle>
        <p className="mt-6 text-lg leading-relaxed text-primary">{site.about.intro}</p>
        {site.about.paragraphs.map(text => <p key={text} className="mt-4 leading-relaxed text-muted">{text}</p>)}
      </div>
    </Container>
  </section>;
}
