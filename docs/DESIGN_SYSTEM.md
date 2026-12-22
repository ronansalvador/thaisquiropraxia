# Design System — Thaís Quiropraxia

## Conceito
Uma experiência visual acolhedora, editorial e elegante: roxo profundo inspirado no logotipo, dourado champagne como detalhe, off-white como superfície e tipografia com contraste entre serifada e sans-serif. O logo original foi preservado. Os valores cromáticos são aproximações propostas, não um manual oficial de marca.

## Tokens de cor
Definidos no bloco `@theme` de `src/app/globals.css`, usados por classes Tailwind como `bg-primary`, `text-gold-ink` e `border-accent`.

| Token | HEX | Uso |
|---|---|---|
| primary | #36183F | Fundo escuro, títulos, botão principal |
| secondary | #563060 | Interações e destaque |
| accent | #C9A77D | Linhas, bordas e ornamentos; texto em fundo roxo |
| background | #F9F4ED | Fundo principal |
| surface | #FFFFFF | Cards e seções |
| foreground | #302B32 | Texto |
| muted | #625865 | Texto de apoio |
| gold-ink | #805B35 | Texto dourado escuro com contraste em fundo claro |

Evitar champagne para texto pequeno sobre branco ou off-white: utilize gold-ink. Para botões primários, texto branco sobre roxo. Botões sobre roxo podem usar accent com texto primary.

## Tipografia e hierarquia
- **Cormorant Garamond Variable:** títulos; H1 com tamanho fluido entre 3.2 e 6.7 rem, H2 entre 2.25 e 3.75 rem.
- **Montserrat Variable:** interface e corpo; corpo 1 rem com entrelinha confortável.
- Legendas e rótulos em 0.7–0.875 rem, sem esconder informação essencial.
- Um H1 por página; H2 nas seções; H3 nos cards.

As fontes são hospedadas localmente via Fontsource, sem busca de fontes externas no navegador. Fallbacks Georgia e Arial.

## Espaçamento e layout
- Container: largura máxima 1200 px; gutters de 24 px mobile, 40 px tablet, 56 px desktop.
- Grid responsivo: uma coluna em telas pequenas; colunas em md/lg conforme o conteúdo.
- Espaço vertical de seção: 72 px / 96 px.
- Cantos: `radius-card` (16 px) e `radius-button` (8 px).
- Sombra: `shadow-soft` em cards e áreas de interação.
- Áreas de toque de botões: mínimo 48 px; links de navegação em mobile com padding.
- Cabeçalho sticky e navegação por âncoras com offset de 96 px.

## Catálogo de componentes
| Componente | Responsabilidade |
|---|---|
| Brand | Logo original + wordmark; variação clara para rodapé |
| Button | Link semântico com variantes primary, outline e gold; seta opcional |
| Container | Padding e largura consistentes |
| Card | Superfície, borda e espaçamento |
| SectionTitle | Rótulo, H2 e descrição; suporte a fundo escuro |
| Header | Navegação desktop; menu mobile controlado por teclado e estado |
| Footer | Marca, navegação, copyright |
| Booking | Seleção de modalidade e mensagem derivada; link WhatsApp ou cópia em prévia |

## Regras de acessibilidade
- Links para navegação, botões para ações.
- Controles com nome acessível, foco visível e estados discerníveis.
- Landmarks semânticos, link de pular para conteúdo e aria-live via role=status.
- Alt descritivo para imagens informativas; logo duplicado no wordmark com alt vazio.
- Menu móvel com aria-expanded; fechamento por seleção e Escape.
- Respeito a prefers-reduced-motion.
- Informações provisórias não devem parecer destinos funcionais.
- Fotografias de pessoas e instalações devem ser autorizadas e verdadeiras; fotografias ilustrativas precisam de indicação.

## Como evoluir
1. Adicione tokens no CSS global; evite repetir valores de identidade visual nos componentes.
2. Crie novas variantes de componentes antes de duplicar markup.
3. Use `site.ts` para conteúdo e links; use CSS Modules só quando uma regra complexa justificar.
4. Revise em pelo menos 390 px, 768 px e 1440 px, incluindo navegação por teclado.
