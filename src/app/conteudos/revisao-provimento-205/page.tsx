import type { Metadata } from "next";
import ArticleTemplate from "@/components/ArticleTemplate";

const path = "/conteudos/revisao-provimento-205";
const title = "Revisão do Provimento 205: o que já se sabe (2026) | Scale";
const description =
  "A OAB anunciou em dezembro de 2025 a fase final da revisão do Provimento 205, mas ainda não publicou texto novo. Veja o que não muda e o que revisar.";
const cover = "/images/article-revisao-provimento-205/cover.jpg";
const coverAlt = "Advogada lendo um documento ao lado de uma estátua da Justiça";

const publishedAt = "2026-12-18T14:45:00-03:00";
const updatedAt = "2026-12-18T14:45:00-03:00";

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

export default function RevisaoProvimento205Article() {
  return (
    <ArticleTemplate
      number="06"
      path={path}
      publishedAt={publishedAt}
      updatedAt={updatedAt}
      readingTime="Leitura de cerca de 9 minutos"
      category="Notícia"
      title="Revisão do Provimento 205: o que já se sabe e o que não muda"
      description={description}
      cover={cover}
      coverAlt={coverAlt}
      coverCredit={{
        author: "Pavel Danilyuk",
        href: "https://www.pexels.com/photo/8111888/",
        source: "Pexels",
      }}
      introLabel="Resposta curta:"
      intro="a revisão do Provimento 205 ainda não terminou, e as regras de 2021 seguem valendo para todo anúncio de advogado. O grupo de trabalho do Conselho Federal da OAB começou em maio de 2025 e, em 8 de dezembro de 2025, a entidade informou que a atualização tinha chegado à fase final. Em consulta ao site da OAB em 15 de dezembro de 2026, não encontramos provimento substituto publicado."
      lead={[
        "Quem esperava uma mudança grande pode ajustar a expectativa. A corregedora nacional da OAB descreveu o trabalho como “aperfeiçoamento do texto, uma adequação”, e a minuta apresentada em outubro de 2025 mantém a mesma estrutura de artigos do texto atual. Para o escritório, o caminho mais seguro é usar bem as regras de hoje. Neste artigo: as etapas da revisão com fonte oficial, o que a minuta mostra, o que nenhuma revisão do Provimento altera e uma lista de 10 itens para conferir nas peças que estão no ar.",
      ]}
      tocLimit={8}
      sections={[
        {
          id: "resumo",
          title: "Resumo em quatro pontos",
          summary: "Resumo em quatro pontos",
          blocks: [
            {
              type: "ul",
              items: [
                "**O Provimento 205/2021 vale hoje.** Nenhum texto novo foi publicado até 15/12/2026, data da nossa última consulta.",
                "**A OAB anunciou a fase final em 8 de dezembro de 2025**, conduzida por um grupo de trabalho do Conselho Federal, sem prazo oficial para terminar.",
                "**A OAB fala em aperfeiçoar, não em reformar.** A entidade não divulgou quais dispositivos vão mudar, e a minuta de outubro de 2025 mantém a estrutura do texto atual.",
                "**A base da regra não depende do Provimento.** A vedação à captação de clientela está no Estatuto da Advocacia, que é lei federal, e o Código de Ética tem capítulo próprio sobre publicidade.",
              ],
            },
          ],
        },
        {
          id: "situacao-hoje",
          title: "Qual é a situação do Provimento 205/2021 hoje?",
          summary: "A situação do Provimento 205/2021 hoje",
          blocks: [
            {
              type: "p",
              text: "O Provimento 205/2021 foi aprovado pelo Conselho Pleno da OAB em 15 de julho de 2021, atualizando as regras do Provimento 94/2000. Foi ele que trouxe os conceitos de marketing jurídico, publicidade ativa e passiva e captação de clientela, permitiu anúncios pagos em meios não vedados pelo Código de Ética e criou o Comitê Regulador do Marketing Jurídico.",
            },
            {
              type: "p",
              text: "Quatro anos depois, a OAB decidiu revisar o texto. A justificativa oficial é adaptar a norma às novas ferramentas digitais e às práticas de comunicação que surgiram desde 2021, sem abrir mão dos princípios da profissão. Até a revisão terminar, porém, o texto de 2021 é o único em vigor, e é com base nele que os Tribunais de Ética e Disciplina julgam as representações (art. 70, §1º, do Estatuto da Advocacia).",
            },
            {
              type: "p",
              text: "Na prática, o que conta é o ato publicado. A data de vigência costuma vir no próprio texto, como aconteceu em 2021, quando a OAB anunciou que as regras valeriam 30 dias após a publicação. Debate em encontro, minuta em apresentação ou post sobre “as novas regras” não altera o que um Tribunal de Ética aplica hoje.",
            },
          ],
        },
        {
          id: "linha-do-tempo",
          title: "Linha do tempo da revisão do Provimento 205",
          summary: "Linha do tempo da revisão",
          blocks: [
            {
              type: "table",
              head: ["Data", "O que aconteceu", "Fonte"],
              rows: [
                [
                  "15/07/2021",
                  "O Conselho Pleno aprova o Provimento 205/2021, que atualiza o Provimento 94/2000",
                  "Notícia da OAB, 15/07/2021",
                ],
                [
                  "26/05/2025",
                  "O Plenário do Conselho Federal aprova a criação de um grupo de trabalho para revisar o Provimento, formalizado pela Portaria 806/2025",
                  "Notícia da OAB, 01/06/2025",
                ],
                [
                  "15/10/2025",
                  "Em encontro de presidentes de Tribunais de Ética e corregedores em Maceió, o Conselho Federal apresenta um conjunto de propostas de atualização",
                  "Notícia da OAB, 15/10/2025",
                ],
                [
                  "08/12/2025",
                  "Em novo encontro, virtual, a OAB informa que a atualização entrou na fase final",
                  "Notícia da OAB, 08/12/2025",
                ],
                [
                  "Até 15/12/2026",
                  "Não localizamos publicação de provimento novo no site da OAB",
                  "Consulta da Scale ao site da OAB",
                ],
              ],
            },
            {
              type: "p",
              text: "O grupo de trabalho é coordenado por Christina Cordeiro, secretária-geral adjunta do Conselho Federal e corregedora nacional, e reúne conselheiros federais das cinco regiões do país. Segundo a OAB, a composição plural busca ouvir diferentes visões da advocacia. As etapas de outubro e dezembro de 2025 foram discutidas em encontros com presidentes dos Tribunais de Ética e corregedores das seccionais, que aplicam as regras no dia a dia.",
            },
          ],
        },
        {
          id: "o-que-ja-se-sabe",
          title: "O que já se sabe sobre o novo texto?",
          summary: "O que já se sabe sobre o novo texto",
          blocks: [
            {
              type: "p",
              text: "Além das notícias, a OAB publicou um documento chamado “Apresentação das propostas relativas à atualização do Provimento n. 205/2021”, ligado ao encontro de outubro de 2025. Ele é uma proposta, e não norma, e pode ter mudado depois das contribuições de dezembro. Juntando esse documento às notícias, dá para separar o que é fato do que é especulação.",
            },
            {
              type: "figure",
              src: "/images/article-revisao-provimento-205/livro-juridico.jpg",
              alt: "Livro jurídico aberto sobre pasta de documentos, com estátua da Justiça na mesa",
              credit: {
                author: "Karola G",
                href: "https://www.pexels.com/photo/7876088/",
                source: "Pexels",
              },
            },
            { type: "h3", text: "O que as fontes oficiais dizem" },
            {
              type: "ul",
              items: [
                "**O tom é de ajuste.** No encontro de 8 de dezembro de 2025, a corregedora nacional disse que não há necessidade de grandes reformas, e sim de aperfeiçoamento e adequação do texto.",
                "**O ponto de partida é o texto atual.** Ao noticiar os encontros, a OAB lembrou o que o Provimento 205 já faz: define marketing jurídico, marketing de conteúdos jurídicos, publicidade profissional e captação de clientela, fixa limites, transparência e autorresponsabilidade e prevê mecanismos de fiscalização para aplicar as regras de forma uniforme no Sistema OAB. As notícias não dizem quais desses pontos vão mudar.",
                "**Reputação da profissão.** Na apresentação das propostas, em outubro de 2025, o Conselho Federal destacou que conteúdos capazes de afetar a imagem da advocacia devem seguir as diretrizes do provimento, mesmo quando não tratam diretamente do exercício profissional. Essa regra já está no art. 7º do Provimento atual e aparece mantida no art. 7º da minuta.",
                "**A minuta mantém a espinha do texto atual.** O documento de propostas segue a mesma organização do Provimento 205/2021: conceitos, vedações, anúncios, rankings, estrutura física e ostentação, coworking, Comitê Regulador e um Anexo Único com regras para chatbots, palavras-chave, lives, YouTube e redes sociais.",
                "**Sem prazo.** Nenhuma das notícias oficiais informa data para a aprovação ou para a vigência do novo texto. Em dezembro de 2025, a OAB informou que os aprimoramentos discutidos no encontro foram aprovados pelos participantes e que as contribuições seriam consolidadas pelo grupo de trabalho.",
              ],
            },
            { type: "h3", text: "O que ainda é especulação" },
            {
              type: "p",
              text: "Circulam na internet listas de “novas regras” para vídeos curtos, influenciadores, inteligência artificial e impulsionamento. A minuta de outubro de 2025 não menciona influenciadores nem inteligência artificial: fala em chatbots, ferramentas tecnológicas, lives e vídeos. Se algum desses temas aparecer no texto aprovado, atualizamos este artigo. Por ora, nenhuma fonte oficial traz essa redação. Trate essas listas como opinião de quem escreveu, e não como norma.",
            },
            {
              type: "p",
              text: "Sobre inteligência artificial, a referência oficial que existe hoje é outra: a recomendação do Conselho Federal sobre o uso de IA generativa na prática jurídica, publicada em novembro de 2024, que trata de legislação aplicável, confidencialidade dos dados dos clientes e ética.",
            },
          ],
        },
        {
          id: "o-que-nao-muda",
          title: "O que não muda, com ou sem o novo provimento",
          summary: "O que não muda, com ou sem o novo provimento",
          blocks: [
            {
              type: "p",
              text: "Parte das regras de publicidade não está no Provimento e, por isso, não depende da revisão. Um provimento regulamenta; ele não revoga lei nem o Código de Ética.",
            },
            {
              type: "ul",
              items: [
                "**A captação indevida continua sendo infração.** O art. 34, inciso IV, do Estatuto da Advocacia (Lei 8.906/1994) define como infração disciplinar angariar ou captar causas, com ou sem intervenção de terceiros. Só uma lei federal muda isso.",
                "**O sigilo profissional continua valendo.** Violar sigilo profissional sem justa causa também é infração (art. 34, VII, do Estatuto), o que limita o uso de histórias de clientes em qualquer conteúdo.",
                "**O Código de Ética tem capítulo próprio sobre publicidade.** O Capítulo VIII do Código de Ética e Disciplina (Resolução 02/2015), do art. 39 ao art. 47-A, trata da publicidade profissional. O art. 40 lista os meios vedados, como rádio e televisão, outdoor e mala direta para captar clientela, e o art. 44 diz o que deve e o que pode constar na publicidade, como o número de inscrição na OAB.",
                "**A lógica de informar, e não de vender.** O art. 39 do Código de Ética já exige caráter meramente informativo, discrição e sobriedade. Nada nas fontes oficiais sugere o abandono desse princípio, e o presidente da OAB disse, em junho de 2025, que a atualização não abre mão “da ética, da sobriedade e da confiança pública”.",
                "**A responsabilidade é do advogado.** Pelo Provimento atual, os profissionais identificados respondem pelas informações divulgadas e precisam comprovar a veracidade quando a OAB pedir (art. 1º, §§1º e 2º). Agência, sócio de marketing ou ferramenta não assumem essa responsabilidade.",
              ],
            },
          ],
        },
        {
          id: "visao-da-scale",
          title: "A visão da Scale: o que muda na prática para quem anuncia",
          summary: "A visão da Scale para quem anuncia",
          blocks: [
            {
              type: "p",
              text: "Na nossa operação com escritórios de advocacia, vemos dois comportamentos diante da revisão. Há quem pause tudo esperando o texto novo, e há quem aproveite a incerteza para testar peças mais agressivas, apostando que “as regras vão afrouxar”. Os dois perdem.",
            },
            {
              type: "p",
              text: "Quem pausa perde meses de procura. A busca por advogado no Google não espera o Conselho Federal: as pessoas continuam pesquisando sobre aposentadoria negada, demissão, divórcio e cobrança indevida todos os dias. Uma campanha que responde a essas dúvidas de forma informativa está dentro do Provimento atual e, pelo que a OAB tem dito, deve continuar dentro do próximo.",
            },
            {
              type: "p",
              text: "Quem aposta no afrouxamento corre o risco contrário. Em regra, a conduta é analisada pela norma vigente na época da veiculação. E nada do que a OAB divulgou aponta para regras mais brandas: a corregedora nacional falou em aperfeiçoar o texto, e a minuta mantém, no art. 6º, as vedações a promessa de resultado, casos concretos e ostentação.",
            },
            {
              type: "p",
              text: "Por isso, a nossa recomendação é a mesma que seguimos nas campanhas que operamos: tratar o Provimento 205/2021 como piso, documentar os critérios de cada peça e acompanhar a publicação oficial. Quando o novo texto sair, quem tem esse registro sabe exatamente quais peças revisar.",
            },
          ],
        },
        {
          id: "o-que-revisar-agora",
          title: "O que o escritório pode revisar agora",
          summary: "O que o escritório pode revisar agora",
          blocks: [
            {
              type: "p",
              text: "Use esta lista para revisar as peças que estão no ar. Ela vale para o texto atual e prepara o escritório para qualquer ajuste:",
            },
            {
              type: "ol",
              items: [
                "**Anúncios de busca:** nenhum texto com valor de honorários, gratuidade, parcelamento ou desconto (art. 3º, I).",
                "**Promessas:** nenhuma promessa de resultado, prazo garantido ou percentual de êxito (art. 6º).",
                "**Casos concretos:** nenhuma menção a decisões obtidas ou a casos concretos de clientes (arts. 4º, §2º, e 6º).",
                "**Títulos:** “especialista” só com título certificado ou notória especialização (art. 3º, III).",
                "**Superlativos:** sem “o melhor”, “nº 1”, “referência” ou comparações com outros escritórios (art. 3º, IV).",
                "**Redes sociais:** impulsionamento só de conteúdo informativo, sem oferta de serviços jurídicos (Anexo Único).",
                "**Feed e stories:** nada de estrutura do escritório em publicidade ativa, nem ostentação de bens em qualquer publicidade (art. 6º).",
                "**Atendimento automatizado:** chatbot pode facilitar a comunicação, mas não pode afastar a pessoalidade do serviço, e aplicativos não podem responder automaticamente, de forma indiscriminada, consultas jurídicas de quem ainda não é cliente (Anexo Único).",
                "**Identificação:** cada peça traz o nome e o número de inscrição na OAB do advogado ou da sociedade (art. 44 do Código de Ética).",
                "**Registro:** guarde a data de veiculação e o critério usado em cada peça. Se o novo texto mudar algo, você sabe o que precisa ser revisto.",
              ],
            },
            {
              type: "p",
              text: "Para o detalhe de cada dispositivo aplicado a Google Ads, Meta Ads, landing page e WhatsApp, veja o nosso guia [Tráfego pago para advogados: o que a OAB permite](/conteudos/trafego-pago-para-advogados-oab). Para a estrutura de campanhas de pesquisa, leia [Google Ads para advogados: da intenção de busca ao contrato](/conteudos/google-ads-para-advogados).",
            },
          ],
        },
        {
          id: "como-acompanhar",
          title: "Como acompanhar a publicação do novo provimento",
          summary: "Como acompanhar a publicação",
          blocks: [
            {
              type: "p",
              text: "Três fontes oficiais bastam. Evite tirar conclusões de prints e resumos em redes sociais:",
            },
            {
              type: "ul",
              items: [
                "**Notícias do Conselho Federal**, no site da OAB: é onde saíram todas as etapas da revisão até agora.",
                "**[Diário Eletrônico da OAB](https://deoab.oab.org.br/)**: é onde os atos normativos são publicados oficialmente. A data de publicação define a contagem da vigência.",
                "**[Comitê Regulador do Marketing Jurídico](https://marketingjuridico.oab.org.br/)**: órgão consultivo criado pelo art. 9º do Provimento, com cartilha de dúvidas e canal para consultas.",
              ],
            },
            {
              type: "p",
              text: "Quando o texto for publicado, vamos atualizar este artigo e o guia de tráfego pago com o que mudou, dispositivo por dispositivo.",
            },
          ],
        },
      ]}
      faq={[
        {
          question: "O Provimento 205/2021 ainda está em vigor?",
          answer:
            "Sim. A OAB revisa o texto desde 2025, mas nenhum ato substituto apareceu no site da OAB até a nossa checagem de 15/12/2026. Enquanto isso não acontecer, as regras de 2021 continuam valendo.",
        },
        {
          question: "Quando o novo provimento da OAB entra em vigor?",
          answer:
            "Não há data oficial. Em dezembro de 2025, a OAB informou que a revisão entrou na fase final, sem prazo para conclusão. A vigência só começa depois da aprovação e da publicação oficial, na data que o próprio texto indicar.",
        },
        {
          question: "O novo provimento vai liberar anúncio com preço ou “consulta grátis”?",
          answer:
            "Nada nas fontes oficiais indica isso. A OAB fala em aperfeiçoar o texto atual, que veda a menção a honorários, gratuidade e descontos como forma de captação.",
        },
        {
          question: "Posso usar as “novas regras” que vi em blogs e redes sociais?",
          answer:
            "Não como norma. A única redação oficial disponível é a minuta de outubro de 2025, que é proposta. Use o Provimento 205/2021 como referência até a publicação do novo texto.",
        },
        {
          question: "O que acontece com anúncios publicados antes da mudança?",
          answer:
            "Em regra, a conduta é analisada pela norma vigente na época da veiculação. Por isso, cumprir o texto atual é o que protege as peças que já estão no ar.",
        },
        {
          question: "Quem responde se a agência fizer um anúncio irregular?",
          answer:
            "O advogado. O art. 1º do Provimento atribui a responsabilidade pelas informações aos profissionais identificados na publicidade.",
        },
        {
          question: "Qual é a consequência de uma publicidade irregular?",
          answer:
            "A captação indevida é infração disciplinar (art. 34, IV, do Estatuto), punida com censura (art. 36). O Código de Ética também admite termo de ajustamento de conduta para encerrar a publicidade irregular (art. 47-A).",
        },
        {
          question: "Onde tiro dúvida sobre publicidade?",
          answer:
            "O Tribunal de Ética e Disciplina da sua seccional responde consultas formuladas em tese (art. 71, II, do Código de Ética). O Comitê Regulador do Marketing Jurídico do Conselho Federal também tem canal para dúvidas.",
        },
      ]}
      notice="Este conteúdo tem caráter informativo e não substitui a consulta ao Tribunal de Ética e Disciplina da sua seccional."
      cta={{
        title: "Quer revisar as campanhas do seu escritório antes do novo texto?",
        text: "[Agende um diagnóstico](/servicos) com o time da Scale Company e veja como organizamos anúncios, landing pages e atendimento dentro das regras da OAB.",
      }}
      sources={[
        "Conselho Federal da OAB. [Provimento nº 205/2021](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021). Consultado em 15/12/2026.",
        "Conselho Federal da OAB. [Conselho Pleno da OAB aprova novo provimento sobre a publicidade na advocacia](https://www.oab.org.br/noticia/59000/conselho-pleno-da-oab-aprova-novo-provimento-sobre-a-publicidade-na-advocacia), 15/07/2021.",
        "Conselho Federal da OAB. [Grupo de trabalho da OAB atualizará normas sobre publicidade na advocacia](https://www.oab.org.br/noticia/63140/grupo-de-trabalho-da-oab-atualizara-normas-sobre-publicidade-na-advocacia), 01/06/2025.",
        "Conselho Federal da OAB. [Conselho Federal promove debate sobre atuação ética e modernização das regras de publicidade](https://www.oab.org.br/noticia/63524/conselho-federal-promove-debate-sobre-atuacao-etica-e-modernizacao-das-regras-de-publicidade), 15/10/2025.",
        "Conselho Federal da OAB. [Atualização do Provimento do Marketing Jurídico entra na fase final após encontro com presidentes dos TEDs](https://www.oab.org.br/noticia/63703/atualizacao-do-provimento-do-marketing-juridico-entra-na-fase-final-apos-encontro-com-presidentes-dos-teds), 08/12/2025.",
        "Conselho Federal da OAB. [Apresentação das propostas relativas à atualização do Provimento n. 205/2021](https://s.oab.org.br/arquivos/2025/10/b0a81d83-3467-41bf-8eed-083a117267cb.pdf), out. 2025.",
        "Conselho Federal da OAB. [Confira a versão final da recomendação do CFOAB sobre o uso de IA na prática jurídica](https://www.oab.org.br/noticia/62711/confira-versao-final-da-recomendacao-do-cfoab-sobre-o-uso-de-ia-na-pratica-juridica), 13/11/2024.",
        "Conselho Federal da OAB. [Cartilha oferece esclarecimentos e diretrizes éticas sobre publicidade para advogados](https://www.oab.org.br/noticia/62451/cartilha-oferece-esclarecimentos-e-diretrizes-eticas-sobre-publicidade-para-advogados), 22/07/2024.",
        "Conselho Federal da OAB. [Comitê Regulador do Marketing Jurídico](https://marketingjuridico.oab.org.br/).",
        "[Lei nº 8.906/1994](https://www.planalto.gov.br/ccivil_03/leis/l8906.htm) (Estatuto da Advocacia e da OAB), arts. 34, 36 e 70. Consultada em 15/12/2026.",
        "Conselho Federal da OAB. [Código de Ética e Disciplina (Resolução nº 02/2015)](https://www.oab.org.br/leisnormas/legislacao/resolucoes/02-2015), arts. 39 a 47-A e 71. Consultado em 15/12/2026.",
      ]}
      related={[
        {
          category: "Tráfego pago",
          title: "Tráfego pago para advogados: o que a OAB permite",
          text: "O que o Provimento 205/2021 permite e proíbe no Google Ads e no Instagram, com exemplos de anúncios e checklist.",
          href: "/conteudos/trafego-pago-para-advogados-oab",
          image: "/images/article-trafego-pago-oab/cover.jpg",
        },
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
      ]}
    />
  );
}
