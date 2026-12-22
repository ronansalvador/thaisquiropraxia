import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { site } from "@/config/site";

export default function Recognition() {
  return <section className="bg-surface py-18 sm:py-24">
    <Container className="grid gap-8 lg:grid-cols-[.85fr_1fr] lg:gap-20">
      <SectionTitle label="No dia a dia" description="Se a dor vai e volta, vale olhar com calma para o que acontece entre uma crise e outra.">Você se reconhece aqui?</SectionTitle>
      <ul className="space-y-4 text-muted">
        {site.situations.map(text => <li key={text} className="flex gap-4 leading-relaxed">
          <span aria-hidden="true" className="mt-3 h-px w-6 shrink-0 bg-accent" />{text}
        </li>)}
      </ul>
    </Container>
  </section>;
}
