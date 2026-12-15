import type { Metadata } from "next";
import ArticleTemplate from "@/components/ArticleTemplate";

const path = "/conteudos/trafego-pago-para-advogados-oab";
const title = "Tráfego pago para advogados: o que a OAB permite (2026)";
const description =
  "Veja o que o Provimento 205/2021 permite e proíbe no Google Ads e no Instagram, com exemplos de anúncios, checklist e cuidados de LGPD para escritórios.";
const cover = "/images/article-trafego-pago-oab/cover.jpg";
const coverAlt = "Advogado trabalhando no notebook, com estátua da Justiça sobre a mesa";

const publishedAt = "2026-12-15T12:25:04-03:00";
const updatedAt = "2026-12-15T12:25:04-03:00";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Scale Company" }],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "article",
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
    authors: ["Scale Company"],
    images: [{ url: cover, width: 1340, height: 895, alt: coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [cover],
  },
};

export default function TrafegoPagoOabArticle() {
  return (
    <ArticleTemplate
      number="05"
      path={path}
      publishedAt={publishedAt}
      updatedAt={updatedAt}
      readingTime="Leitura de cerca de 14 minutos"
      category="Tráfego pago"
      title="Tráfego pago para advogados: o que a OAB permite, o que proíbe e como anunciar sem risco"
      description={description}
      cover={cover}
      coverAlt={coverAlt}
      coverCredit={{
        author: "Pavel Danilyuk",
        href: "https://www.pexels.com/photo/8112118/",
        source: "Pexels",
      }}
      introLabel="Resposta curta:"
      intro="sim, advogado pode fazer tráfego pago. O Provimento 205/2021 do Conselho Federal da OAB admite anúncios pagos em meios que o Código de Ética e Disciplina não proíbe, desde que o anúncio seja informativo, sóbrio e não sirva para captar clientela de forma mercantil. Na prática, isso quer dizer que o Google Ads funciona bem quando responde a uma busca que o próprio cliente iniciou, e que o impulsionamento em redes sociais é aceito quando o conteúdo informa, e não quando oferece o serviço como produto."
      lead={[
        "Na nossa experiência com campanhas jurídicas, o problema quase nunca está na plataforma escolhida. Está no texto: um “consulta grátis”, um “o melhor da cidade”, um “ganhamos mais de 300 ações”. Este guia mostra, dispositivo por dispositivo, o que o Provimento diz, como isso se traduz em palavras-chave, anúncios, landing pages e atendimento no WhatsApp, e o que deve mudar com a revisão do texto que a OAB conduz desde 2025.",
      ]}
      tocLimit={11}
      sections={[
        {
          id: "resumo",
          title: "Resumo em cinco pontos",
          summary: "Resumo em cinco pontos",
          blocks: [
            {
              type: "ul",
              items: [
                "**Anunciar é permitido.** O art. 4º e o art. 5º do Provimento 205/2021 admitem anúncios, pagos ou não, nos meios que o art. 40 do Código de Ética não veda.",
                "**Google Ads é a forma mais segura de tráfego pago.** O Anexo Único permite o uso de palavras-chave quando o anúncio responde a uma busca iniciada pelo potencial cliente.",
                "**Nas redes sociais, o limite é a oferta.** O impulsionamento é permitido, salvo quando a publicidade contém oferta de serviços jurídicos.",
                "**O texto do anúncio é onde mora o risco.** Valores, gratuidade, promessa de resultado, casos concretos, superlativos e especialidade sem título são vedados.",
                "**A responsabilidade é do advogado.** Mesmo quando uma agência cria a campanha, quem responde pela veracidade das informações é o profissional identificado no anúncio (art. 1º, §1º).",
              ],
            },
          ],
        },
        {
          id: "o-que-e",
          title: "O que é tráfego pago na advocacia, e por que a OAB se importa",
          summary: "O que é tráfego pago na advocacia",
          blocks: [
            {
              type: "p",
              text: "Tráfego pago é todo acesso ao site, à landing page ou ao WhatsApp do escritório que vem de um anúncio pago: Google Ads, Meta Ads (Instagram e Facebook), YouTube, LinkedIn e outras plataformas. Em outros setores, a pergunta é apenas quanto custa cada cliente. Na advocacia, há uma pergunta anterior: esse anúncio respeita os limites éticos da profissão?",
            },
            {
              type: "p",
              text: "A OAB se importa porque o Estatuto da Advocacia (Lei 8.906/1994) trata a advocacia como serviço de interesse público, e não como comércio. O art. 34, inciso IV, do Estatuto define como infração disciplinar angariar ou captar causas, com ou sem intervenção de terceiros. O Provimento 205/2021 existe para dizer onde termina a divulgação legítima do trabalho e onde começa a captação indevida.",
            },
            { type: "p", text: "Dois conceitos do art. 2º do Provimento organizam todo o resto:" },
            {
              type: "ul",
              items: [
                "**Publicidade passiva** é a que alcança apenas quem já buscou informações sobre o anunciante ou sobre o tema anunciado. É o caso clássico do anúncio que aparece quando alguém digita no Google “o que fazer quando o INSS nega a aposentadoria”.",
                "**Publicidade ativa** é a que alcança um número indeterminado de pessoas, inclusive quem nunca procurou o tema. É o caso de um anúncio que aparece no feed do Instagram de alguém que não pesquisou nada sobre direito.",
              ],
            },
            {
              type: "p",
              text: "Ambas são permitidas, mas a ativa tem vedações extras, previstas no art. 6º. Por isso, o mesmo texto pode ser aceitável num anúncio de busca e arriscado num anúncio de feed.",
            },
          ],
        },
        {
          id: "provimento-205",
          title: "O que diz o Provimento 205/2021, dispositivo por dispositivo",
          summary: "O Provimento 205/2021, dispositivo por dispositivo",
          blocks: [
            {
              type: "p",
              text: "A tabela resume os trechos que mais afetam campanhas pagas. A redação completa está no site do Conselho Federal da OAB, indicado nas fontes.",
            },
            {
              type: "figure",
              src: "/images/article-trafego-pago-oab/mesa-advogado.jpg",
              alt: "Mesa de advogado com documentos, notebook e estátua da Justiça",
              credit: {
                author: "Karola G",
                href: "https://www.pexels.com/photo/7876093/",
                source: "Pexels",
              },
            },
            {
              type: "table",
              head: ["Dispositivo", "O que diz, em resumo", "O que significa na campanha"],
              rows: [
                [
                  "Art. 1º, §1º e §2º",
                  "As informações devem ser objetivas e verdadeiras, e os profissionais identificados respondem por elas, devendo comprovar a veracidade quando a OAB pedir.",
                  "Todo dado do anúncio (anos de atuação, títulos, áreas) precisa ser comprovável. A agência não assume essa responsabilidade pelo advogado.",
                ],
                [
                  "Art. 2º, VIII",
                  "Captação de clientela é o uso de mecanismos de marketing que, de forma ativa e independentemente do resultado, visam angariar clientes.",
                  "O risco é medido pela forma do anúncio, e não pelo número de contratos que ele gerou.",
                ],
                [
                  "Art. 3º, I",
                  "É vedada a referência a valores de honorários, forma de pagamento, gratuidade ou descontos como forma de captação.",
                  "Nada de “consulta grátis”, “parcelamos em 10x” ou “a partir de R$ 990”.",
                ],
                [
                  "Art. 3º, III",
                  "É vedado anunciar especialidade sem título certificado ou notória especialização.",
                  "“Especialista em direito previdenciário” só com pós-graduação ou título que comprove. Prefira “atuação em direito previdenciário”.",
                ],
                [
                  "Art. 3º, IV",
                  "São vedadas expressões persuasivas, de autoengrandecimento ou de comparação.",
                  "“O melhor”, “nº 1”, “referência absoluta”, “mais rápido que os outros” ficam de fora.",
                ],
                [
                  "Art. 4º, caput",
                  "No marketing de conteúdo, a publicidade ativa ou passiva é admitida sem mercantilização, sem captação de clientela e sem gasto financeiro excessivo; anúncios pagos ou não são aceitos nos meios não vedados pelo art. 40 do Código de Ética.",
                  "O conteúdo pago precisa ter caráter informativo. O orçamento deve ser proporcional ao porte do escritório.",
                ],
                [
                  "Art. 4º, §2º",
                  "É vedada a menção a decisões judiciais e resultados de casos patrocinados pelo advogado, salvo manifestação espontânea quando o caso é coberto pela mídia.",
                  "“Revertemos 200 aposentadorias negadas” é vedado, mesmo que seja verdade.",
                ],
                [
                  "Art. 4º, §3º",
                  "Dados de contato, sites, redes sociais e aplicativos de mensagem equiparam-se ao e-mail e podem ser divulgados com sobriedade.",
                  "Um botão discreto de WhatsApp ou um link para o site é aceitável.",
                ],
                [
                  "Art. 4º, §5º",
                  "É vedada a publicidade que use meios fraudulentos para aumentar impulsionamento ou alcance.",
                  "Nada de compra de seguidores, bots ou engajamento artificial.",
                ],
                [
                  "Art. 5º, §1º e §2º",
                  "É vedado pagar para aparecer em rankings e prêmios e usar símbolos oficiais da OAB; a logomarca do escritório é permitida.",
                  "Não use o brasão da OAB em criativos nem anuncie “eleito o melhor escritório” em premiação paga.",
                ],
                [
                  "Art. 6º e parágrafo único",
                  "Na publicidade ativa, é vedado falar das dimensões, qualidades ou estrutura física do escritório, prometer resultados ou usar casos concretos. Em qualquer publicidade, é vedada a ostentação de bens.",
                  "Em anúncios de feed, nada de “escritório de 800 m²”, fotos de carro, viagens ou “ganhe sua causa”.",
                ],
              ],
            },
            {
              type: "p",
              text: "Além do Provimento, o art. 40 do Código de Ética e Disciplina (Resolução 02/2015) proíbe certos meios de publicidade, entre eles rádio, cinema e televisão, outdoors e painéis luminosos, inscrições em espaços públicos e mala direta ou panfletagem com o objetivo de captar clientela. A internet não está nessa lista, o que explica por que anúncios digitais são admitidos.",
            },
          ],
        },
        {
          id: "google-ads",
          title: "Google Ads para advogados: o que é permitido e como fazer",
          summary: "Google Ads: o que é permitido e como fazer",
          blocks: [
            {
              type: "p",
              text: "O Anexo Único do Provimento trata expressamente das palavras-chave em ferramentas como o Google Ads: o uso é permitido quando o anúncio responde a uma busca iniciada pelo potencial cliente e as palavras estão de acordo com o Código de Ética e com o Provimento. É a forma de tráfego pago mais alinhada à ideia de publicidade passiva, porque a pessoa procurou o assunto antes de ver o anúncio.",
            },
            { type: "h3", text: "Como escolher palavras-chave éticas" },
            {
              type: "p",
              text: "Uma boa campanha jurídica no Google parte da dúvida que a pessoa tem, e não do serviço que o escritório vende (aprofundamos esse ponto em [Google Ads para advogados: da intenção de busca ao contrato](/conteudos/google-ads-para-advogados)). Três famílias de termos costumam funcionar:",
            },
            {
              type: "ol",
              items: [
                "**Problema descrito pelo cliente:** “aposentadoria negada pelo INSS o que fazer”, “fui demitido sem receber as verbas”, “nome negativado indevidamente”.",
                "**Área de atuação com localização:** “advogado previdenciário em Vila Velha”, “advogado trabalhista em Vitória”.",
                "**Dúvida sobre direito ou procedimento:** “como funciona o divórcio consensual”, “quanto tempo demora um processo trabalhista”.",
              ],
            },
            {
              type: "p",
              text: "Evite termos que pedem preço ou gratuidade como motivação principal, como “advogado grátis” ou “advogado barato”. Além do risco de associar o anúncio a gratuidade, esses termos tendem a atrair contatos com baixa chance de contratação. Coloque-os como palavras-chave negativas.",
            },
            { type: "h3", text: "E o nome de outro escritório como palavra-chave?" },
            {
              type: "p",
              text: "Usar o nome de um concorrente para disparar o próprio anúncio é uma prática que o Provimento não menciona expressamente, mas que esbarra em dois pontos: a vedação a expressões de comparação (art. 3º, IV) e a possibilidade de configurar concorrência desleal, tipificada na Lei 9.279/1996. A leitura prudente é não usar nomes de outros escritórios ou advogados como palavra-chave e incluí-los como negativos quando aparecerem nos termos de busca.",
            },
            { type: "h3", text: "Como escrever o anúncio" },
            {
              type: "p",
              text: "No texto do anúncio valem todas as vedações do art. 3º. Uma regra simples ajuda: o anúncio deve explicar o que a pessoa vai encontrar ao clicar (uma orientação, um conteúdo, um canal de contato), e não prometer o que vai acontecer com o caso dela.",
            },
            {
              type: "table",
              head: ["Em vez de", "Prefira"],
              rows: [
                [
                  "“Advogado previdenciário nº 1. Aposentadoria garantida em 30 dias. Consulta grátis!”",
                  "“Aposentadoria negada pelo INSS? Entenda os próximos passos com orientação jurídica.”",
                ],
                [
                  "“Divórcio rápido a partir de R$ 1.500 em até 10x.”",
                  "“Divórcio consensual: veja como funciona e quais documentos reunir.”",
                ],
                [
                  "“Já ganhamos mais de 300 ações contra bancos.”",
                  "“Cobrança indevida no cartão? Saiba o que diz o Código de Defesa do Consumidor.”",
                ],
                [
                  "“O escritório trabalhista mais completo da cidade.”",
                  "“Atuação em direito do trabalho em Vitória. Fale com a equipe pelo WhatsApp.”",
                ],
                [
                  "“Especialista em direito de família” (sem título)",
                  "“Atuação em direito de família e sucessões.”",
                ],
              ],
            },
            { type: "h3", text: "Vídeo no YouTube: atenção" },
            {
              type: "p",
              text: "O mesmo Anexo Único veda o anúncio ostensivo em plataformas de vídeo. Na prática, isso afasta formatos que interrompem o vídeo que a pessoa está assistindo para oferecer o serviço. Um canal do escritório com conteúdo informativo continua permitido, como o Anexo prevê para lives e YouTube, desde que o conteúdo respeite o Código de Ética e o Provimento.",
            },
            { type: "h3", text: "As regras do próprio Google também valem" },
            {
              type: "p",
              text: "Além da OAB, cada plataforma tem suas políticas. Os anúncios passam por revisão automática e podem ser reprovados por problemas de destino, como página lenta, link quebrado ou conteúdo que não corresponde ao anúncio. Antes de subir uma campanha, revise as Políticas do Google Ads e os requisitos de destino, indicados nas fontes.",
            },
          ],
        },
        {
          id: "meta-ads",
          title: "Meta Ads (Instagram e Facebook): onde mora o risco",
          summary: "Meta Ads: onde mora o risco",
          blocks: [
            {
              type: "p",
              text: "Nas redes sociais a maior parte dos anúncios é publicidade ativa, porque aparece no feed de pessoas que não buscaram o tema. O Anexo Único permite patrocínio e impulsionamento nas redes sociais, desde que a publicidade não contenha oferta de serviços jurídicos.",
            },
            {
              type: "p",
              text: "Essa frase gera mais dúvidas do que qualquer outra do Provimento. A leitura mais segura, que adotamos nas campanhas que operamos, é a seguinte:",
            },
            {
              type: "ul",
              items: [
                "**Pode:** impulsionar um conteúdo que explica um direito, um prazo ou um procedimento, com identificação do advogado e um canal de contato apresentado com sobriedade, como o Provimento admite no art. 4º, §3º.",
                "**Não pode:** impulsionar uma peça que vende o serviço, como “contrate um advogado para sua revisão de aposentadoria”, “garanta já seu direito” ou “fale agora e resolva seu caso”.",
                "**Também não pode, por ser publicidade ativa:** mencionar estrutura física do escritório, prometer resultados, citar casos concretos ou exibir bens (art. 6º).",
              ],
            },
            {
              type: "p",
              text: "Um exemplo concreto ajuda. Um carrossel com o título “Cinco sinais de que o seu benefício do INSS foi calculado errado”, com conteúdo realmente útil e, ao final, a identificação “Dra. Ana Souza, OAB/ES 00.000, atuação em direito previdenciário” e um link discreto para conversar, está dentro da leitura segura. O mesmo carrossel terminando em “Não perca dinheiro! Chame agora e recupere o que é seu” já carrega oferta e urgência.",
            },
            {
              type: "p",
              text: "A interpretação pode variar entre seccionais e Tribunais de Ética. Quando houver dúvida sobre uma peça específica, a consulta ao Tribunal de Ética e Disciplina da seccional é o caminho mais seguro, e muitas seccionais têm canal próprio para isso.",
            },
          ],
        },
        {
          id: "vedacoes",
          title: "O que nunca pode aparecer em um anúncio de advogado",
          summary: "O que nunca pode aparecer em um anúncio",
          blocks: [
            {
              type: "p",
              text: "Use esta lista como filtro antes de publicar qualquer peça, em qualquer plataforma:",
            },
            {
              type: "ul",
              items: [
                "Valor de honorários, preço de consulta, forma de pagamento, parcelamento, desconto ou gratuidade (art. 3º, I).",
                "Promessa de resultado, prazo garantido ou percentual de êxito (arts. 6º e 4º, §2º).",
                "Menção a casos concretos, decisões obtidas ou clientes atendidos (art. 4º, §2º).",
                "“Especialista” sem título certificado ou notória especialização (art. 3º, III).",
                "Superlativos e comparações: “melhor”, “nº 1”, “mais experiente”, “líder” (art. 3º, IV).",
                "Fotos ou menções à estrutura física do escritório em anúncios de feed (art. 6º).",
                "Ostentação de carros, viagens, relógios ou estilo de vida (art. 6º, parágrafo único).",
                "Brasão ou símbolos oficiais da OAB (art. 5º, §2º).",
                "Prêmios ou rankings pagos (art. 5º, §1º).",
                "Seguidores, curtidas ou alcance comprados (art. 4º, §5º).",
                "Anúncio que interrompe vídeo para oferecer o serviço (Anexo Único).",
              ],
            },
          ],
        },
        {
          id: "landing-page-whatsapp",
          title: "A campanha não termina no clique: landing page e WhatsApp",
          summary: "Landing page e WhatsApp",
          blocks: [
            {
              type: "p",
              text: "Um anúncio correto pode levar a uma página que repete tudo o que o anúncio evitou. As mesmas vedações valem para a landing page, que também é publicidade do escritório (veja também [Landing pages jurídicas que conduzem a conversa certa](/conteudos/landing-pages-juridicas)). Uma landing page jurídica alinhada ao Provimento costuma ter:",
            },
            {
              type: "ul",
              items: [
                "título informativo, ligado à dúvida que gerou o clique;",
                "identificação do advogado responsável, com número de inscrição na OAB;",
                "explicação clara do tema, sem promessas e sem depoimentos sobre resultados;",
                "canal de contato apresentado com discrição;",
                "política de privacidade e aviso de cookies.",
              ],
            },
            {
              type: "p",
              text: "No atendimento, o Anexo Único permite chatbots para facilitar a comunicação e coletar dados, desde que não afastem a pessoalidade do serviço nem substituam a imagem, o poder de decisão e a responsabilidade do advogado. Ele também diz que não é admitido o uso indiscriminado de aplicativos que respondam automaticamente a consultas jurídicas de quem ainda não é cliente. Na prática, um assistente no WhatsApp pode receber a pessoa, fazer perguntas de triagem e agendar uma conversa. A orientação jurídica sobre o caso deve vir do advogado.",
            },
            {
              type: "p",
              text: "Na nossa operação, o ponto em que mais escritórios perdem contratos não é o anúncio, e sim o intervalo entre o contato e a primeira resposta. Uma campanha ética e bem segmentada gera contatos qualificados. Se ninguém responde no mesmo dia, boa parte deles procura outro escritório. Por isso tratamos roteiro de primeiro atendimento e tempo de resposta como parte da campanha, e não como um assunto separado, como mostramos em [Como construir previsibilidade na aquisição do seu escritório](/conteudos/previsibilidade-na-aquisicao-juridica).",
            },
          ],
        },
        {
          id: "lgpd",
          title: "LGPD: pixel, cookies e formulários",
          summary: "LGPD: pixel, cookies e formulários",
          blocks: [
            {
              type: "p",
              text: "Campanhas pagas dependem de dados: o pixel da Meta, a tag do Google, os formulários das landing pages. Tudo isso está sujeito à Lei Geral de Proteção de Dados (Lei 13.709/2018). Três cuidados evitam a maioria dos problemas:",
            },
            {
              type: "ol",
              items: [
                "**Aviso de cookies e política de privacidade.** A landing page deve informar quais dados coleta, para quê e com quem compartilha, incluindo as plataformas de anúncio. O Guia Orientativo da ANPD sobre cookies é a melhor referência para montar esse aviso.",
                "**Peça só o necessário.** Nome e telefone costumam bastar para o primeiro contato. Quanto menos dado o formulário pede, menor o risco e, em geral, maior a taxa de preenchimento.",
                "**Cuidado redobrado com dados sensíveis.** A LGPD trata dados de saúde como dados pessoais sensíveis (art. 5º, II), com regras mais rígidas de tratamento (art. 11). Em campanhas de direito previdenciário, por exemplo, o formulário não deve pedir laudo, CID ou diagnóstico antes da conversa com o advogado. Essa informação pode ser colhida depois, já na relação profissional e com o devido cuidado.",
              ],
            },
          ],
        },
        {
          id: "revisao-provimento",
          title: "O que muda com a revisão do Provimento 205",
          summary: "O que muda com a revisão do Provimento 205",
          blocks: [
            {
              type: "p",
              text: "Desde 2025, o Conselho Federal da OAB revisa o Provimento 205/2021. Em 8 de dezembro de 2025, a OAB informou que a atualização entrou na fase final, depois de um encontro com presidentes dos Tribunais de Ética e corregedores. Segundo a corregedora nacional, não há necessidade de grandes reformas, e sim de um aperfeiçoamento do texto.",
            },
            {
              type: "p",
              text: "Até a data desta atualização, não localizamos no site da OAB a publicação de um novo provimento. Isso significa que **o Provimento 205/2021 continua em vigor** e que qualquer mudança só passa a valer depois de aprovada e publicada oficialmente. Os temas debatidos incluem os conceitos de marketing jurídico e captação, parâmetros éticos, transparência e mecanismos de fiscalização mais uniformes entre as seccionais.",
            },
            {
              type: "p",
              text: "Para quem anuncia, a orientação prática é simples: campanhas que já seguem a lógica de informar, e não de vender, dificilmente serão afetadas por um texto que, segundo a própria OAB, aperfeiçoa as regras atuais. Vamos atualizar este guia quando o novo texto for publicado.",
            },
          ],
        },
        {
          id: "como-a-scale-faz",
          title: "Como a Scale monta campanhas jurídicas dentro das regras",
          summary: "Como a Scale monta campanhas dentro das regras",
          blocks: [
            {
              type: "p",
              text: "A Scale Company já atendeu mais de 700 escritórios de advocacia. Ao longo desse trabalho, consolidamos um processo em seis etapas que equilibra resultado e conformidade:",
            },
            {
              type: "ol",
              items: [
                "**Mapa de buscas por área e cidade.** Listamos as dúvidas reais que as pessoas digitam sobre a área do escritório, separadas por intenção: quem quer entender um direito e quem já procura um advogado.",
                "**Lista de negativas desde o primeiro dia.** Termos como “grátis”, “barato”, “modelo de petição”, “concurso” e nomes de outros escritórios entram como negativos para filtrar curiosos e evitar riscos éticos.",
                "**Revisão de cada anúncio contra o checklist do Provimento.** Nenhuma peça sobe sem passar pela lista de vedações acima.",
                "**Landing page informativa.** A página explica o tema, identifica o advogado e oferece um canal de contato, sem promessas.",
                "**Roteiro de atendimento.** O escritório recebe um roteiro de primeiro contato e acompanha o tempo de resposta.",
                "**Medição pelo contrato, não pelo clique.** Acompanhamos custo por contato e custo por contrato fechado, e ajustamos a campanha com base nos termos de busca que geram clientes de verdade.",
              ],
            },
          ],
        },
        {
          id: "checklist",
          title: "Checklist final antes de publicar",
          summary: "Checklist final antes de publicar",
          blocks: [
            {
              type: "ol",
              items: [
                "O anúncio responde a uma dúvida real ou a uma busca do cliente?",
                "Todo dado citado é verdadeiro e comprovável?",
                "Não há valor, gratuidade, desconto ou forma de pagamento?",
                "Não há promessa de resultado, prazo garantido ou caso concreto?",
                "Não há superlativo, comparação ou “especialista” sem título?",
                "Se for anúncio de feed, não há estrutura do escritório nem ostentação?",
                "O advogado está identificado com a inscrição na OAB?",
                "A landing page segue as mesmas regras do anúncio?",
                "A página tem política de privacidade e aviso de cookies, e o formulário pede só o necessário?",
                "Há um responsável pela primeira resposta no mesmo dia?",
              ],
            },
          ],
        },
      ]}
      faq={[
        {
          question: "Advogado pode anunciar no Google?",
          answer:
            "Sim. O Anexo Único do Provimento 205/2021 permite o uso de palavras-chave quando o anúncio responde a uma busca iniciada pelo potencial cliente e o texto respeita o Código de Ética e o Provimento.",
        },
        {
          question: "Advogado pode impulsionar post no Instagram?",
          answer:
            "Pode, desde que o post não contenha oferta de serviços jurídicos. Impulsionar conteúdo informativo, com identificação do advogado e um canal de contato discreto, é a leitura mais segura.",
        },
        {
          question: "Posso colocar o valor da consulta ou “consulta grátis” no anúncio?",
          answer:
            "Não. O art. 3º, I, veda a referência a valores de honorários, forma de pagamento, gratuidade ou descontos como forma de captação.",
        },
        {
          question: "Posso anunciar em vídeo no YouTube?",
          answer:
            "Um canal com conteúdo informativo é permitido. Já o anúncio ostensivo em plataformas de vídeo, que interrompe o conteúdo para oferecer o serviço, é vedado pelo Anexo Único.",
        },
        {
          question: "Posso usar o nome de outro escritório como palavra-chave?",
          answer:
            "Não recomendamos. A prática esbarra na vedação a comparações e pode configurar concorrência desleal.",
        },
        {
          question: "Se a agência criar um anúncio irregular, quem responde?",
          answer:
            "O advogado. O art. 1º, §1º, do Provimento atribui a responsabilidade pelas informações aos profissionais identificados e, no caso de sociedade, aos sócios administradores.",
        },
        {
          question: "Qual é a punição para publicidade irregular?",
          answer:
            "A captação indevida é infração disciplinar prevista no art. 34, IV, do Estatuto da Advocacia, e a sanção prevista para ela no art. 36 é a censura. O processo corre no Tribunal de Ética e Disciplina da seccional.",
        },
        {
          question: "O Provimento 205/2021 ainda vale em 2026?",
          answer:
            "Sim. A OAB revisa o texto desde 2025, mas, até a data desta atualização, não localizamos a publicação de um novo provimento. Enquanto isso não acontecer, as regras do 205/2021 seguem valendo.",
        },
      ]}
      notice="Este conteúdo tem caráter informativo e não substitui a consulta ao Tribunal de Ética e Disciplina da sua seccional sobre peças específicas."
      cta={{
        title: "Quer revisar as campanhas do seu escritório com esse checklist?",
        text: "[Agende um diagnóstico](/servicos) com o time da Scale Company e veja como estruturamos tráfego pago, landing page e atendimento dentro das regras da OAB.",
      }}
      sources={[
        "Conselho Federal da OAB. [Provimento nº 205/2021, com Anexo Único](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021).",
        "Conselho Federal da OAB. [Atualização do Provimento do Marketing Jurídico entra na fase final após encontro com presidentes dos TEDs](https://www.oab.org.br/noticia/63703), 8 dez. 2025.",
        "Conselho Federal da OAB. [Grupo de trabalho da OAB atualizará normas sobre publicidade na advocacia](https://www.oab.org.br/noticia/63140/grupo-de-trabalho-da-oab-atualizara-normas-sobre-publicidade-na-advocacia).",
        "Lei nº 8.906/1994 (Estatuto da Advocacia e da OAB), arts. 34 e 36.",
        "Código de Ética e Disciplina da OAB (Resolução CFOAB nº 02/2015), arts. 39 e 40.",
        "Lei nº 13.709/2018 (Lei Geral de Proteção de Dados), arts. 5º e 11.",
        "Lei nº 9.279/1996 (Propriedade Industrial), dispositivos sobre concorrência desleal.",
        "Autoridade Nacional de Proteção de Dados. Guia Orientativo sobre cookies e proteção de dados pessoais.",
        "Google. [Políticas do Google Ads](https://support.google.com/adspolicy/answer/6008942?hl=pt-BR).",
        "Google. [Requisitos de destino](https://support.google.com/adspolicy/answer/6368661?hl=pt-BR).",
      ]}
      related={[
        {
          category: "Tráfego pago",
          title: "Google Ads para advogados: da intenção de busca ao contrato",
          text: "O que priorizar em campanhas de pesquisa para atrair oportunidades qualificadas.",
          href: "/conteudos/google-ads-para-advogados",
          image: "/images/article-google-ads/cover.png",
        },
        {
          category: "Conversão",
          title: "Landing pages jurídicas que conduzem a conversa certa",
          text: "Uma página eficiente une mensagem, autoridade e um caminho simples até o atendimento.",
          href: "/conteudos/landing-pages-juridicas",
          image: "/images/article-landing-pages/cover.png",
        },
        {
          category: "Aquisição jurídica",
          title: "Como construir previsibilidade na aquisição do seu escritório",
          text: "Os fundamentos para transformar procura em uma operação comercial com critério.",
          href: "/conteudos/previsibilidade-na-aquisicao-juridica",
          image: "/images/article-predictability/cover.png",
        },
      ]}
    />
  );
}
