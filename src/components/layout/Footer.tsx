import Brand from "@/components/ui/Brand";
import Container from "@/components/ui/Container";
import { navigation, site } from "@/config/site";
export default function Footer() {
  return <footer className="bg-primary text-white">
    <Container className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
      <Brand light />
      <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-5 gap-y-3">
        {navigation.map(item => <a key={item.href} href={item.href} className="text-xs text-white/80 hover:text-accent">{item.label}</a>)}
      </nav>
      <p className="text-xs text-white/70">© {new Date().getFullYear()} {site.name}</p>
    </Container>
  </footer>;
}
