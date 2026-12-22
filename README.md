# Thaís Quiropraxia

Site institucional responsivo, criado em Next.js (App Router), TypeScript e Tailwind CSS v4. Esta é uma prévia independente do site atual: não houve publicação ou alteração de DNS/domínio.

## Stack e requisitos

- Node.js 22.18+ (recomendado Node 24 LTS), npm.
- Next.js 16 / React 19 / TypeScript / Tailwind CSS 4.
- Ícones Lucide; fontes Cormorant Garamond e Montserrat hospedadas localmente via Fontsource.
- ESLint, testes unitários nativos do Node e testes de navegação Playwright.

## Executar localmente

```bash
npm ci
cp .env.example .env.local
npm run dev
```

No Windows PowerShell, use `Copy-Item .env.example .env.local` em vez de `cp` se necessário.
Abra http://localhost:3000.

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Para testes de navegação (com o WhatsApp profissional configurado):

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

Os testes verificam as seções, a ausência de rolagem horizontal, o noindex, a seleção de modalidade e o comportamento do menu móvel. Se já houver Chromium instalado, pode-se indicar seu executável com `CHROMIUM_PATH`.

## Organização do projeto

```
src/
  app/                 # App Router, metadados, robots e sitemap
    layout.tsx
    page.tsx
    globals.css        # Design tokens do Tailwind v4
  components/
    layout/            # Header e Footer
    sections/          # Hero, Recognition, Services, About, Attendance, Faq, Booking, Contact
    ui/                # Brand, Button, Card, Container, SectionTitle
  config/site.ts       # Textos, navegação, modalidades e contatos
  lib/whatsapp.ts      # Geração de mensagens e validação de links
public/images/         # Logo original e fotos de atendimento
docs/DESIGN_SYSTEM.md  # Guia visual e componentes
scripts/               # Testes unitários
tests/                 # Testes Playwright
```

O `page.tsx` apenas reúne as seções. Os componentes estáticos são Server Components; o menu móvel e a seleção do agendamento utilizam Client Components. Não há backend, formulário coletando dados pessoais, banco de dados nem rastreadores.

## Personalização

1. Edite os textos, serviços, biografia, endereço e horários em `src/config/site.ts`.
2. Configure o WhatsApp (somente dígitos, incluindo DDI e DDD), Instagram e e-mail em `.env.local`. Não insira dados inventados.
3. As fotos de ajuste torácico e cervical estão em `site.assets.hero`, `site.assets.techniques` e `site.assets.about`. Ao trocar uma foto, atualize o texto alternativo e confira o enquadramento no componente correspondente.
4. O logotipo enviado está preservado em JPEG em `public/images/logo-thais.jpeg`.

Os dados do site não confirmados não têm destinos fictícios. Enquanto o telefone não estiver configurado, o botão de agendamento permite copiar a mensagem em vez de abrir um WhatsApp inexistente. Uma vez configurado, abre o WhatsApp com mensagem pré-preenchida, de acordo com a modalidade selecionada. Isso **não** é um agendamento confirmado nem integra agenda ou calendário.

## Publicação futura (Vercel)

Crie um novo repositório Git e envie o código. Importe-o na Vercel como um novo projeto, usando o preset Next.js. Adicione as variáveis de ambiente na configuração do projeto. Gere um endereço de prévia, sem configurar o domínio atual.

### Checklist de liberação
- [ ] Revisar a biografia, formação e credenciais com a Thaís.
- [ ] Confirmar serviços, modalidades e descrições.
- [ ] Confirmar condições de reserva e remarcação. E-mail e horários são opcionais.
- [ ] Trocar ou validar as imagens; obter consentimento de uso.
- [ ] Remover todas as indicações de conteúdo provisório que não sejam aplicáveis.
- [ ] Testar os botões com os dados definitivos.
- [ ] Confirmar elementos de SEO e eventual necessidade de política de privacidade (se forem adicionados rastreamento/coleta de dados).
- [ ] Depois da revisão completa, definir NEXT_PUBLIC_SITE_IS_LIVE=true e NEXT_PUBLIC_SITE_URL com a URL definitiva e gerar novo build.
- [ ] Somente com autorização, vincular o domínio ao novo projeto.

A prévia é, por padrão, servida com metadado `noindex, nofollow`, robots.txt bloqueando crawlers e sitemap vazio. Isso ajuda a evitar indexação, mas não é um mecanismo de privacidade ou controle de acesso; mantenha a prévia privada se necessário. Quando a variável de publicação estiver ativa, o site inclui URL canônica, sitemap e regras de crawling permissivas. Não adicionamos dados estruturados de endereço, credenciais ou avaliações não verificados.

## Imagens

O logotipo original e as fotos de atendimento foram fornecidos pelo cliente. A página usa as três fotos de ajustes nas seções de abertura, técnicas e biografia. Antes de publicar, revise também os arquivos sem uso em `public/images`, pois ficam acessíveis por URL direta.

## Design

Veja [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) para tokens, componentes, semântica, contraste, responsividade e orientações de manutenção.
