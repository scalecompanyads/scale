import type { Metadata } from "next";
import ArticleTemplate from "@/components/ArticleTemplate";

const path = "/conteudos/ia-na-advocacia-oab";
const title = "IA na advocacia: o que a OAB decidiu em 2026 e como aplicar";
const description =
  "Veja o que a OAB decidiu sobre IA até 2026: Recomendação 001/2024, Plano Nacional e Resolução 16/2026, e o que muda no escritório e no marketing.";
const cover = "/images/article-ia-na-advocacia/cover.jpg";
const coverAlt = "Advogado usando notebook no escritório, com estátua da Justiça ao lado";

const publishedAt = "2026-12-23T00:05:00-03:00";
const updatedAt = "2026-12-23T00:05:00-03:00";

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

export default function IaNaAdvocaciaOabArticle() {
  return (
    <ArticleTemplate
      number="08"
      path={path}
      publishedAt={publishedAt}
      updatedAt={updatedAt}
      readingTime="Leitura de cerca de 9 minutos"
      category="Notícia"
      title="IA na advocacia: o que a OAB já decidiu em 2026 e como aplicar no escritório"
      description={description}
      cover={cover}
      coverAlt={coverAlt}
      coverCredit={{
        author: "Pavel Danilyuk",
        href: "https://www.pexels.com/photo/8112110/",
        source: "Pexels",
      }}
      introLabel="Resposta curta:"
      intro="a OAB não proíbe o uso de inteligência artificial na advocacia. O que existe, até dezembro de 2026, é um conjunto de orientações que vão na mesma direção: o advogado pode usar IA generativa, mas continua responsável por tudo o que ela produz, precisa proteger o sigilo dos dados do cliente, deve revisar cada resultado e precisa avisar o cliente quando usar IA no caso dele. A base é a Recomendação nº 001/2024 do Conselho Federal, que em 2026 ganhou um plano nacional e uma nova resolução."
      lead={[
        "A notícia mais recente é a Resolução 16/2026, noticiada pelo Conselho Federal em 20 de novembro de 2026. Ela não regula o advogado que usa IA, e sim as empresas que vendem soluções de IA jurídica: define como a OAB pode firmar termos de ajustamento de conduta com elas. Para o escritório, o recado prático é outro: a Ordem está de olho em ferramentas que prometem substituir advogados, em captação indevida e em publicidade que trate IA como serviço jurídico. Neste texto, separamos o que já está decidido, o que ainda está em discussão e o que muda na rotina do escritório e no marketing.",
      ]}
      tocLimit={8}
      sections={[
        {
          id: "resumo",
          title: "Resumo em cinco pontos",
          summary: "Resumo em cinco pontos",
          blocks: [
            {
              type: "ul",
              items: [
                "**Usar IA é permitido.** Nenhuma norma da OAB proíbe ferramentas como ChatGPT, Claude ou softwares jurídicos com IA. A Recomendação 001/2024 orienta como usar.",
                "**Sigilo vem primeiro.** O advogado deve zelar pelo sigilo dos dados inseridos em sistemas de IA e escolher ferramentas que permitam não usar esses dados para treino (itens 2.1 e 2.2).",
                "**Revisão humana é obrigatória.** A IA não pode fazer o julgamento profissional nem atividade privativa da advocacia sem supervisão (item 3.1), e o TED da OAB SP reforçou isso em 2026.",
                "**O cliente precisa saber.** A recomendação pede que o uso de IA seja comunicado por escrito ao cliente antes de começar (itens 4.1.1 e 4.2.1).",
                "**2026 trouxe plano e fiscalização.** O Plano Nacional de Integração da IA (junho) prevê um código de boas práticas, e a Resolução 16/2026 (novembro) mira as empresas de IA jurídica.",
              ],
            },
          ],
        },
        {
          id: "o-que-a-oab-decidiu",
          title: "O que a OAB decidiu sobre IA até dezembro de 2026?",
          summary: "O que a OAB decidiu até dezembro de 2026",
          blocks: [
            {
              type: "p",
              text: "A tabela abaixo organiza o que foi publicado pelo Conselho Federal e por uma seccional, com o status conferido em 21 de dezembro de 2026.",
            },
            {
              type: "table",
              head: [
                "Data",
                "Documento",
                "O que faz",
                "Status",
              ],
              rows: [
                [
                  "11/11/2024",
                  "Recomendação nº 001/2024 do CFOAB",
                  "Orienta o uso de IA generativa na prática jurídica: sigilo, supervisão, comunicação ao cliente",
                  "Em vigor como recomendação",
                ],
                [
                  "16/04/2026",
                  "Parecer da 1ª Turma do TED da OAB SP",
                  "Diretrizes éticas: revisão humana antes de qualquer peça, supervisão de equipe, treinamento",
                  "Aprovado por unanimidade (divulgado em 14/05/2026)",
                ],
                [
                  "23/04/2026",
                  "Comissão Especial de IA do CFOAB",
                  "Discussão de um provimento específico sobre uso ético de IA",
                  "Em elaboração, sem texto publicado",
                ],
                [
                  "15/06/2026",
                  "Plano Nacional de Integração da IA na Advocacia",
                  "Cinco eixos: governança, capacitação, modernização da OAB, prerrogativas, inclusão",
                  "Lançado no Conselho Pleno",
                ],
                [
                  "20/11/2026",
                  "Resolução 16/2026",
                  "Parâmetros para termos de ajustamento de conduta com empresas de IA jurídica",
                  "Publicada no Diário Eletrônico da OAB",
                ],
              ],
            },
            {
              type: "p",
              text: "Dois pontos de atenção. Primeiro, a Recomendação 001/2024 é uma recomendação, não um provimento: ela orienta e serve de referência para os Tribunais de Ética, mas não cria uma infração nova. As infrações continuam sendo as do Estatuto da Advocacia e do Código de Ética, como violar sigilo profissional. Segundo, o provimento específico sobre IA ainda não existe. Qualquer conteúdo que afirme que “o novo provimento de IA já vale” está errado na data desta atualização.",
            },
          ],
        },
        {
          id: "resolucao-16-2026",
          title: "O que diz a Resolução 16/2026?",
          summary: "O que diz a Resolução 16/2026",
          blocks: [
            {
              type: "p",
              text: "Segundo a notícia do Conselho Federal, a Resolução 16/2026 define parâmetros para a OAB celebrar termos de ajustamento de conduta (TACs) com empresas que desenvolvem, oferecem ou comercializam soluções de IA para atividades jurídicas. Os acordos podem prevenir, interromper ou corrigir práticas incompatíveis com o Estatuto, e a negociação não impede medidas judiciais.",
            },
            {
              type: "p",
              text: "As diretrizes citadas na notícia são estas:",
            },
            {
              type: "ol",
              items: [
                "Preservar as atividades privativas da advocacia.",
                "Manter supervisão humana sobre funcionalidades automatizadas.",
                "Proteger o sigilo profissional e os dados pessoais.",
                "Garantir transparência na oferta de serviços jurídicos.",
                "Coibir captação indevida de clientela, mercantilização e publicidade que sugira que a IA substitui o advogado.",
              ],
            },
            {
              type: "p",
              text: "A própria OAB fez questão de dizer que um TAC “não representa aprovação, certificação ou chancela da OAB”. Na prática, isso quer dizer que nenhuma ferramenta pode ser vendida ao escritório como “aprovada pela OAB” por ter assinado um acordo. Se um fornecedor usar esse argumento, peça o documento e leia o que ele de fato diz.",
            },
          ],
        },
        {
          id: "recomendacao-001-2024",
          title: "O que a Recomendação 001/2024 pede do escritório?",
          summary: "O que a Recomendação 001/2024 pede",
          blocks: [
            {
              type: "p",
              text: "A Recomendação é o documento mais útil para o dia a dia, porque desce ao nível da prática. Ela tem cinco blocos. Abaixo, os itens que mais afetam a rotina, com o efeito prático de cada um.",
            },
            {
              type: "table",
              head: [
                "Item",
                "O que diz, em resumo",
                "O que fazer no escritório",
              ],
              rows: [
                [
                  "2.1",
                  "Zelar pelo sigilo dos dados inseridos em IA, com cuidado com dados que identifiquem o cliente",
                  "Anonimizar nomes, CPF, números de processo e dados de saúde antes de colar em qualquer ferramenta",
                ],
                [
                  "2.2",
                  "Escolher fornecedor que proteja as informações e permita não usar os dados para treino",
                  "Preferir planos empresariais ou desligar o uso para treino nas contas individuais",
                ],
                [
                  "2.3",
                  "Verificar o compartilhamento de dados na política de privacidade",
                  "Ler a política e registrar a data em que conferiu",
                ],
                [
                  "2.4",
                  "Chatbot não pode fazer atividade privativa e o usuário deve saber que fala com uma máquina",
                  "Identificar o assistente virtual como automático e não responder consultas jurídicas por ele",
                ],
                [
                  "2.5",
                  "Observar a LGPD antes de inserir dados confidenciais",
                  "Incluir as ferramentas de IA no registro de tratamento de dados do escritório",
                ],
                [
                  "3.1 e 3.3",
                  "Sem julgamento profissional por IA sem supervisão; dependência excessiva é incompatível",
                  "Toda saída de IA passa por um advogado antes de sair do escritório",
                ],
                [
                  "3.6",
                  "Sócios supervisionam o uso por associados, estagiários e assistentes",
                  "Escrever uma política interna curta e treinar a equipe",
                ],
                [
                  "3.7",
                  "Revisar integralmente as saídas antes de apresentá-las em litígio",
                  "Conferir cada jurisprudência citada na fonte oficial",
                ],
                [
                  "4.1.1 e 4.2.1",
                  "Formalizar ao cliente, por escrito, o uso de IA: finalidade, riscos, segurança, revisão humana",
                  "Incluir uma cláusula ou um aviso de uso de IA no contrato de honorários",
                ],
                [
                  "4.3",
                  "A comunicação com o cliente não pode ser só conteúdo gerado por IA; ele pode pedir contato humano",
                  "Garantir que o cliente sempre fale com uma pessoa quando quiser",
                ],
              ],
            },
            {
              type: "p",
              text: "O item 3.7 merece destaque. Ferramentas de IA generativa podem devolver referências incorretas com aparência confiável, e por isso a recomendação lembra o art. 77 do Código de Processo Civil, que trata do dever de veracidade em juízo (item 3.2). Conferir cada precedente na fonte oficial não é excesso de zelo, é o mínimo.",
            },
          ],
        },
        {
          id: "plano-nacional",
          title: "O que o Plano Nacional de Integração da IA prevê?",
          summary: "O Plano Nacional de Integração da IA",
          blocks: [
            {
              type: "p",
              text: "Lançado em 15 de junho de 2026, durante o Conselho Pleno em João Pessoa, o plano transforma a recomendação de 2024 em política nacional. Ele tem cinco eixos:",
            },
            {
              type: "ul",
              items: [
                "**Governança:** consolidar as orientações em um Código de Boas Práticas de IA na Advocacia, atualizado por um observatório nacional, com câmaras técnicas nas seccionais.",
                "**Capacitação:** ampliar conteúdos de IA nas Escolas Superiores da Advocacia, com foco em proteção de dados e ética.",
                "**Modernização da OAB:** usar IA nos próprios serviços da Ordem, com parâmetros de segurança.",
                "**Prerrogativas:** acompanhar a regulação de IA para proteger sigilo, privacidade dos clientes e autonomia da advocacia.",
                "**Inclusão tecnológica:** programas para advocacia jovem, sênior, do interior e de pequeno porte.",
              ],
            },
            {
              type: "p",
              text: "Até 21 de dezembro de 2026, não localizamos a publicação do Código de Boas Práticas previsto no plano. Quando ele sair, deve virar a referência principal, e este artigo será atualizado.",
            },
          ],
        },
        {
          id: "ia-e-marketing-juridico",
          title: "Onde a IA encontra o marketing jurídico?",
          summary: "Onde a IA encontra o marketing jurídico",
          blocks: [
            {
              type: "p",
              text: "Aqui entra a parte que costuma passar despercebida. As regras de IA e as regras de publicidade se cruzam em três pontos, e todos eles aparecem na operação de captação de um escritório.",
            },
            {
              type: "p",
              text: "**1. Chatbots e assistentes no WhatsApp ou no site.** O Anexo Único do Provimento 205/2021 permite chatbot para facilitar a comunicação, desde que não afaste a pessoalidade do serviço jurídico. A Recomendação 001/2024 acrescenta que o usuário deve saber que fala com uma máquina (item 2.4). Na prática: o assistente pode receber o contato, coletar informações básicas e agendar a conversa, mas não pode dar orientação jurídica nem fechar contrato sozinho.",
            },
            {
              type: "p",
              text: "**2. Publicidade que vende IA como serviço.** A Resolução 16/2026 cita, entre suas diretrizes, coibir a publicidade que sugira que a IA substitui o advogado. Um anúncio como “IA que resolve seu caso em minutos” tem dois problemas: promete resultado, vedado pelo art. 6º do Provimento 205/2021, e trata a tecnologia como se fosse o serviço jurídico. Comunicar que o escritório usa tecnologia para responder mais rápido é diferente de vender a tecnologia como advogado.",
            },
            {
              type: "p",
              text: "**3. Conteúdo produzido com IA.** Artigos, posts e roteiros feitos com ajuda de IA seguem as mesmas regras de qualquer conteúdo: informativo, sóbrio, sem promessa e sem caso concreto. A responsabilidade continua sendo do advogado identificado, como diz o art. 1º do Provimento.",
            },
            {
              type: "table",
              head: [
                "Em vez de",
                "Prefira",
              ],
              rows: [
                [
                  "“Nossa IA analisa seu caso e diz se você tem direito”",
                  "“Envie sua dúvida e um advogado da equipe retorna para agendar uma conversa”",
                ],
                [
                  "“Atendimento 100% automático, sem esperar advogado”",
                  "“Atendimento inicial digital e retorno de um advogado no horário comercial”",
                ],
                [
                  "Assistente virtual com nome e foto de pessoa, sem aviso",
                  "“Olá, sou o assistente virtual do escritório. Vou registrar seu contato para a equipe”",
                ],
                [
                  "Post: “Usamos IA para ganhar mais processos”",
                  "Post: “Como a tecnologia ajuda o escritório a organizar prazos e documentos”",
                ],
              ],
            },
          ],
        },
        {
          id: "como-a-scale-aplica",
          title: "Como a Scale recomenda aplicar isso nas campanhas",
          summary: "Como a Scale recomenda aplicar",
          blocks: [
            {
              type: "p",
              text: "A Scale opera campanhas para mais de 700 escritórios, e a IA costuma aparecer em dois pontos da captação: no atendimento inicial dos contatos que chegam pelos anúncios e na produção de conteúdo. Para os dois, recomendamos três regras que derivam diretamente dos documentos acima.",
            },
            {
              type: "ol",
              items: [
                "**O assistente se apresenta como assistente.** A automação de primeiro contato diz que é automática e passa a conversa para uma pessoa da equipe do escritório antes de qualquer orientação.",
                "**Nenhum dado sensível vai para ferramenta sem contrato adequado.** Em áreas como previdenciário e saúde, o formulário da landing page pede só o necessário para o retorno, e os detalhes do caso ficam para a conversa com o advogado.",
                "**Copy feita com IA passa pelo mesmo checklist de copy feita por pessoas.** Nada de promessa, preço, gratuidade, superlativo ou “especialista” sem título, como explicamos no [guia de tráfego pago para advogados](/conteudos/trafego-pago-para-advogados-oab).",
              ],
            },
          ],
        },
        {
          id: "checklist",
          title: "Checklist: seu escritório está alinhado com a OAB no uso de IA?",
          summary: "Checklist para o escritório",
          blocks: [
            {
              type: "ul",
              items: [
                "Existe uma política interna escrita sobre quais ferramentas a equipe pode usar.",
                "As contas individuais de IA estão com o uso para treino desligado, ou o escritório usa plano empresarial.",
                "A equipe sabe anonimizar dados antes de usar IA.",
                "Toda peça com apoio de IA é revisada por um advogado, e toda jurisprudência é conferida na fonte.",
                "O contrato de honorários ou um aviso por escrito informa o cliente sobre o uso de IA.",
                "O chatbot do site ou do WhatsApp se identifica como automático e não dá orientação jurídica.",
                "Os anúncios não tratam a IA como substituta do advogado nem prometem resultado.",
              ],
            },
          ],
        },
      ]}
      faq={[
        {
          question: "Advogado pode usar ChatGPT?",
          answer: "Pode. Nenhuma norma da OAB proíbe. A Recomendação 001/2024 orienta a proteger o sigilo, escolher ferramentas que não usem os dados para treino, revisar todas as respostas e informar o cliente.",
        },
        {
          question: "Existe um provimento da OAB sobre inteligência artificial?",
          answer: "Não, até 21 de dezembro de 2026. A Comissão Especial de IA do Conselho Federal discutiu um provimento em abril de 2026, mas nenhum texto foi publicado.",
        },
        {
          question: "O que é a Resolução 16/2026 da OAB?",
          answer: "É a norma, noticiada em 20/11/2026, que define parâmetros para a OAB firmar termos de ajustamento de conduta com empresas de IA jurídica. Ela não regula diretamente o advogado que usa IA.",
        },
        {
          question: "Preciso avisar o cliente que uso IA?",
          answer: "A Recomendação 001/2024 recomenda formalizar o uso ao cliente por escrito antes de começar, explicando finalidade, riscos, medidas de segurança e a revisão humana (itens 4.1.1 e 4.2.1).",
        },
        {
          question: "Chatbot no WhatsApp do escritório é permitido?",
          answer: "Sim, para facilitar a comunicação, desde que não afaste a pessoalidade (Anexo Único do Provimento 205/2021) e que o usuário saiba que fala com uma máquina (item 2.4 da Recomendação).",
        },
        {
          question: "Posso anunciar que meu escritório usa IA?",
          answer: "Pode informar que usa tecnologia, de forma sóbria. Não pode sugerir que a IA substitui o advogado nem prometer resultado (art. 6º do Provimento 205/2021 e diretrizes da Resolução 16/2026).",
        },
      ]}
      notice="Este conteúdo tem caráter informativo e não substitui a consulta ao Tribunal de Ética e Disciplina da sua seccional."
      cta={{
        title: "Quer revisar o atendimento e os anúncios do seu escritório com esse checklist?",
        text: "[Agende um diagnóstico](/servicos) com o time da Scale Company e veja como estruturamos captação, atendimento e automação dentro das regras da OAB.",
      }}
      sources={[
        "Conselho Federal da OAB. [OAB estabelece regras para proteger a advocacia no uso de inteligência artificial](https://www.oab.org.br/noticia/64819/oab-estabelece-regras-para-proteger-a-advocacia-no-uso-de-inteligencia-artificial), 20 nov. 2026. Consultado em 21/12/2026.",
        "Conselho Federal da OAB. [CFOAB lança plano nacional para orientar uso da IA e ampliar oportunidades para a advocacia](https://www.oab.org.br/noticia/64289/cfoab-lanca-plano-nacional-para-orientar-uso-da-ia-e-ampliar-oportunidades-para-a-advocacia), 15 jun. 2026. Consultado em 21/12/2026.",
        "Conselho Federal da OAB. [Recomendação nº 001/2024 sobre IA generativa na prática jurídica](https://s.oab.org.br/arquivos/2024/11/80a03f8d-e4cb-4bac-a3ea-357009f77d3f.pdf), 11 nov. 2024. Consultado em 21/12/2026.",
        "Conselho Federal da OAB. [Comissão de Inteligência Artificial debate capacitação e uso ético da tecnologia na advocacia](https://www.oab.org.br/noticia/64114/comissao-de-inteligencia-artificial-debate-capacitacao-e-uso-etico-da-tecnologia-na-advocacia), 24 abr. 2026. Consultado em 21/12/2026.",
        "OAB SP, Jornal da Advocacia. [TED da OAB São Paulo define diretrizes éticas para o uso de inteligência artificial na advocacia](https://www.oabsp.org.br/jornaldaadvocacia/26-05-14-1720-ted-da-oab-sao-paulo-define-diretrizes-eticas-para-o-uso-de-inteligencia-artificial-na-advocacia), 14 maio 2026. Consultado em 21/12/2026.",
        "Conselho Federal da OAB. [Provimento nº 205/2021, com Anexo Único](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021). Consultado em 21/12/2026.",
        "Lei nº 13.105/2015 (Código de Processo Civil), art. 77. Lei nº 13.709/2018 (LGPD). Consultadas em 21/12/2026.",
      ]}
      related={[
        {
          category: "Notícia",
          title: "Revisão do Provimento 205: o que já se sabe e o que não muda",
          text: "A OAB anunciou a fase final da revisão, mas ainda não publicou texto novo. O que não muda e o que revisar nas peças que estão no ar.",
          href: "/conteudos/revisao-provimento-205",
          image: "/images/article-revisao-provimento-205/cover.jpg",
        },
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
      ]}
    />
  );
}
