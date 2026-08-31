# Performance & SEO — prioridade de desenvolvimento

Este arquivo é referenciado pelo `CLAUDE.md` e deve ser tratado como prioridade em qualquer tarefa de manutenção/evolução do **site institucional** (não se aplica às LPs de tráfego protegidas — ver `CLAUDE.md`).

Regra geral: nunca reduzir qualidade visual de imagem para ganhar performance. O otimizador de imagem do Next (`sharp`, já instalado) já reencoda tudo em AVIF/WebP sob demanda respeitando `quality` — o trabalho aqui é sobre formato, dimensionamento (`sizes`), prioridade de carregamento e peso de JS, não sobre comprimir mais agressivamente.

## ✅ Já aplicado (2026-08-22)

- **`next.config.ts`**: `formats: ["image/avif", "image/webp"]` — nesta versão do Next (16.x) o default mudou para `["image/webp"]` só; sem isso o site não estava servindo AVIF. `minimumCacheTTL: 2678400` (31 dias) para reduzir reprocessamento de imagens já publicadas.
- **`sizes` ausente em `<Image fill>`** (fazia o navegador baixar a imagem em 100vw mesmo quando ela ocupa só 25–50% da tela): corrigido em `Founders.tsx` (fotos dos sócios), `Highlights.tsx` (card de destaque), `Mission.tsx` (foto da equipe) e `Services.tsx` (background da seção de serviços).
- **`cases/page.tsx`**: removida a segunda ocorrência de `priority` (mesma imagem aparecia 2x na página, competindo pelo preload com a imagem realmente acima da dobra — isso atrasa o LCP real).
- **`src/app/sitemap.ts` e `src/app/robots.ts`** (2026-08-22): o site não tinha nenhum dos dois. Sitemap lista as 14 rotas indexáveis do institucional + `/scale-advogados` (única LP sem `noindex`); robots aponta pro sitemap e bloqueia `/api/` e as 3 LPs com `robots: { index: false }` no próprio layout (`scale-advogados-2`, `scale-advogados-3`, `scale-class`). Falta submeter no Google Search Console (ver "Indexação forçada" abaixo).

## ✅ Resolvido (2026-08-30) — Logo, redirects do site antigo e schema

- **As duas logos, em PNG, sem perder qualidade.** `scale-logo.png` (texto branco, header escuro) e
  `scale-logo-about.png` (texto preto, header claro). Como PNG o `next/image` volta a otimizar:
  **120,6 KB → 6,0 KB e 6,8 KB em AVIF** (medido com `next start`, w=640, q=90). Os `.svg` continuam em
  `public/` porque `scale-advogados-3/page.tsx` e os dois `ScaleAdvogados*V3Hero.tsx` os referenciam —
  arquivos protegidos.

  ⚠️ **Não extraia o raster embutido e use direto** — foi o erro cometido e revertido em 31/08/2026. O
  raster de 1080×268 não é o logo: os SVGs desenham um **recorte** dele, `(249,47)→(833,229)`, que é o
  que dá os 584×182 do `viewBox`. Usar o raster inteiro produz proporção errada e desalinha o header.
  As matrizes que provam isso estão nos `<pattern>` dos próprios SVGs:
  `matrix(0.00171233 0 0 0.00549451 -0.42637 -0.258242)` → `x: 0.42637/0.00171233 = 249`, e assim por diante.
  A variante escura é a mesma máscara alpha preenchida de preto, com o símbolo (primeiros 182,5 px)
  **composto por cima** — sem o compositing de alpha, o miolo do símbolo sai errado.
  Ambas foram conferidas pixel a pixel contra o render dos SVGs originais: **zero divergência**. Se
  regerar, repita essa conferência.
- **7 redirects 301** do WordPress antigo em `next.config.ts` (levantados via Wayback + verificação ao
  vivo: 30 das 33 URLs históricas estavam em 404). Só onde há destino equivalente — redirect irrelevante
  em massa é lido como soft 404 e não passa autoridade.
- **JSON-LD**, que não existia: `Organization` + `WebSite` globais e `Article` + `BreadcrumbList` nos
  conteúdos (`src/lib/schema.ts`, `src/components/JsonLd.tsx`). `datePublished`/`dateModified` com as
  datas reais do Git, e `lastModified` do sitemap idem.

### ⚠️ Correção de prioridade: o logo não era o maior desperdício

A medição (PageSpeed API, mobile, 30/08/2026) contradiz a hipótese original deste arquivo. A home marcava
**42/100, LCP 11,1 s e TBT 3.110 ms**, e a distribuição de bytes era:

| Origem | Peso |
|---|---|
| GTM + gtag | 300 KB |
| Facebook Pixel (injetado **pelo container do GTM**, não pelo código) | 231 KB |
| Logo | 90 KB |

Terceiros somam ~531 KB e respondem pela maior parte do bloqueio de main thread. **A prioridade real é
auditar o container do GTM** — e isso não se resolve neste repositório.

<details>
<summary>Análise original do logo, mantida como registro</summary>

Achado, não corrigido automaticamente (risco de distorção visual sem QA humano/visual):

- Os dois arquivos **não são SVG vetorial** — são um raster PNG de 1080×268px (92KB) embutido em base64 dentro de um wrapper SVG (exportação tipo "copiar como SVG" do Figma), somando ~123KB cada.
- O `Logo.tsx` carrega esse arquivo com `priority` (preload de alta prioridade) em **todas as páginas** do site institucional, para exibir uma logo de **36px de altura** (`h-9`). É o maior desperdício de bytes-por-página do site — maior impacto que qualquer hero image, porque acontece em toda navegação, não só na home.
- `scale-logo-about.svg` usa uma técnica de máscara/recolor (path parcial com pattern esticado) para gerar uma variante — reverti a engenharia da matriz de crop e confirmei que dá pra reproduzir com um crop simples de `(249,47)` a `(833,229)` no raster de 1080×268, mas a segunda variante (recolor) usa um segundo pattern esticado que não é seguro reconstruir por matemática sem comparação visual.
- **Correção recomendada**: pedir ao time de design um export real (SVG vetorial limpo, ou PNG/WebP no tamanho exibido ×2–3 para retina, algo como 200×70px). Até lá, se for reprocessar programaticamente, fazer isso com o dev server rodando e comparar screenshot antes/depois — não trocar o arquivo às cegas.

</details>

## 🔴 Prioridade #1 (nova) — Container do GTM

531 KB de terceiros e o grosso dos 3.110 ms de TBT. O Facebook Pixel não está no código: sai do container
`GTM-KS5L52P9`. Auditar quais tags ainda fazem sentido, e adiar o que não precisa disparar no carregamento.

## 🟡 Prioridade #2 — Duas bibliotecas de animação no bundle (framer-motion + gsap)

`framer-motion` já é usado em praticamente todo componente client-side (Hero, Highlights, Mission, Reviews, ScrollReveal, Services, Stagger). `gsap` + `ScrollTrigger` foi adicionado depois, usado só em dois lugares: contador animado em `Mission.tsx` e reveal com `clip-path` em `Founders.tsx`. Ter as duas no bundle da home aumenta JS parseado/executado (afeta INP/TBT) para um ganho visual que o `framer-motion` também cobre.

Não removido agora porque são componentes em desenvolvimento ativo (arquivos não commitados no momento desta análise). Ao estabilizar essas animações, avaliar migrar os dois usos de gsap para `framer-motion` (`useInView` + `animate()` para o contador, `whileInView` com `clipPath` para o reveal dos sócios) e remover a dependência `gsap` do `package.json`.

## 🟢 Backlog — imagens de origem pesadas (baixo risco, baixo impacto direto)

PNGs como `hero-home-bg.png` (1.9MB), `services-hero-bg.png` (2.4MB), `article-acquisition-cover.png` (1.9MB) etc. não afetam o usuário final diretamente (o Next já reencoda em AVIF/WebP no tamanho certo antes de entregar), mas pesam no repo e no cold-cache do otimizador. Se quiser reduzir, reencodar como PNG otimizado ou JPEG de alta qualidade (mesmo nome de arquivo, sem trocar referências no código) — só fazer isso com comparação visual, não é urgente.

---

## Roadmap mais amplo (SEO / GEO / infra) — não implementado, mantido como referência de prioridade

### Core Web Vitals (alvo)
- LCP < 2.5s, INP < 200ms, CLS < 0.1. Ferramenta de validação: PageSpeed Insights + CrUX (dado real de usuário, não lab).

### Schema
- `Organization` schema global (footer/header) com `sameAs` para todas as redes.
- `LocalBusiness` aninhado em `LegalService` se houver atendimento presencial.
- `HowTo` schema em conteúdo tipo "como entrar com processo de X" (bom para GEO/IA).
- `Speakable` schema em trechos otimizados para leitura em voz alta.
- Sempre JSON-LD, nunca microdata inline.

### Crawlabilidade e arquitetura de URL
- Profundidade de clique: nenhuma página a mais de 3 cliques da home.
- URLs limpas/semânticas (já é o padrão do site: `/servicos/trafego-pago`, `/conteudos/...`).
- ✅ `robots.txt` e `sitemap.xml` gerados (`src/app/robots.ts`, `src/app/sitemap.ts`) — ver acima.
- Canonical tags em toda página (já presentes via `metadata.alternates.canonical` nas páginas revisadas).
- Internal linking hub-and-spoke entre pilares e clusters de conteúdo.

### Indexação forçada (GSC)
- Cadastrar `https://www.scalecompany.com.br/sitemap.xml` no Google Search Console (Sitemaps) e no Bing Webmaster Tools — isso ainda não foi feito, precisa de acesso à conta do GSC do domínio.
- Submissão em lote via URL Inspection API.
- IndexNow (Bing/Yandex) para notificar mudanças.
- Monitorar Coverage report semanalmente.

### Segurança e infraestrutura
- HTTPS com HSTS habilitado (header, não só certificado).
- TTFB < 200ms — considerar hosting no Brasil para público nacional.
- CDN (Cloudflare resolve isso geralmente sem custo).

### Mobile-first
- Seção não detalhada pelo usuário além do título — completar quando houver contexto adicional.
