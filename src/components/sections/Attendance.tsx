import { Building2, House, ArrowUpRight } from 'lucide-react'
import { site } from '@/config/site'
import { bookingMessage, whatsappUrl } from '@/lib/whatsapp'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
const icons = { building: Building2, home: House }
export default function Attendance() {
  return (
    <section id="atendimento" className="bg-primary py-18 text-white sm:py-24">
      <Container>
        <SectionTitle
          label="Atendimento"
          light
          description="A primeira sessão dura de 1h a 1h30 e inclui avaliação e tratamento. Cada sessão de acompanhamento dura 1 hora."
        >
          Onde você prefere ser atendido?
        </SectionTitle>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {site.attendance.map((item) => {
            const Icon = icons[item.icon]
            const modality = item.title.toLowerCase()
            const url = whatsappUrl(
              site.contact.whatsapp,
              bookingMessage(modality),
            )
            return (
              <article
                key={item.id}
                className="rounded-card border border-accent/45 bg-white/5 p-7 sm:p-9"
              >
                <Icon
                  size={32}
                  strokeWidth={1.3}
                  className="text-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-heading text-4xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-white/85">
                  {item.description}
                </p>
                <p className="mt-3 text-sm text-accent">{item.detail}</p>
                <a
                  href={url ?? `#agendamento-${item.id}`}
                  aria-label={`Consultar disponibilidade ${modality}`}
                  target={url ? '_blank' : undefined}
                  rel={url ? 'noopener noreferrer' : undefined}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-accent text-sm font-semibold text-accent transition hover:text-white"
                >
                  Consultar disponibilidade <ArrowUpRight size={16} />
                </a>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
