# Índice de Maturidade Digital da Advocacia — coletor

Coleta e pontuação da edição 1 do relatório anual da ScaleCompany. Scripts Node
puros (`.mjs`), sem dependência nova e fora do build do Next — nada aqui entra
no site.

Plano do programa: `~/.claude/plans/estudos-e-dados-o-fancy-crown.md`.

## Como rodar

São duas etapas: `sample.mjs` monta a amostra pela Places API, `run.mjs`
audita cada site.

```bash
# 1. amostra — 1 chamada Places por célula (cidade × área)
node scripts/imd/sample.mjs --limit-cities 2 --areas previdenciario   # teste
node scripts/imd/sample.mjs                                           # 27 capitais × 7 áreas = 189 chamadas

# 2. auditoria dos sites
node scripts/imd/run.mjs --input scripts/imd/samples/amostra.csv --skip-psi   # rápido, sem Experiência
node scripts/imd/run.mjs --input scripts/imd/samples/amostra.csv              # completo, com PageSpeed
```

### O free tier é um teto rígido

`sample.mjs` **nunca ultrapassa o free tier**. O consumo é gravado em
`data/places-usage.json`, contado por mês — um contador em memória não serviria,
porque três execuções de 400 chamadas furariam o limite de 1.000 sem nenhum
aviso (a API não recusa, ela cobra).

Ao bater no teto, a coleta **para e salva o parcial**; as células já concluídas
ficam em `data/places-celulas.json`, e rodar o mesmo comando retoma de onde
parou — no mês seguinte, quando o balde reseta. `--max-calls` só **reduz** o
teto; não há como elevá-lo acima do free tier.

> O ledger só enxerga o que passou por ele. Chamada feita por fora (curl na mão,
> outro projeto com a mesma chave) não é contada. A fonte da verdade é o console
> do Google Cloud; isto é um guarda-corpo, não um extrato.

| Flag de `sample.mjs` | Efeito |
|---|---|
| `--cities <csv>` | lista de cidades (default `samples/cidades.csv`, as 27 capitais) |
| `--areas a,b` | subconjunto das 7 áreas |
| `--limit-cities <n>` | primeiras N cidades |
| `--max-calls <n>` | reduz o teto desta execução |
| `--pages <n>` | páginas por célula (cada uma é +1 chamada; default 1 = 20 resultados) |
| `--restart` | ignora as células já coletadas e recomeça |

| Flag | Efeito |
|---|---|
| `--input <csv>` | lista de escritórios; colunas `nome,uf,cidade,area,url` |
| `--out <dir>` | saída (default `scripts/imd/data/`, gitignorado) |
| `--concurrency <n>` | requisições simultâneas (default 3) |
| `--limit <n>` | processa só as N primeiras linhas |
| `--skip-psi` | pula o PageSpeed; o pilar Experiência sai `null` |
| `--strategy` | `mobile` (default) ou `desktop` |

`PAGESPEED_API_KEY` é lida do ambiente ou do `.env.local` da raiz.

Cada execução grava três arquivos: **`.jsonl`** (registro completo — é o dado
bruto que sustenta o estudo e o que permite recalcular sem recoletar),
**`.csv`** (achatado, para análise) e **`-resumo.json`** (agregados + a lista de
indícios do Provimento 205 para conferência manual).

## Universo e amostra

> Escritórios com presença comercial no Google para o termo da área na cidade —
> as 100 maiores cidades brasileiras por população, × 7 áreas de atuação, top 20
> resultados de cada busca.

Amostra **não probabilística**, e a publicação precisa dizer isso com essas
palavras. Não há inferência para o universo da advocacia brasileira.

O `samples/piloto.csv` **não é a amostra do estudo** — é uma lista de
calibração técnica, montada com bancas grandes e notórias só para exercitar o
coletor. A amostra real vem da Places API (ver *Pendências*).

## Dicionário de variáveis

Toda métrica precisa de uma definição que outra pessoa consiga repetir. Sem
isto, o número é indefensável.

### Identificação

| Campo | Definição |
|---|---|
| `nome`, `uf`, `cidade`, `area` | vêm do CSV de entrada, não são medidos |
| `url_entrada` | URL como consta na amostra |
| `url_final` | URL após seguir redirecionamentos |
| `host_final` | hostname de `url_final`, sem `www.` |
| `coletado_em` | timestamp ISO da coleta |
| `metodologia` | versão dos pesos e limiares (`imd-2026.1`) |

### Estado da medição

| Campo | Definição |
|---|---|
| `site_responde` | `true` = HTTP 2xx/3xx · `false` = 404/410 ou DNS não resolve · **`null` = não foi possível medir** |
| `motivo_nao_medido` | por que ficou `null`: `bloqueado_http_403`, `timeout`, código de erro de rede |
| `erro` | rótulo curto da falha, quando houve |
| `status_http` | status da resposta final |
| `robots_encontrado` | se `robots.txt` foi lido com sucesso |

**A distinção entre `false` e `null` é o ponto mais delicado do estudo.** Um 403
de WAF significa "não conseguimos medir", não "o escritório não tem site".
Pontuar bloqueio como zero mediria a política de bot do servidor e publicaria
isso como maturidade digital do escritório.

### Pilar Presença — peso 20

| Campo | Como é medido | Pontos |
|---|---|---|
| responde | HTTP 2xx/3xx na home | 40 |
| `https` | protocolo de `url_final` é `https:` | 25 |
| `dominio_proprio` | host **não** casa com `BUILDER_HOSTS` (Wix, WordPress.com, Linktree, sites.google, perfil de rede social…) | 35 |

Site que responde `false` recebe 0 no pilar. Site `null` recebe `null`.

### Pilar Experiência — peso 30

Fonte: PageSpeed Insights API v5, `strategy=mobile`, categoria performance.

| Campo | Como é medido | Pontos |
|---|---|---|
| `performance_score` | score Lighthouse (0–1) | × 60 |
| `lcp_ms` | Largest Contentful Paint | 30 em ≤2.500ms, 0 em ≥4.000ms, linear entre os dois |
| `viewport_meta` | existe `<meta name="viewport">` no HTML | 10 |
| `cls`, `tbt_ms` | coletados e gravados, **não pontuados** nesta edição | — |
| `crux_categoria` | dado de campo real (CrUX) quando o site tem tráfego suficiente | — |

Os cortes de LCP são os do Core Web Vitals do Google — régua de terceiro, de
propósito, para não inventarmos a nossa.

⚠️ O score Lighthouse é **lab**, uma simulação em rede móvel lenta; não é o que
o usuário real experimenta. Onde `crux_categoria` existir, ela é o dado mais
forte e deve ser citada junto.

### Pilar Descoberta local — peso 20

Vem da amostragem (`sample.mjs` / Places API), não do crawler.

| Campo | Como é medido | Pontos |
|---|---|---|
| `gbp_encontrado` | o escritório aparece no Places | 40 |
| `avaliacoes_qtd` | volume, em escala **logarítmica**, saturando perto de 100 | até 45 |
| `nota_media` | ≥4,5 → 15 · ≥4,0 → 10 · ≥3,0 → 5 | até 15 |

O volume pesa três vezes mais que a nota porque **a nota não discrimina**: na
validação da API, todos os escritórios retornados tinham 4,9 ou 5,0. Métrica
que é praticamente constante não separa ninguém. A escala log reflete que a
distância entre 0 e 20 avaliações informa muito mais que entre 100 e 150.

> ⚠️ **Circularidade — a limitação mais séria deste pilar.** A amostra é
> extraída de buscas no Google e o pilar mede desempenho *no Google*. Quem
> aparece no top 20 já é, por construção, quem tem boa descoberta local: no
> teste, o pilar variou apenas entre 81 e 100. Ele mede maturidade **entre os
> escritórios que já competem no digital**, não na advocacia em geral, e a
> publicação precisa dizer isso.
>
> Enquanto isso não for resolvido, **não publicar manchete baseada no pilar
> Descoberta isoladamente**. Duas saídas possíveis antes de congelar o método:
> reduzir o peso do pilar, ou reportá-lo como distribuição descritiva fora do
> índice. Decisão pendente.

### Pilar Conteúdo — peso 15

| Campo | Como é medido | Pontos |
|---|---|---|
| `tem_blog` | algum `href` da home casa com `/blog`, `/artigos`, `/noticias`, `/conteudo`, `/publicacoes` | 50 |
| `areas_citadas` | quais das 7 áreas de `legalSeo.ts` aparecem no texto da home | até 50 (3 ou mais áreas = pontuação cheia) |

⚠️ *Publicação recente* (últimos 90 dias) está no desenho do plano mas **não é
medida aqui** — exigiria crawl da página de blog e parse de datas. Enquanto não
existir, o pilar mede presença de blog, não atividade. Não publicar afirmação
sobre frequência de publicação com base neste coletor.

### Pilar Confiança — peso 15

| Campo | Como é medido | Pontos |
|---|---|---|
| `oab_visivel` | regex de número de OAB no texto da home | 40 |
| `politica_privacidade` | link ou texto com "privacidade", "LGPD", "proteção de dados" | 30 |
| `gatilhos_205` | **nenhum** termo da lista `PROV_205_TRIGGERS` encontrado | 30 |

⚠️ `gatilhos_205` é **indício, não veredicto**. A lista casa expressões que
sugerem promessa de resultado ou mercantilização, e gera falso positivo com
facilidade — uma página que *cita* a vedação, por exemplo, casa igual. Por isso
cada acerto grava o `trecho` ao redor, e o resumo lista todos para conferência
humana. Nenhum número sobre o Provimento 205 vai a público sem essa revisão, e
nenhum escritório é identificado nominalmente.

### Índice

`indice` = média dos pilares medidos, ponderada por `PILLAR_WEIGHTS` e
**renormalizada sobre os pilares disponíveis**. `cobertura` diz que fração do
peso total entrou na conta.

Um índice com `cobertura` 0,8 **não é comparável** a um com 1,0 — a publicação
tem de dizer isso em vez de tratar os dois como a mesma nota.

## Regras de publicação

1. **Nenhum recorte com n < 30.** `aggregate()` se recusa a devolver estatística
   abaixo disso e marca `suprimido: true`.
2. **Mediana e quartis, nunca média isolada** — um outlier destrói a média.
3. **Só agregado.** Nenhum escritório identificável em nota baixa. Destaque
   nominal apenas no positivo.
4. **`robots.txt` respeitado**, com identificação e contato no User-Agent.
5. **Metodologia congelada.** Mudou peso ou limiar? Suba `METHODOLOGY_VERSION` e
   publique as duas notas no ano de transição.

## Limitações conhecidas

- **WAF bloqueia parte da amostra.** No piloto, 4 de 10 sites responderam 403 ao
  coletor — o mesmo `curl` com idêntico User-Agent recebia 200, ou seja, o
  filtro é por fingerprint de cliente. Esses casos entram como `null`, não como
  nota zero. Se a fatia `nao_medidos` de um recorte for grande, **o recorte não
  é publicável**: quem bloqueia bot provavelmente correlaciona com porte, e isso
  enviesa. Monitorar `motivos_nao_medido` no resumo.
- **Só a home é analisada.** Sinais de conteúdo e confiança que morem em páginas
  internas passam despercebidos.
- **Detecção por regex em HTML** é frágil por natureza: site que renderiza tudo
  no cliente aparece mais pobre do que é.
- **Lighthouse é simulação**, não usuário real.

## Pendências

1. **Places API** — sem ela não há amostra real nem pilar Descoberta.
   **Cabe no free tier**, se o desenho for respeitado (ver abaixo).
2. **Detecção de publicação recente** no pilar Conteúdo.
3. **Conferência manual de 10 casos** contra o coletor antes de escalar (item 1
   da verificação do plano). O piloto já derrubou uma versão do método — a que
   pontuava 403 como zero.

## Places API — o desenho que mantém o custo em zero

Verificado em 30/08/2026. Confira no console antes de rodar: o Google mudou
este modelo em março/2025 (aposentou o crédito universal de US$ 200) e pode
mudar de novo.

Os campos de que precisamos — `websiteUri`, `rating`, `userRatingCount` — são
do tier **Enterprise**, cujo free tier é **1.000 chamadas/mês**, e cuja tarifa
cheia é US$ 35/1.000.

O consumo do estudo, no desenho do plano:

| | |
|---|---|
| 100 cidades × 7 áreas | **700 chamadas** de Text Search |
| resultados por chamada | até 20 lugares |
| bruto obtido | ~14.000 registros |
| custo | **US$ 0** (700 < 1.000 do free tier) |
| pior caso, se estourasse tudo | ~US$ 25 |

**A regra que mantém isso barato: uma única Text Search por (cidade × área),
com o fieldMask já pedindo `websiteUri`, `rating` e `userRatingCount`.**

⚠️ **O erro que multiplica a conta por 4:** buscar primeiro e depois chamar
*Place Details* para cada escritório. Seriam ~3.000 chamadas Enterprise —
3× o free tier e ~US$ 105 — para obter exatamente os mesmos campos que o Text
Search já devolve na resposta da busca. Não fazer.

Margem: 700 de 1.000 não deixa espaço para teste, retry e recoleta, que
consomem do mesmo balde mensal. Ou dividir a coleta em dois meses (350/mês), ou
começar com 50 cidades. E o free tier exige faturamento habilitado no projeto
(o Google pede cartão mesmo para não cobrar).

### Alternativas gratuitas testadas — e por que não substituem

- **OpenStreetMap / Overpass** (grátis, sem limite prático): apenas **1.977**
  escritórios com `office=lawyer` no Brasil inteiro. Cobertura fraca demais
  para recorte por UF e área, e o OSM não tem avaliações. Descartado.
- **Certificate Transparency (crt.sh) + domínios `.adv.br`**: ideia boa em
  princípio, porque `.adv.br` é gated por inscrição na OAB, o que daria um
  universo naturalmente definido e gratuito. Não foi possível validar — o
  crt.sh respondeu 502 em todas as tentativas. Serve como fonte *complementar*
  de amostra, nunca para o pilar Descoberta: certificado não tem avaliação.
