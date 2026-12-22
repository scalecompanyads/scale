import type { Metadata } from "next";
import ArticleTemplate from "@/components/ArticleTemplate";

const path = "/conteudos/google-meu-negocio-para-advogados";
const title = "Google Meu Negócio para advogados: passo a passo | Scale";
const description =
  "Como configurar o Perfil da Empresa no Google para advogados em 10 passos, seguindo as diretrizes do Google e o Provimento 205/2021 da OAB.";
const cover = "/images/article-google-meu-negocio/cover.jpg";
const coverAlt = "Pessoa usando aplicativo de mapas no celular";

const publishedAt = "2026-12-21T22:07:31-03:00";
const updatedAt = "2026-12-21T22:07:31-03:00";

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

export default function GoogleMeuNegocioArticle() {
  return (
    <ArticleTemplate
      number="07"
      path={path}
      publishedAt={publishedAt}
      updatedAt={updatedAt}
      readingTime="Leitura de cerca de 13 minutos"
      category="Tutorial"
      title="Google Meu Negócio para advogados: como configurar o Perfil da Empresa passo a passo"
      description={description}
      cover={cover}
      coverAlt={coverAlt}
      coverCredit={{
        author: "Ingo Joseph",
        href: "https://www.pexels.com/photo/35969/",
        source: "Pexels",
      }}
      introLabel="Resposta curta:"
      intro="advogado pode, sim, ter um Perfil da Empresa no Google, o antigo Google Meu Negócio. O cadastro é gratuito, e as regras da OAB admitem divulgar, com sobriedade, nome, número de inscrição, endereço, contatos, horário e fotos do escritório (art. 44 do Código de Ética e art. 5º, §2º, do Provimento 205/2021). Para aparecer bem no Google Maps e na busca local, o Perfil da Empresa no Google para advogados precisa seguir as diretrizes do Google (nome real, endereço onde há atendimento, categoria correta) e as regras da OAB (nada de promessa, preço, superlativo ou caso concreto)."
      lead={[
        "Este tutorial mostra a configuração em 10 passos, do cadastro à rotina de manutenção, com os pontos em que escritórios mais erram: palavra-chave no nome, endereço de escritório virtual, pedido de avaliação com incentivo e resposta a avaliação que expõe o cliente.",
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
                "**O perfil funciona como publicidade passiva.** Na nossa leitura, ele aparece para quem pesquisa o escritório ou a área, e por isso se encaixa no que o Provimento 205/2021 chama de publicidade passiva.",
                "**Nome é nome, não palavra-chave.** O Google proíbe acrescentar termos como “advogado previdenciário em Vitória” ao nome do perfil.",
                "**Endereço precisa ter atendimento presencial.** Endereço virtual só para correspondência não se qualifica, e quem atende só online não tem endereço para cadastrar. Coworking só com sinalização, atendimento no local e equipe no horário.",
                "**Avaliação se pede a todos, sem incentivo.** O Google remove avaliações incentivadas e proíbe pedir avaliações só a clientes satisfeitos.",
                "**Resposta não revela o caso.** Ao responder, o advogado continua preso ao sigilo profissional e à LGPD.",
              ],
            },
          ],
        },
        {
          id: "por-que-importa",
          title: "Por que o Perfil da Empresa importa para escritórios de advocacia?",
          summary: "Por que o Perfil da Empresa importa",
          blocks: [
            {
              type: "p",
              text: "Quando alguém pesquisa “advogado trabalhista em Serra” ou “escritório de advocacia perto de mim”, o Google costuma mostrar um mapa com perfis de empresas antes dos resultados comuns. A posição nesse bloco depende do Perfil da Empresa. O Google afirma que não há como pedir ou pagar por uma classificação local melhor.",
            },
            {
              type: "p",
              text: "Segundo a [ajuda oficial do Google sobre classificação local](https://support.google.com/business/answer/7091?hl=pt-BR), ela combina três fatores:",
            },
            {
              type: "table",
              head: ["Fator", "O que o Google diz", "O que o escritório controla"],
              rows: [
                [
                  "Relevância",
                  "O quanto o perfil corresponde ao que a pessoa pesquisou",
                  "Categoria, descrição, serviços e dados completos",
                ],
                [
                  "Distância",
                  "O quanto o endereço está longe de quem pesquisa",
                  "Endereço correto ou área de atendimento bem definida",
                ],
                [
                  "Destaque",
                  "O quanto a empresa é conhecida, o que inclui quantos sites têm links para a empresa e quantas avaliações ela tem",
                  "Avaliações reais, respostas, site e presença em outros sites",
                ],
              ],
            },
            {
              type: "p",
              text: "Para a advocacia, o perfil tem uma vantagem a mais. Na leitura da Scale, ele é um canal de publicidade passiva, que alcança quem já buscou o tema, nos termos do art. 2º do Provimento 205/2021. Na publicidade ativa, o art. 6º veda falar das dimensões e da estrutura física do escritório. Já as fotos do escritório e dos advogados são admitidas pelo art. 5º, §2º, do Provimento e pelo art. 44, §1º, do [Código de Ética e Disciplina](https://www.oab.org.br/leisnormas/legislacao/resolucoes/02-2015), que também admite informar o horário de atendimento.",
            },
            {
              type: "p",
              text: "Vale saber que o Conselho Federal da OAB revisa o Provimento 205/2021 desde 2025 e, em dezembro de 2025, anunciou que a atualização tinha chegado à [fase final](https://www.oab.org.br/noticia/63703/atualizacao-do-provimento-do-marketing-juridico-entra-na-fase-final-apos-encontro-com-presidentes-dos-teds). Até 15/12/2026, não encontramos texto novo publicado, então as regras citadas aqui continuam valendo. Acompanhe o andamento em [Revisão do Provimento 205: o que já se sabe e o que não muda](/conteudos/revisao-provimento-205).",
            },
          ],
        },
        {
          id: "quantos-perfis",
          title: "Quantos perfis o escritório de advocacia pode ter no Google?",
          summary: "Quantos perfis o escritório pode ter",
          blocks: [
            {
              type: "p",
              text: "Essa é uma dúvida comum. As diretrizes do Google tratam advogados como profissionais liberais, com regras próprias:",
            },
            {
              type: "ul",
              items: [
                "**Escritório com vários advogados que atendem o público:** o escritório tem um perfil para o endereço, e cada advogado pode ter um perfil próprio, só com o nome dele, sem o nome do escritório.",
                "**Advogado que atende sozinho sob uma marca:** o Google recomenda um único perfil, no formato “[marca]: [nome do advogado]”.",
                "**Um advogado com várias áreas:** um perfil só. O Google não aceita perfis separados por especialização do mesmo profissional.",
                "**Equipe de apoio:** secretárias, estagiários e atendentes não têm perfil próprio. Agentes de captação de contatos também não se qualificam.",
              ],
            },
            {
              type: "p",
              text: "Na nossa experiência, para a maioria dos escritórios pequenos e médios, um perfil bem cuidado do escritório rende mais do que vários perfis individuais abandonados. Perfis de sócios fazem sentido quando cada um atende o público e tem demanda própria.",
            },
          ],
        },
        {
          id: "passo-a-passo",
          title: "Passo a passo para configurar o Perfil da Empresa do escritório",
          summary: "Passo a passo para configurar o perfil",
          blocks: [
            { type: "h3", text: "1. Confira se o escritório já tem um perfil" },
            {
              type: "p",
              text: "Pesquise o nome do escritório e a cidade no Google Maps. Muitos escritórios já têm um perfil criado automaticamente ou por um ex-funcionário. Se ele existir e não estiver verificado, use a opção “Reivindicar esta empresa”. Se já estiver verificado por outra pessoa, o Google permite pedir acesso ao proprietário atual. Criar um perfil novo por cima de um existente gera um perfil duplicado, o que confunde quem pesquisa e vai contra as diretrizes do Google.",
            },
            { type: "h3", text: "2. Crie o perfil com a conta certa" },
            {
              type: "p",
              text: "Se não houver perfil, o cadastro começa em business.google.com/add. Use uma conta Google do escritório, e não a pessoal de um sócio ou a da agência. A agência pode ser adicionada depois como gerente, sem ficar com a propriedade. Assim, se o fornecedor mudar, o escritório não perde o perfil.",
            },
            { type: "h3", text: "3. Escreva o nome exatamente como o escritório se chama" },
            {
              type: "p",
              text: "As [diretrizes do Google](https://support.google.com/business/answer/3038177?hl=pt-BR) pedem que o nome seja o mesmo usado na fachada, no site e nos documentos, e proíbem acrescentar slogans, telefones, endereços, áreas de atuação ou cidades. Para advogados, isso também evita problemas com a OAB.",
            },
            {
              type: "table",
              head: ["Em vez de", "Prefira"],
              rows: [
                ["Silva Advogados - Advogado Previdenciário Vitória ES", "Silva Advogados"],
                ["Dra. Ana Souza - Melhor Advogada Trabalhista", "Dra. Ana Souza"],
                [
                  "Escritório Souza - Aposentadoria Rápida",
                  "Escritório Souza (o nome real, sem acréscimos)",
                ],
              ],
            },
            {
              type: "p",
              text: "Títulos como “Dr.” e “Dra.” são aceitos pelo Google no perfil de profissional liberal. A área de atuação vai na categoria, nos serviços e na descrição, e não no nome.",
            },
            { type: "h3", text: "4. Escolha a categoria principal" },
            {
              type: "p",
              text: "O Google orienta a escolher categorias que completem a frase “Essa empresa É”, e não “Essa empresa TEM”, usando o menor número possível. Para um escritório, a categoria principal costuma ser “Escritório de advocacia”. No perfil de um advogado, “Advogado”. O Google também oferece categorias por área do direito: use como secundárias apenas as áreas em que o escritório atua de fato. Categoria não é lugar para palavra-chave.",
            },
            { type: "h3", text: "5. Informe o endereço, ou a área de atendimento" },
            { type: "p", text: "Aqui moram as regras mais rígidas:" },
            {
              type: "ul",
              items: [
                "**Escritório próprio ou alugado com atendimento:** informe o endereço completo, com sala e andar.",
                "**Escritório virtual (só correspondência):** o Google diz que esse endereço não se qualifica para ter perfil.",
                "**Coworking:** só é aceito pelo Google se houver sinalização clara, atendimento ao cliente no local e equipe no horário informado. O Provimento 205/2021 (art. 8º, parágrafo único) admite a advocacia em coworking, com placa indicativa no local, desde que ela não seja divulgada junto com outras atividades ou empresas do mesmo espaço.",
                "**Escritório na residência:** se o advogado recebe clientes em casa, com placa permanente e horário de atendimento, o endereço pode ser cadastrado. O Anexo Único do Provimento admite placa discreta na residência do advogado.",
                "**Advogado que vai até o cliente:** quem atende no endereço do cliente cadastra o perfil como empresa de área de atendimento e oculta o endereço. O Google pede que a área não passe de cerca de 2 horas de distância da base, salvo quando uma área maior for adequada.",
                "**Advogado que atende só online:** as diretrizes do Google admitem perfil para empresas com local físico que recebe clientes ou que atendem no endereço do cliente. Quem atende só online não se encaixa em nenhum dos dois casos.",
              ],
            },
            { type: "h3", text: "6. Cadastre telefone, site e horário" },
            {
              type: "p",
              text: "Use um telefone que alguém realmente atende e o site oficial, ou a página de contato do escritório. O art. 44, §1º, do Código de Ética admite divulgar endereço, e-mail, site e horário de atendimento. No horário, informe o expediente real de atendimento e os horários especiais em feriados e recesso. Se o escritório atende só com hora marcada, as diretrizes do Google pedem para não informar horário de funcionamento.",
            },
            {
              type: "p",
              text: "Dica de medição: no link do site, acrescente parâmetros UTM (por exemplo, utm_source=google e utm_medium=perfil-empresa). Assim, o contato que chega pelo perfil não se mistura com o orgânico do site nem com o tráfego pago no seu relatório.",
            },
            { type: "h3", text: "7. Verifique o perfil" },
            {
              type: "p",
              text: "A verificação confirma ao Google que você está autorizado a representar o escritório, e o próprio Google a inclui entre as dicas para melhorar a classificação local. O Google escolhe automaticamente os métodos disponíveis, entre ligação ou SMS, e-mail, videochamada ao vivo, gravação de vídeo e cartão postal com código. Segundo a [ajuda do Google sobre verificação](https://support.google.com/business/answer/7107242?hl=pt-BR), a análise leva até 5 dias úteis e, em casos raros, mais.",
            },
            { type: "p", text: "Na videochamada de verificação, o Google pede para mostrar:" },
            {
              type: "ul",
              items: [
                "a localização: fachada, placa da rua ou estabelecimentos vizinhos;",
                "o negócio funcionando: a placa do escritório, materiais com a marca, a recepção;",
                "que você gerencia o local: acesso a áreas internas ou documentos não sensíveis.",
              ],
            },
            {
              type: "p",
              text: "Cuidado com o último item: em escritório de advocacia, documento não sensível quer dizer contrato de locação, conta de consumo ou alvará, e nunca pasta de cliente ou tela de processo. O sigilo profissional continua valendo diante da câmera.",
            },
            { type: "h3", text: "8. Escreva a descrição e os serviços" },
            {
              type: "p",
              text: "A descrição é o texto livre do perfil. Use-a para dizer o que o escritório faz, para quem e onde, com a sobriedade que o art. 3º do Provimento exige. Inclua o número de inscrição do escritório ou do advogado na OAB, que o art. 44 do Código de Ética exige em toda publicidade.",
            },
            {
              type: "table",
              head: ["Em vez de", "Prefira"],
              rows: [
                [
                  "“O escritório nº 1 em aposentadorias do ES. Ganhamos mais de 500 processos!”",
                  "“Atuação em direito previdenciário: aposentadorias, revisões e benefícios por incapacidade. Atendimento presencial em Vila Velha e online. OAB/ES nº 00.000.”",
                ],
                [
                  "“Especialistas em divórcio. Consulta grátis e parcelamos os honorários.”",
                  "“Atuação em direito de família e sucessões: divórcio, guarda, pensão alimentícia e inventário.”",
                ],
                [
                  "“Resolvemos seu problema com o banco em 30 dias.”",
                  "“Atuação em direito do consumidor e bancário, com orientação sobre cobranças indevidas e contratos.”",
                ],
              ],
            },
            {
              type: "p",
              text: "Os mesmos cuidados valem para a lista de serviços: nomes descritivos (“Revisão de aposentadoria”, “Inventário extrajudicial”), sem preço, sem prazo e sem promessa. “Especialista” só com título certificado ou notória especialização (art. 3º, III).",
            },
            { type: "h3", text: "9. Publique fotos que mostram o escritório, e só ele" },
            {
              type: "p",
              text: "Perfis com fotos atualizadas ajudam o cliente a reconhecer o lugar. Boas fotos para escritório de advocacia:",
            },
            {
              type: "ul",
              items: [
                "fachada e placa, para quem vai pela primeira vez;",
                "recepção e sala de reunião, sem processos ou telas à vista;",
                "foto profissional dos advogados, admitida pelo art. 5º, §2º, do Provimento;",
                "logomarca do escritório.",
              ],
            },
            {
              type: "p",
              text: "Fique longe de fotos de carros, viagens e bens pessoais, porque a ostentação é vedada em qualquer publicidade (art. 6º, parágrafo único). Também não use a logomarca ou os símbolos oficiais da OAB (art. 5º, §2º).",
            },
            { type: "h3", text: "10. Crie uma rotina de avaliações e respostas" },
            {
              type: "p",
              text: "Avaliações pesam no destaque do perfil e na decisão de quem pesquisa. É também o ponto de maior risco, porque envolve duas regras ao mesmo tempo: a política do Google e a ética da advocacia.",
            },
            { type: "p", text: "O que a política do Google proíbe:" },
            {
              type: "ul",
              items: [
                "oferecer qualquer vantagem em troca de avaliação, ou da retirada de uma avaliação negativa;",
                "pedir avaliações só aos clientes satisfeitos, ou desestimular as negativas;",
                "avaliações de sócios, funcionários, parentes ou concorrentes, por conflito de interesses;",
                "avaliações compradas, de contas falsas ou em volume artificial.",
              ],
            },
            {
              type: "p",
              text: "Pedir avaliação a clientes reais, sem incentivo e sem tentar influenciar a nota ou o texto, é permitido pelo Google. Na prática, o pedido funciona melhor no encerramento natural do atendimento, enviado a todos os clientes, com o link direto do perfil. Evite pedir a avaliação ali mesmo, na frente da equipe, o que pode soar como pressão.",
            },
            { type: "p", text: "Do lado da OAB, três cuidados:" },
            {
              type: "ol",
              items: [
                "**Não transforme avaliação em anúncio.** Uma avaliação que cita o resultado de um caso não pode ser reaproveitada em post, anúncio ou landing page. O Provimento veda a menção a casos concretos e resultados (arts. 4º, §2º, e 6º, parágrafo único).",
                "**Responda sem revelar o caso.** Agradeça e, se for uma crítica, ofereça um canal privado. Nunca confirme detalhes do processo, nem mesmo para se defender. Violar o sigilo profissional sem justa causa é infração disciplinar (art. 34, VII, do Estatuto da Advocacia), e o nome e a situação do cliente são dados pessoais protegidos pela LGPD.",
                "**Avaliação falsa ou ofensiva se denuncia, não se discute.** O Google tem um [canal para denunciar conteúdo](https://support.google.com/contributionpolicy/answer/7445749?hl=pt-BR) que viola a política do Maps. Uma resposta pública agressiva fica visível para todo mundo que pesquisar o escritório.",
              ],
            },
            {
              type: "p",
              text: "Modelo de resposta a avaliação positiva: “Agradecemos a avaliação. Ficamos à disposição.”",
            },
            {
              type: "p",
              text: "Modelo de resposta a avaliação negativa: “Lamentamos que a sua experiência não tenha sido boa. Por dever de sigilo, não comentamos atendimentos em público. Se quiser conversar, fale com a nossa equipe pelo telefone do perfil.”",
            },
          ],
        },
        {
          id: "manter-todo-mes",
          title: "O que manter todo mês",
          summary: "O que manter todo mês",
          blocks: [
            {
              type: "p",
              text: "Um perfil bem configurado perde força se ficar parado. Esta é a rotina que recomendamos:",
            },
            {
              type: "figure",
              src: "/images/article-google-meu-negocio/avaliacoes.jpg",
              alt: "Cinco estrelas amarelas acima de um tablet",
              credit: {
                author: "Towfiqu barbhuiya",
                href: "https://www.pexels.com/photo/11894045/",
                source: "Pexels",
              },
            },
            {
              type: "ul",
              items: [
                "conferir se nome, endereço, telefone e horário continuam iguais aos do site;",
                "atualizar horários especiais antes de feriados e do recesso forense;",
                "responder às avaliações novas;",
                "trocar ou acrescentar fotos recentes da equipe e do espaço;",
                "verificar sugestões de edição feitas por terceiros e recusar as indevidas;",
                "acompanhar no painel do perfil quantas ligações, rotas e cliques no site ele gerou.",
              ],
            },
          ],
        },
        {
          id: "visao-da-scale",
          title: "Como a Scale trata o Perfil da Empresa nas operações",
          summary: "Como a Scale trata o perfil",
          blocks: [
            {
              type: "p",
              text: "Nas operações que conduzimos para escritórios de advocacia, o perfil entra junto com o site e as campanhas, e não como tarefa isolada. Os critérios que seguimos:",
            },
            {
              type: "ol",
              items: [
                "**Mesmos dados em todo lugar.** Nome, endereço e telefone idênticos no perfil, no site, nas redes e nos diretórios. Divergência confunde o cliente e o Google.",
                "**Uma única fonte de contato.** O telefone do perfil cai no mesmo atendimento das campanhas, com o mesmo roteiro e o mesmo tempo de resposta. Na nossa operação, o atraso na primeira resposta é o ponto em que mais escritórios perdem contatos, seja qual for o canal.",
                "**Medição separada.** O link do site tem UTM próprio, para saber quantos contatos vêm do perfil e quantos viram contrato.",
                "**Revisão ética antes de publicar.** Descrição, serviços, fotos e respostas passam pelo mesmo checklist que usamos nos anúncios, descrito no guia [Tráfego pago para advogados: o que a OAB permite](/conteudos/trafego-pago-para-advogados-oab).",
              ],
            },
            {
              type: "p",
              text: "O perfil também conversa com a página de destino. Se o botão “Site” leva a uma página lenta ou genérica, parte do interesse se perde. Veja como estruturar essa página em [Landing pages jurídicas que conduzem a conversa certa](/conteudos/landing-pages-juridicas).",
            },
          ],
        },
        {
          id: "checklist",
          title: "Checklist final do Perfil da Empresa",
          summary: "Checklist final",
          blocks: [
            {
              type: "ul",
              items: [
                "O perfil foi reivindicado ou criado na conta Google do escritório?",
                "O nome é exatamente o da fachada e do site, sem palavras-chave?",
                "A categoria principal descreve o que o escritório é?",
                "O endereço tem atendimento real, ou a área de atendimento está configurada com o endereço oculto?",
                "Telefone, site com UTM e horário estão corretos?",
                "O perfil está verificado?",
                "Descrição e serviços estão sem preço, promessa, superlativo e “especialista” sem título, e trazem o número de inscrição na OAB?",
                "As fotos mostram o escritório e a equipe, sem ostentação e sem os símbolos oficiais da OAB?",
                "O pedido de avaliação vai para todos os clientes, sem incentivo?",
                "As respostas às avaliações preservam o sigilo?",
              ],
            },
          ],
        },
      ]}
      faq={[
        {
          question: "Advogado pode ter Google Meu Negócio?",
          answer:
            "Pode. O Google trata advogados como profissionais liberais, e as regras da OAB admitem divulgar dados de contato, endereço, horário e fotos do escritório com sobriedade (art. 44 do Código de Ética e art. 5º, §2º, do Provimento 205/2021). O cadastro é gratuito.",
        },
        {
          question: "Posso colocar a área de atuação e a cidade no nome do perfil?",
          answer:
            "Não. As diretrizes do Google proíbem acrescentar informações ao nome real do escritório. A área vai na categoria, nos serviços e na descrição.",
        },
        {
          question: "Posso pedir avaliações aos meus clientes?",
          answer:
            "O Google permite pedir avaliações a clientes reais, sem oferecer vantagem e sem pedir só aos satisfeitos. Não reaproveite em publicidade avaliações que citem resultados de casos.",
        },
        {
          question: "Advogado que trabalha em casa ou só online pode ter perfil?",
          answer:
            "Depende do atendimento. Quem recebe clientes em casa, com placa e horário, pode cadastrar o endereço. Quem vai até o cliente usa a área de atendimento com o endereço oculto. Quem atende só online não se qualifica, assim como o escritório virtual usado só para correspondência.",
        },
        {
          question: "Cada advogado do escritório pode ter o seu perfil?",
          answer:
            "Pode, se atender o público. O perfil individual leva só o nome do advogado, e o escritório mantém um perfil próprio para o endereço.",
        },
        {
          question: "Posso pagar para aparecer em primeiro no Google Maps?",
          answer:
            "Não. Segundo o Google, não há como solicitar ou pagar por uma classificação local melhor. O que melhora a posição são dados completos, verificação e avaliações reais.",
        },
        {
          question: "Quanto tempo leva para o perfil começar a aparecer?",
          answer:
            "A análise da verificação leva até 5 dias úteis e, às vezes, mais. O Google não informa prazo para a posição nas buscas, que depende de relevância, distância e destaque.",
        },
        {
          question: "Como respondo a uma avaliação negativa sem violar o sigilo?",
          answer:
            "Agradeça, diga que não comenta atendimentos em público e ofereça um canal privado. Não confirme dados do cliente nem detalhes do processo.",
        },
      ]}
      notice="Este conteúdo tem caráter informativo e não substitui a consulta ao Tribunal de Ética e Disciplina da sua seccional sobre situações específicas."
      cta={{
        title: "Quer que o Perfil da Empresa, o site e as campanhas do seu escritório trabalhem juntos?",
        text: "[Agende um diagnóstico](/servicos) com o time da Scale Company.",
      }}
      sources={[
        "Google. [Diretrizes para representar sua empresa no Google](https://support.google.com/business/answer/3038177?hl=pt-BR). Consultado em 15/12/2026.",
        "Google. [Dicas para melhorar a classificação local no Google](https://support.google.com/business/answer/7091?hl=pt-BR). Consultado em 15/12/2026.",
        "Google. [Adicionar ou reivindicar seu Perfil da Empresa](https://support.google.com/business/answer/2911778?hl=pt-BR). Consultado em 15/12/2026.",
        "Google. [Verificar o Perfil da Empresa](https://support.google.com/business/answer/7107242?hl=pt-BR). Consultado em 15/12/2026.",
        "Google. [Conteúdo proibido e restrito no Google Maps](https://support.google.com/contributionpolicy/answer/7400114?hl=pt-br). Consultado em 15/12/2026.",
        "Google. [Denunciar ou corrigir conteúdo no Google Maps](https://support.google.com/contributionpolicy/answer/7445749?hl=pt-BR). Consultado em 15/12/2026.",
        "Conselho Federal da OAB. [Provimento nº 205/2021](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021), arts. 2º a 8º e Anexo Único. Consultado em 15/12/2026.",
        "Conselho Federal da OAB. [Código de Ética e Disciplina (Resolução nº 02/2015)](https://www.oab.org.br/leisnormas/legislacao/resolucoes/02-2015), arts. 39 a 47-A. Consultado em 15/12/2026.",
        "Conselho Federal da OAB. [Atualização do Provimento do Marketing Jurídico entra na fase final após encontro com presidentes dos TEDs](https://www.oab.org.br/noticia/63703/atualizacao-do-provimento-do-marketing-juridico-entra-na-fase-final-apos-encontro-com-presidentes-dos-teds), 08/12/2025.",
        "[Lei nº 8.906/1994](https://www.planalto.gov.br/ccivil_03/leis/l8906.htm) (Estatuto da Advocacia e da OAB), art. 34. Consultada em 15/12/2026.",
        "[Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) (Lei Geral de Proteção de Dados). Consultada em 15/12/2026.",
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
