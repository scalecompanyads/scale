import type { Metadata } from "next";
import ArticleTemplate from "@/components/ArticleTemplate";

const path = "/conteudos/chatgpt-para-advogados";
const title = "ChatGPT para advogados: como usar sem expor dados do cliente";
const description =
  "Passo a passo para usar ChatGPT e Claude no escritório com sigilo: configurações de privacidade, anonimização, prompts seguros e o que a OAB recomenda.";
const cover = "/images/article-chatgpt-para-advogados/cover.jpg";
const coverAlt = "Pessoa usando notebook com a tela inicial do ChatGPT aberta";

const publishedAt = "2026-12-29T09:36:00-03:00";
const updatedAt = "2026-12-29T09:36:00-03:00";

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
    images: [{ url: cover, width: 1340, height: 893, alt: coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [cover],
  },
};

export default function ChatgptParaAdvogadosArticle() {
  return (
    <ArticleTemplate
      number="09"
      path={path}
      publishedAt={publishedAt}
      updatedAt={updatedAt}
      readingTime="Leitura de cerca de 12 minutos"
      category="Tutorial"
      title="ChatGPT para advogados: como usar com segurança sem expor dados de clientes"
      description={description}
      cover={cover}
      coverAlt={coverAlt}
      coverCredit={{
        author: "Matheus Bertelli",
        href: "https://www.pexels.com/photo/16094048/",
        source: "Pexels",
      }}
      introLabel="Resposta curta:"
      intro="advogado pode usar ChatGPT, Claude e outras ferramentas de IA generativa, desde que três coisas estejam resolvidas antes do primeiro prompt. Primeiro, a ferramenta não pode usar as conversas do escritório para treinar modelos: isso se resolve com um plano empresarial ou desligando a opção nas contas individuais. Segundo, nenhum dado que identifique o cliente entra no prompt sem necessidade: nome, CPF, número de processo e dados de saúde são trocados por marcadores. Terceiro, toda resposta passa pela revisão de um advogado antes de sair do escritório."
      lead={[
        "Esse é o resumo prático do que pede a Recomendação nº 001/2024 do Conselho Federal da OAB, somado ao dever de sigilo do Código de Ética e à LGPD. Este tutorial mostra, passo a passo, onde ficam as configurações de privacidade no ChatGPT e no Claude, como anonimizar um documento em cinco minutos, quais prompts são seguros e como escrever uma política interna de uma página para a equipe.",
      ]}
      tocLimit={10}
      sections={[
        {
          id: "resumo",
          title: "Resumo em cinco pontos",
          summary: "Resumo em cinco pontos",
          blocks: [
            {
              type: "ul",
              items: [
                "**O risco não é a ferramenta, é o que se cola nela.** O dever de sigilo (Código de Ética, arts. 35 a 38) vale para qualquer sistema em que o advogado insira informações do cliente.",
                "**Desligue o treino.** No ChatGPT, a opção fica em Configurações > Controles de dados; no Claude, em Configurações > Privacidade. Planos empresariais dos dois fornecedores não usam os dados para treino por padrão.",
                "**Anonimize antes de colar.** Dados anonimizados de forma que não possam ser revertidos deixam de ser dados pessoais para a LGPD (art. 12).",
                "**Use prompts que pedem estrutura, não decisão.** Peça roteiro, checklist, revisão de texto e resumo; a análise jurídica do caso é do advogado.",
                "**Escreva a regra.** A Recomendação 001/2024 pede que sócios supervisionem o uso da equipe com políticas e treinamento (item 3.6).",
              ],
            },
          ],
        },
        {
          id: "por-que-cuidado-extra",
          title: "Por que o advogado precisa de cuidado extra ao usar IA?",
          summary: "Por que o advogado precisa de cuidado extra",
          blocks: [
            {
              type: "p",
              text: "Para a maioria dos profissionais, colar um texto numa IA é uma questão de privacidade. Para o advogado, é também uma questão disciplinar. O Estatuto da Advocacia (Lei 8.906/1994) define como infração violar, sem justa causa, o sigilo profissional (art. 34, VII), e o Código de Ética e Disciplina dedica um capítulo inteiro ao tema (arts. 35 a 38).",
            },
            {
              type: "p",
              text: "A [Recomendação 001/2024 do CFOAB](/conteudos/ia-na-advocacia-oab) traduz isso para a IA generativa em cinco itens sobre confidencialidade:",
            },
            {
              type: "ul",
              items: [
                "**Item 2.1:** zelar pelo sigilo dos dados inseridos em sistemas de IA, com atenção a dados que possam identificar o cliente.",
                "**Item 2.2:** escolher fornecedores que protejam as informações e permitam que os dados não sejam usados para treinar os sistemas.",
                "**Item 2.3:** verificar, na política de privacidade, com quem o sistema compartilha os dados e para quê.",
                "**Item 2.4:** chatbots não podem fazer atividade privativa, e o usuário deve saber que fala com uma máquina.",
                "**Item 2.5:** observar a LGPD antes de inserir dados confidenciais.",
              ],
            },
            {
              type: "p",
              text: "Somam-se a isso as regras da LGPD (Lei 13.709/2018). Dados de saúde, origem racial, religião e outros são dados sensíveis (art. 5º, II) e têm hipóteses de tratamento mais restritas (art. 11). E o escritório, como agente de tratamento, deve adotar medidas de segurança para proteger os dados pessoais (art. 46). Em áreas como previdenciário, família e trabalhista, quase todo caso traz dado sensível.",
            },
          ],
        },
        {
          id: "passo-1-plano",
          title: "Passo 1: escolha o plano certo para o escritório",
          summary: "Passo 1: escolha o plano certo",
          blocks: [
            {
              type: "p",
              text: "O primeiro filtro é o tipo de conta. Os dois principais fornecedores separam planos de consumo, pensados para pessoas físicas, de planos comerciais, pensados para empresas. A diferença que importa para o advogado é o uso dos dados para treino. A tabela foi conferida nas páginas oficiais em 21 de dezembro de 2026.",
            },
            {
              type: "table",
              head: [
                "Fornecedor",
                "Tipo de plano",
                "Dados usados para treino?",
                "Fonte",
              ],
              rows: [
                [
                  "OpenAI (ChatGPT)",
                  "Gratuito, Plus, Pro (consumo)",
                  "Podem ser, se a opção “Melhorar o modelo para todos” estiver ligada",
                  "Central de ajuda da OpenAI",
                ],
                [
                  "OpenAI (ChatGPT)",
                  "Business, Enterprise, Edu e API",
                  "Não por padrão; só com adesão explícita",
                  "Página de privacidade empresarial da OpenAI",
                ],
                [
                  "Anthropic (Claude)",
                  "Free, Pro, Max (consumo)",
                  "Podem ser, se a opção de ajudar a melhorar os modelos estiver ligada",
                  "Central de privacidade da Anthropic",
                ],
                [
                  "Anthropic (Claude)",
                  "Produtos comerciais (Claude for Work e API)",
                  "Não por padrão, salvo feedback explícito ou autorização",
                  "Central de privacidade da Anthropic",
                ],
              ],
            },
            {
              type: "p",
              text: "Como regra prática para escritórios com mais de uma pessoa: o plano empresarial resolve a maior parte do problema de uma vez, porque o administrador controla quem usa e as políticas valem para todos. Para o advogado autônomo, uma conta individual bem configurada, somada à anonimização do passo 3, é um ponto de partida razoável.",
            },
            {
              type: "p",
              text: "Atenção a um detalhe: políticas de privacidade mudam. Registre a data em que conferiu cada uma, como pede o item 2.3 da recomendação, e confira de novo a cada seis meses ou quando o fornecedor anunciar mudança nos termos.",
            },
          ],
        },
        {
          id: "passo-2-treino",
          title: "Passo 2: desligue o uso das conversas para treino",
          summary: "Passo 2: desligue o uso para treino",
          blocks: [
            {
              type: "p",
              text: "Se o escritório usa contas individuais, faça esta configuração em cada uma delas, inclusive no celular.",
            },
            {
              type: "h3",
              text: "No ChatGPT",
            },
            {
              type: "ol",
              items: [
                "Entre na conta pelo navegador.",
                "Clique no ícone do seu perfil, no canto inferior esquerdo, e abra **Configurações**.",
                "Vá em **Controles de dados**.",
                "Desligue **Melhorar o modelo para todos** (em inglês, “Improve the model for everyone”).",
                "No aplicativo de celular, o caminho é o menu, depois **Configurações** e **Controles de dados**.",
              ],
            },
            {
              type: "p",
              text: "Para uma consulta pontual, há ainda o **Chat temporário**. Segundo a central de ajuda da OpenAI, essas conversas não são usadas para treino e são apagadas dos sistemas em até 30 dias. Use para tarefas avulsas, como revisar um texto, em que você não precisa do histórico.",
            },
            {
              type: "h3",
              text: "No Claude",
            },
            {
              type: "ol",
              items: [
                "Clique no seu nome e abra **Configurações** (Settings).",
                "Vá em **Privacidade** (Privacy).",
                "Desligue a opção de ajudar a melhorar os modelos de IA da Anthropic.",
              ],
            },
            {
              type: "p",
              text: "Segundo a central de privacidade da Anthropic, com essa opção desligada as conversas novas e antigas não entram em treinamentos futuros, e conversas apagadas saem dos sistemas em até 30 dias. Com a opção ligada, conversas podem ser mantidas de forma desidentificada por até 5 anos para treino. O Claude também tem conversas anônimas (modo incógnito), que não são usadas para melhorar o modelo.",
            },
            {
              type: "h3",
              text: "Uma observação sobre os dois",
            },
            {
              type: "p",
              text: "A central de privacidade da Anthropic explica que desligar o treino não remove dados já usados em treinamentos anteriores. Trate a configuração, nos dois fornecedores, como proteção daqui para frente. Se a equipe já colou documentos de clientes com a opção ligada, corrija a configuração agora e reforce a anonimização.",
            },
          ],
        },
        {
          id: "passo-3-anonimizacao",
          title: "Passo 3: anonimize antes de colar",
          summary: "Passo 3: anonimize antes de colar",
          blocks: [
            {
              type: "p",
              text: "Mesmo com o treino desligado e num plano empresarial, a regra mais segura é não colar o que não é necessário. A maior parte das tarefas em que a IA ajuda (estruturar, resumir, revisar redação) funciona igualmente bem com os dados trocados por marcadores.",
            },
            {
              type: "figure",
              src: "/images/article-chatgpt-para-advogados/documentos-escritorio.jpg",
              alt: "Mesa de escritório de advocacia com pastas de documentos e estátua da Justiça",
              credit: {
                author: "Karola G",
                href: "https://www.pexels.com/photo/7876093/",
                source: "Pexels",
              },
            },
            {
              type: "p",
              text: "Use esta tabela como padrão do escritório:",
            },
            {
              type: "table",
              head: [
                "Dado original",
                "Troque por",
                "Observação",
              ],
              rows: [
                [
                  "Nome do cliente e das partes",
                  "[CLIENTE], [PARTE CONTRÁRIA], [TESTEMUNHA 1]",
                  "Use o mesmo marcador em todo o texto",
                ],
                [
                  "CPF, RG, CNPJ, OAB",
                  "[CPF], [DOC]",
                  "Remova por completo",
                ],
                [
                  "Número do processo",
                  "[PROCESSO]",
                  "O número permite achar o caso em consulta pública",
                ],
                [
                  "Endereço e telefone",
                  "[ENDEREÇO], [TELEFONE]",
                  "Mantenha só a cidade, se for relevante",
                ],
                [
                  "Datas exatas",
                  "“em março de 2025” ou [DATA 1]",
                  "Mantenha a data só se o prazo for o tema",
                ],
                [
                  "Valores",
                  "“cerca de R$ X mil” ou [VALOR]",
                  "Arredonde quando o valor exato não importa",
                ],
                [
                  "Diagnóstico, CID, laudo",
                  "[CONDIÇÃO DE SAÚDE]",
                  "Dado sensível: descreva só o que a tarefa exige",
                ],
                [
                  "Empresa empregadora",
                  "[EMPRESA]",
                  "Em cidades pequenas, o nome identifica o cliente",
                ],
              ],
            },
            {
              type: "p",
              text: "Um teste rápido antes de enviar: se alguém de fora lesse o prompt, conseguiria descobrir quem é o cliente? Se a resposta for sim, falta anonimizar. Lembre que a combinação de detalhes também identifica: “motorista de aplicativo, 52 anos, de uma cidade de 8 mil habitantes, acidente em janeiro” pode bastar.",
            },
            {
              type: "p",
              text: "Pela LGPD, dado anonimizado não é dado pessoal, desde que a anonimização não possa ser revertida com meios razoáveis (art. 12). Trocar o nome e deixar o CPF não é anonimizar.",
            },
          ],
        },
        {
          id: "passo-4-prompts",
          title: "Passo 4: use prompts que pedem estrutura, não decisão",
          summary: "Passo 4: prompts que pedem estrutura",
          blocks: [
            {
              type: "p",
              text: "A Recomendação 001/2024 diz que o julgamento profissional não pode ser feito pela IA sem supervisão humana e que nenhuma atividade privativa pode ser delegada a sistemas (item 3.1). Na prática, os prompts mais seguros e mais úteis pedem forma, organização e revisão, e deixam a conclusão jurídica com o advogado.",
            },
            {
              type: "p",
              text: "Cinco modelos para adaptar:",
            },
            {
              type: "p",
              text: "**1. Organizar fatos de um atendimento**",
            },
            {
              type: "p",
              text: "“Abaixo estão minhas anotações de um atendimento, já sem dados pessoais. Organize os fatos em ordem cronológica, liste as informações que faltam e as perguntas que devo fazer ao [CLIENTE] na próxima conversa. Não faça análise jurídica.”",
            },
            {
              type: "p",
              text: "**2. Revisar a redação de uma peça**",
            },
            {
              type: "p",
              text: "“Revise o texto abaixo para clareza e concisão. Aponte frases longas, repetições e ambiguidades. Não altere teses, pedidos, citações de lei ou de jurisprudência. Devolva uma lista de sugestões, não o texto reescrito.”",
            },
            {
              type: "p",
              text: "**3. Explicar um tema ao cliente em linguagem simples**",
            },
            {
              type: "p",
              text: "“Explique, em até 200 palavras e em linguagem simples, como funciona [TEMA, por exemplo: o prazo de recurso no INSS], para um cliente sem formação jurídica. Indique no fim os pontos que eu devo confirmar na legislação vigente.”",
            },
            {
              type: "p",
              text: "**4. Montar um checklist de documentos**",
            },
            {
              type: "p",
              text: "“Monte um checklist dos documentos que normalmente se pedem para [TIPO DE CASO]. Separe em obrigatórios e úteis. Marque os itens que podem variar conforme a seccional ou o tribunal.”",
            },
            {
              type: "p",
              text: "**5. Preparar uma pauta de reunião**",
            },
            {
              type: "p",
              text: "“Crie uma pauta de 30 minutos para a primeira reunião com um cliente de [ÁREA], com perguntas abertas para entender o caso e os documentos a pedir. Não inclua valores nem promessas.”",
            },
            {
              type: "p",
              text: "E três tipos de prompt a evitar: pedir que a IA diga se o cliente “tem direito” ou “vai ganhar”; pedir jurisprudência e copiar sem conferir; e colar o processo inteiro “para a IA resumir” sem anonimizar. No caso da jurisprudência, a recomendação lembra o dever de veracidade do art. 77 do Código de Processo Civil (item 3.2) e pede revisão integral das saídas antes de apresentá-las em juízo (item 3.7). Confira cada decisão no site do tribunal.",
            },
          ],
        },
        {
          id: "passo-5-cliente",
          title: "Passo 5: informe o cliente",
          summary: "Passo 5: informe o cliente",
          blocks: [
            {
              type: "p",
              text: "Este é o passo mais esquecido. A Recomendação 001/2024 recomenda formalizar ao cliente, por escrito e antes de começar, o uso de IA generativa no caso (item 4.1.1). O texto deve abordar finalidade, benefícios e limitações, riscos, medidas de segurança e a possibilidade de revisão humana (item 4.2.1). O cliente pode recusar, e a decisão deve ser respeitada (item 4.3.2).",
            },
            {
              type: "p",
              text: "Um modelo de cláusula para adaptar com o seu jurídico:",
            },
            {
              type: "p",
              text: "“O CONTRATADO poderá utilizar ferramentas de inteligência artificial generativa como apoio na organização de informações, revisão de textos e pesquisa preliminar. Os dados pessoais do CONTRATANTE serão anonimizados sempre que possível e inseridos apenas em ferramentas que não utilizem as informações para treinamento de modelos. Todo conteúdo produzido com apoio dessas ferramentas será revisado integralmente por advogado responsável. O CONTRATANTE pode recusar o uso dessas ferramentas a qualquer momento, mediante comunicação por escrito.”",
            },
          ],
        },
        {
          id: "passo-6-politica-interna",
          title: "Passo 6: escreva uma política interna de uma página",
          summary: "Passo 6: política interna de uma página",
          blocks: [
            {
              type: "p",
              text: "Os sócios devem supervisionar o uso de IA por associados, estagiários e assistentes, com políticas, treinamento e monitoramento (item 3.6). Não precisa ser um documento longo. Uma página com estes tópicos resolve:",
            },
            {
              type: "ol",
              items: [
                "**Ferramentas aprovadas:** quais contas e planos a equipe pode usar, e quais são proibidas.",
                "**Configuração obrigatória:** treino desligado em toda conta individual.",
                "**O que nunca entra no prompt:** CPF, número de processo, dados de saúde, senhas, documentos completos sem anonimização.",
                "**Tarefas permitidas:** organização, revisão de redação, explicações simples, checklists, pautas.",
                "**Tarefas proibidas:** decisão sobre tese, resposta direta a cliente sem revisão, uso de jurisprudência sem conferência.",
                "**Revisão:** quem revisa o quê antes de sair do escritório.",
                "**Comunicação ao cliente:** cláusula no contrato ou aviso por escrito.",
                "**Atualização:** data da última revisão da política e das configurações.",
              ],
            },
          ],
        },
        {
          id: "marketing-e-atendimento",
          title: "E no marketing e no atendimento do escritório?",
          summary: "Marketing e atendimento",
          blocks: [
            {
              type: "p",
              text: "A IA também aparece fora do processo: no chatbot do site, na automação do WhatsApp e na produção de posts. Nesses casos, valem as regras de publicidade do Provimento 205/2021. O Anexo Único permite chatbot desde que não afaste a pessoalidade do serviço jurídico, e a Recomendação 001/2024 pede que o usuário saiba que fala com uma máquina.",
            },
            {
              type: "p",
              text: "Na operação de campanhas da Scale, a orientação que damos aos escritórios é simples: o formulário da landing page pede só o necessário para retornar o contato, sem pedir detalhes médicos ou documentos; a automação de primeiro contato se apresenta como automática e passa a conversa para uma pessoa; e todo texto gerado com IA passa pelo mesmo checklist de vedações que usamos nos anúncios, sem preço, gratuidade, promessa ou superlativo. Explicamos esse checklist no [guia de tráfego pago para advogados](/conteudos/trafego-pago-para-advogados-oab).",
            },
          ],
        },
        {
          id: "checklist",
          title: "Checklist final",
          summary: "Checklist final",
          blocks: [
            {
              type: "ul",
              items: [
                "Plano empresarial contratado ou treino desligado em todas as contas individuais.",
                "Data da última conferência das políticas de privacidade registrada.",
                "Tabela de anonimização impressa ou salva para a equipe.",
                "Biblioteca de prompts aprovados.",
                "Jurisprudência sempre conferida na fonte oficial.",
                "Cláusula ou aviso de uso de IA no contrato.",
                "Política interna de uma página assinada pela equipe.",
                "Chatbot identificado como automático.",
              ],
            },
          ],
        },
      ]}
      faq={[
        {
          question: "Advogado pode usar ChatGPT para fazer petição?",
          answer: "Pode usar como apoio, mas a peça é responsabilidade do advogado. A Recomendação 001/2024 veda delegar atividade privativa à IA e exige revisão integral antes de apresentar o conteúdo em juízo (itens 3.1 e 3.7).",
        },
        {
          question: "Colar dados do cliente no ChatGPT viola o sigilo?",
          answer: "Pode violar, dependendo da ferramenta e do que é colado. O caminho seguro é usar planos que não treinam com os dados, desligar o treino nas contas individuais e anonimizar antes de colar (itens 2.1 e 2.2).",
        },
        {
          question: "A versão gratuita do ChatGPT é segura para advogados?",
          answer: "É a que exige mais cuidado. Nos planos de consumo, as conversas podem ser usadas para treino se a opção estiver ligada. Desligue em Configurações > Controles de dados e anonimize sempre.",
        },
        {
          question: "ChatGPT ou Claude: qual é melhor para advogados?",
          answer: "Para privacidade, as regras são parecidas: os dois têm controle de treino nas contas individuais e não treinam com dados de planos comerciais por padrão. Escolha pela qualidade nas suas tarefas e confira as políticas na data da contratação.",
        },
        {
          question: "Preciso avisar o cliente que uso IA?",
          answer: "A Recomendação 001/2024 recomenda formalizar o uso por escrito antes de começar, com finalidade, riscos e medidas de segurança (itens 4.1.1 e 4.2.1).",
        },
        {
          question: "Posso usar IA para responder clientes no WhatsApp?",
          answer: "Para triagem e agendamento, sim, se o assistente se identificar como automático. A orientação jurídica deve vir de um advogado (Anexo Único do Provimento 205/2021 e item 4.3 da Recomendação).",
        },
        {
          question: "Desligar o treino apaga o que eu já enviei?",
          answer: "Não. A central de privacidade da Anthropic informa que dados já usados em treinamentos não são removidos. Trate a configuração como proteção daqui para frente, em qualquer ferramenta.",
        },
      ]}
      notice="Este conteúdo tem caráter informativo e não substitui orientação jurídica sobre proteção de dados nem a consulta ao Tribunal de Ética e Disciplina da sua seccional. As configurações descritas foram conferidas em 21 de dezembro de 2026 e podem mudar."
      cta={{
        title: "Quer estruturar atendimento e captação com tecnologia, dentro das regras da OAB?",
        text: "[Agende um diagnóstico](/servicos) com o time da Scale Company.",
      }}
      sources={[
        "Conselho Federal da OAB. [Recomendação nº 001/2024 sobre IA generativa na prática jurídica](https://s.oab.org.br/arquivos/2024/11/80a03f8d-e4cb-4bac-a3ea-357009f77d3f.pdf), 11 nov. 2024. Consultado em 21/12/2026.",
        "Conselho Federal da OAB. [Provimento nº 205/2021, com Anexo Único](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021). Consultado em 21/12/2026.",
        "OpenAI. [Data Controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq), central de ajuda. Consultado em 21/12/2026.",
        "OpenAI. [Business data privacy, security, and compliance](https://openai.com/business-data/). Consultado em 21/12/2026.",
        "Anthropic. [What are the model improvement privacy settings?](https://privacy.claude.com/en/articles/12109829-what-are-the-model-improvement-privacy-settings), central de privacidade. Consultado em 21/12/2026.",
        "Anthropic. [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data), central de privacidade. Consultado em 21/12/2026.",
        "Anthropic. [Is my data used for training?](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-training), central de privacidade (produtos comerciais). Consultado em 21/12/2026.",
        "Lei nº 8.906/1994 (Estatuto da Advocacia), art. 34, VII. Código de Ética e Disciplina da OAB (Resolução CFOAB nº 02/2015), arts. 35 a 38. Consultados em 21/12/2026.",
        "Lei nº 13.709/2018 (LGPD), arts. 5º, 11, 12 e 46. Lei nº 13.105/2015 (CPC), art. 77. Consultadas em 21/12/2026.",
      ]}
      related={[
        {
          category: "Notícia",
          title: "IA na advocacia: o que a OAB já decidiu em 2026 e como aplicar no escritório",
          text: "Recomendação 001/2024, Plano Nacional e Resolução 16/2026: o que a OAB decidiu sobre IA e o que muda no escritório e no marketing.",
          href: "/conteudos/ia-na-advocacia-oab",
          image: "/images/article-ia-na-advocacia/cover.jpg",
        },
        {
          category: "Tráfego pago",
          title: "Tráfego pago para advogados: o que a OAB permite",
          text: "O que o Provimento 205/2021 permite e proíbe no Google Ads e no Instagram, com exemplos de anúncios e checklist.",
          href: "/conteudos/trafego-pago-para-advogados-oab",
          image: "/images/article-trafego-pago-oab/cover.jpg",
        },
        {
          category: "Notícia",
          title: "Revisão do Provimento 205: o que já se sabe e o que não muda",
          text: "A OAB anunciou a fase final da revisão, mas ainda não publicou texto novo. O que não muda e o que revisar nas peças que estão no ar.",
          href: "/conteudos/revisao-provimento-205",
          image: "/images/article-revisao-provimento-205/cover.jpg",
        },
      ]}
    />
  );
}
