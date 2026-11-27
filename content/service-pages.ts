import type { Locale } from "@/i18n/routing";

// Páginas por serviço (/servicos/<slug>/, /en/services/<slug>/). O slug é o mesmo
// de site.services (os widgets e o nome curto vêm de lá). Sem tradução, a /en mostra
// o texto em português com o aviso e o canonical aponta para a versão pt (igual ao blog).
// TODO(content): rascunho da Vispe para revisão do time antes de publicar.

export type ServicePage = {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  /** H1 e resposta direta logo abaixo (o trecho que buscadores e IAs citam). */
  title: string;
  lead: string;
  /**
   * widgets: ids da parede do Fin mostrados ao lado da resposta, além dos do serviço.
   * No desktop eles ficam numa grade de 6 colunas (pequeno = 1, médio = 3, grande = 6):
   * escolha os extras para a soma fechar as linhas, sem buraco no fim.
   */
  whatIs: { question: string; answer: readonly string[]; widgets?: readonly string[] };
  /** intro: frase ao lado dos sinais, antes do botão. */
  forWho: { title: string; intro: string; items: readonly string[] };
  howItWorks: { title: string; steps: readonly { title: string; text: string }[] };
  /** widgets: ids da parede do Fin (content/<locale>/fin-wall.ts) que ilustram cada item. */
  includes: { title: string; items: readonly { title: string; text: string; widgets: readonly string[] }[] };
  comparison: {
    title: string;
    /** A primeira coluna é a da Vispe (destacada). */
    columns: readonly string[];
    rows: readonly { label: string; values: readonly string[] }[];
  };
  /** Tags de solução dos estudos de caso (case_studies.solution) mostrados na página. */
  caseSolutions: readonly string[];
  /**
   * Playlist do YouTube do serviço (carrossel de vídeos, só em pt-BR). Playlist nova:
   * libere o id também em supabase/functions/youtube-episodes (ALLOWED_PLAYLISTS).
   */
  playlistId?: string;
  faq: readonly { question: string; answer: string }[];
};

/** Textos fixos do modelo de página. */
export type ServicePageLabels = {
  eyebrow: string;
  breadcrumb: string;
  cta: string;
  casesTitle: string;
  casesMore: string;
  faqTitle: string;
  /** Aviso na /en enquanto a página não tem tradução (vazio em português). */
  portugueseOnly: string;
  /** Rótulo da faixa de vídeos (aria-label), antes do nome do serviço. */
  videos: string;
};

const labels: Record<Locale, ServicePageLabels> = {
  "pt-BR": {
    eyebrow: "Serviço",
    breadcrumb: "Serviços",
    cta: "Fazer o diagnóstico",
    casesTitle: "Estudos de caso",
    casesMore: "Ver todos os estudos de caso",
    faqTitle: "Perguntas frequentes",
    portugueseOnly: "",
    videos: "Vídeos sobre",
  },
  "en-US": {
    eyebrow: "Service",
    breadcrumb: "Services",
    cta: "Get the assessment",
    casesTitle: "Case studies",
    casesMore: "See all case studies",
    faqTitle: "Frequently asked questions",
    portugueseOnly: "This page is available in Portuguese only.",
    videos: "Videos about",
  },
};

const ptBR: readonly ServicePage[] = [
  {
    slug: "controladoria-financeira",
    seoTitle: "Controladoria financeira para PMEs",
    seoDescription:
      "Controladoria financeira da Vispe: auditoria das rotinas financeiras, DRE gerencial, fluxo de caixa e indicadores numa rotina mensal, para você decidir com números confiáveis.",
    title: "Controladoria financeira para PMEs",
    lead: "A controladoria financeira da Vispe audita as rotinas financeiras da sua empresa, organiza o DRE gerencial, o fluxo de caixa e os indicadores numa rotina mensal e orienta o seu time no que precisa mudar. Assim você sabe, com números confiáveis, onde a empresa ganha e onde perde margem.",
    whatIs: {
      question: "O que é controladoria financeira?",
      widgets: ["balance", "cash-runway", "ebitda", "next-due", "gross-margin"],
      answer: [
        "Controladoria financeira é a área que confere os números da empresa e os transforma em informação para decidir. Ela audita os lançamentos e as rotinas do financeiro, consolida receitas, custos e despesas no DRE gerencial, projeta o fluxo de caixa e acompanha indicadores como margem, inadimplência e ponto de equilíbrio.",
        "Na prática, é a diferença entre olhar o saldo do banco e entender por que ele está assim: quais produtos e clientes dão lucro, quais custos crescem mais rápido que a receita e quanto caixa a empresa terá nos próximos meses.",
      ],
    },
    forWho: {
      title: "Para quem é a controladoria financeira?",
      intro: "Se você se reconhece em pelo menos um destes sinais, a controladoria vai fazer diferença no resultado da sua empresa.",
      items: [
        "A empresa vende bem, mas o caixa não cresce na mesma proporção.",
        "Preço, contratações e investimentos são decididos no achismo.",
        "Você não sabe com segurança quais produtos, serviços ou clientes dão lucro.",
        "O fechamento do mês depende de planilhas soltas e demora para sair, quando sai.",
        "A empresa quer captar recursos, vender ou receber um sócio e precisa de números que se sustentem.",
      ],
    },
    howItWorks: {
      title: "Como funciona a controladoria da Vispe?",
      steps: [
        {
          title: "Diagnóstico",
          text: "Um raio-X das finanças: processos, caixa, margens e custos ocultos, para mapear onde a empresa perde dinheiro e onde estão as maiores oportunidades.",
        },
        {
          title: "Auditoria e orientação",
          text: "Auditamos o plano de contas e as rotinas de contas a pagar, contas a receber e conciliação feitas pelo seu time, apontamos o que está errado e orientamos a correção. A execução segue com a sua equipe; a controladoria garante que os números fecham.",
        },
        {
          title: "Rotina mensal",
          text: "Todo mês, conferimos o fechamento, analisamos margens e indicadores e fazemos uma reunião para transformar os números em decisões.",
        },
        {
          title: "Acompanhamento contínuo",
          text: "Caixa, projeções e indicadores atualizados no Fin 24/7, o painel da Vispe, para decidir a qualquer hora.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Fluxo de caixa",
          widgets: ["cash-flow-30d"],
          text: "Projeção de entradas e saídas para antecipar apertos e decidir investimentos com segurança.",
        },
        {
          title: "DRE gerencial",
          widgets: ["expenses-by-category", "ytd-profit"],
          text: "Receita, custos e despesas organizados para mostrar a margem real de cada linha do negócio.",
        },
        {
          title: "Indicadores financeiros",
          widgets: ["net-margin", "gross-margin", "break-even"],
          text: "Margem, inadimplência, ticket médio e ponto de equilíbrio acompanhados todo mês.",
        },
        {
          title: "Rotina de fechamento",
          widgets: ["monthly-report", "reconciliation"],
          text: "Conferência do fechamento mensal e da conciliação bancária, para você confiar nos números que usa para decidir.",
        },
      ],
    },
    comparison: {
      title: "Controladoria, BPO financeiro ou só a contabilidade?",
      columns: ["Controladoria Vispe", "BPO financeiro", "Só a contabilidade"],
      rows: [
        {
          label: "Foco",
          values: [
            "Auditar, orientar e analisar: margem, caixa e valor da empresa",
            "Executar as rotinas do financeiro",
            "Obrigações fiscais e contábeis",
          ],
        },
        {
          label: "Papel",
          values: [
            "Confere o que o financeiro faz e orienta o que precisa mudar",
            "Lança, paga, recebe e concilia",
            "Apura e registra o que já aconteceu",
          ],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas em controladoria, M&A e captação",
            "Equipe operacional",
            "Equipe contábil",
          ],
        },
        {
          label: "Olhar",
          values: ["Para a frente: projeção de caixa e cenários", "O dia a dia das contas", "Principalmente para o passado"],
        },
        {
          label: "Painel",
          values: ["Fin 24/7 com caixa e indicadores", "Relatórios operacionais", "Relatórios contábeis periódicos"],
        },
      ],
    },
    caseSolutions: ["Controladoria financeira"],
    playlistId: "PLvYKJsau6evITb_6OVDMK8PDwIxciaxPi",
    faq: [
      {
        question: "Qual a diferença entre controladoria e contabilidade?",
        answer:
          "A contabilidade cuida das obrigações fiscais e registra o que já aconteceu. A controladoria é gerencial: organiza os mesmos números para a gestão, mostra a margem real de cada parte do negócio e projeta o caixa para orientar as próximas decisões. Uma não substitui a outra.",
      },
      {
        question: "A controladoria faz os lançamentos e pagamentos da empresa?",
        answer:
          "Não. Executar as rotinas (lançar, pagar, receber e conciliar) é papel do financeiro da empresa ou de um BPO financeiro. A controladoria fica um nível acima: audita esses processos, confere se os números estão certos, orienta o que precisa ser corrigido e transforma os dados em análise para decisão.",
      },
      {
        question: "Minha empresa precisa de controladoria financeira?",
        answer:
          "Se a empresa vende bem mas o caixa não cresce, se as decisões são tomadas no achismo ou se você gasta tempo demais apagando incêndios, sim. A controladoria traz previsibilidade de caixa, clareza sobre o que gera lucro de verdade e proteção contra desperdícios.",
      },
      {
        question: "O que é DRE gerencial?",
        answer:
          "É o demonstrativo de resultado montado para a gestão, e não para o fisco. Ele organiza receita, custos e despesas de forma a mostrar, mês a mês, a margem real de cada produto, serviço ou unidade da empresa.",
      },
      {
        question: "A controladoria serve para empresas pequenas?",
        answer:
          "Sim. A Vispe atende principalmente pequenas e médias empresas que querem sair do improviso financeiro. A PME não precisa montar uma área de controladoria interna: o time da Vispe audita, orienta e analisa os números junto com quem já cuida do financeiro.",
      },
      {
        question: "Como a controladoria aumenta o valor da empresa?",
        answer:
          "Ao revelar margens e custos que, corrigidos, aumentam o lucro, que é a base do valuation. E porque números organizados e verificáveis dão segurança a bancos, investidores e compradores: o valor da empresa deixa de ser uma promessa e passa a ser sustentado por dados.",
      },
    ],
  },
  {
    slug: "aceleracao-comercial",
    seoTitle: "Aceleração comercial para PMEs",
    seoDescription:
      "Aceleração comercial da Vispe: funil, playbook de vendas, metas e indicadores para a sua PME vender mais e com margem melhor, ligando cada venda ao resultado financeiro.",
    title: "Aceleração comercial para PMEs",
    lead: "A aceleração comercial da Vispe estrutura o funil, o playbook de vendas e as metas do seu time, com cada etapa medida por dados. O objetivo não é só vender mais: é vender para os clientes e com os preços que deixam lucro no caixa.",
    whatIs: {
      question: "O que é aceleração comercial?",
      widgets: ["receivables", "gross-margin", "cash-flow-30d", "default-rate", "net-margin", "in-today", "monthly-report", "cfo-meeting"],
      answer: [
        "Aceleração comercial é a estruturação da área de vendas para que o crescimento deixe de depender do dono ou de um vendedor estrela. Ela define o cliente ideal, desenha as etapas do funil, cria o playbook com o passo a passo de cada venda e acompanha metas e indicadores toda semana.",
        "Na Vispe, a área comercial anda junto com o financeiro: olhamos ticket médio, margem por cliente e prazo de recebimento, para que cada contrato novo melhore o resultado da empresa, e não apenas o faturamento.",
      ],
    },
    forWho: {
      title: "Para quem é a aceleração comercial?",
      intro: "Se você se reconhece em pelo menos um destes sinais, estruturar a área comercial vai mudar o ritmo de crescimento da sua empresa.",
      items: [
        "As vendas dependem de você ou de uma ou duas pessoas do time.",
        "O faturamento sobe e desce sem que ninguém saiba explicar por quê.",
        "Não existe um processo claro do primeiro contato até o fechamento.",
        "A empresa vende muito para clientes que dão pouca margem ou pagam atrasado.",
        "Você quer crescer, mas não sabe quanto investir em vendas nem que retorno esperar.",
      ],
    },
    howItWorks: {
      title: "Como funciona a aceleração comercial da Vispe?",
      steps: [
        {
          title: "Diagnóstico comercial",
          text: "Analisamos o funil atual, a carteira de clientes, os preços e a margem de cada venda, para achar onde a empresa perde negócios e dinheiro.",
        },
        {
          title: "Estratégia e funil",
          text: "Definimos o cliente ideal, as etapas do funil e as metas de cada uma, ligadas ao resultado financeiro que a empresa quer alcançar.",
        },
        {
          title: "Playbook e time",
          text: "Documentamos o processo de vendas no playbook e organizamos papéis, rotinas e ritos do time comercial.",
        },
        {
          title: "Gestão por indicadores",
          text: "Acompanhamos conversão, ticket médio e receita contra a meta, com ajustes de rota a cada ciclo.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Funil comercial",
          widgets: ["revenue"],
          text: "Etapas claras do primeiro contato ao fechamento, com taxa de conversão medida em cada uma.",
        },
        {
          title: "Playbook de vendas",
          widgets: ["tasks", "payment-confirmed"],
          text: "O passo a passo de cada venda documentado, para o time vender do mesmo jeito e treinar quem chega.",
        },
        {
          title: "Inteligência de dados",
          widgets: ["avg-ticket", "gross-margin", "break-even"],
          text: "Ticket médio, margem por cliente e ponto de equilíbrio orientando onde vale a pena investir.",
        },
        {
          title: "Gestão de time",
          widgets: ["revenue-goal", "calendar"],
          text: "Metas, rotinas e acompanhamento do time comercial para manter o ritmo das vendas.",
        },
      ],
    },
    comparison: {
      title: "Aceleração comercial, gerente de vendas ou agência de leads?",
      columns: ["Aceleração comercial Vispe", "Contratar um gerente de vendas", "Só agência de marketing"],
      rows: [
        {
          label: "Foco",
          values: ["Processo de vendas ligado à margem e ao caixa", "Gestão do time de vendas", "Geração de contatos e visibilidade"],
        },
        {
          label: "Processo",
          values: [
            "Funil, playbook e metas estruturados e documentados",
            "Depende da experiência do profissional",
            "Termina na entrega do contato",
          ],
        },
        {
          label: "Olhar financeiro",
          values: ["Ticket, margem e recebimento de cada venda", "Normalmente focado no volume", "Custo por contato"],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas comerciais e financeiros",
            "Uma pessoa, que ainda precisa montar o processo",
            "Equipe de marketing",
          ],
        },
        {
          label: "Indicadores",
          values: ["Painel com receita, meta e conversão", "Depende da estrutura da empresa", "Métricas de campanha"],
        },
      ],
    },
    caseSolutions: ["Aceleração comercial"],
    playlistId: "PLvYKJsau6evIAbgvYEzQcO3O5vSghkdIL",
    faq: [
      {
        question: "Qual a diferença entre aceleração comercial e marketing?",
        answer:
          "O marketing atrai interessados. A aceleração comercial organiza o que acontece depois: como o time aborda, qualifica, negocia e fecha, e como cada etapa é medida. Uma área alimenta a outra, mas sem processo comercial os contatos gerados pelo marketing se perdem.",
      },
      {
        question: "O que é um playbook de vendas?",
        answer:
          "É o manual da área comercial: quem é o cliente ideal, como abordar, que perguntas fazer, como apresentar a proposta e como lidar com objeções. Com ele, o time vende de forma consistente e novos vendedores aprendem mais rápido.",
      },
      {
        question: "Vender mais sempre aumenta o lucro?",
        answer:
          "Não. Vender para clientes com margem baixa, com desconto demais ou com prazos longos pode aumentar o faturamento e apertar o caixa. Por isso a Vispe acompanha margem, ticket médio e recebimento junto com o volume de vendas.",
      },
      {
        question: "Minha empresa é pequena. Faz sentido estruturar a área comercial?",
        answer:
          "Sim. Quanto antes o processo existir, menos o crescimento depende do dono. Para a PME, estruturar o funil e o playbook é o que permite contratar vendedores e crescer sem perder o controle.",
      },
      {
        question: "Quanto tempo leva para ver resultado?",
        answer:
          "Depende do ciclo de vendas do seu negócio. Os primeiros ganhos costumam vir da organização do funil e da priorização dos clientes certos; os resultados mais consistentes aparecem quando o time passa a seguir o playbook e as metas a cada ciclo.",
      },
      {
        question: "A aceleração comercial aumenta o valor da empresa?",
        answer:
          "Sim. Receita previsível, que não depende do dono, é um dos pontos que investidores e compradores mais valorizam. Um processo comercial documentado e medido torna o crescimento crível e sustenta um valuation maior.",
      },
    ],
  },
  {
    slug: "captacao-de-recursos",
    seoTitle: "Captação de recursos para empresas",
    seoDescription:
      "Captação de recursos com a Vispe: preparamos números, tese e pitch deck e conectamos sua empresa a investidores, bancos e fundos de investimento, conduzindo a negociação até o capital chegar.",
    title: "Captação de recursos para empresas",
    lead: "A Vispe prepara os números, a tese de investimento e o pitch deck da sua empresa, conecta você a investidores, bancos e fundos de investimento e conduz a negociação. O objetivo é que o capital chegue no valor, no prazo e nas condições certas para o seu momento.",
    whatIs: {
      question: "O que é captação de recursos?",
      widgets: ["ebitda", "ytd-profit", "revenue", "net-margin", "monthly-report", "income-statement"],
      answer: [
        "Captação de recursos é a busca de capital para financiar o crescimento da empresa, seja com dívida (bancos e linhas de crédito) ou com a entrada de sócios e investidores (equity). Envolve definir quanto captar, para quê, de quem e em que condições.",
        "Antes de qualquer reunião, o investidor quer números confiáveis e uma tese clara: por que a empresa vai crescer e como o dinheiro será usado. Preparar isso bem é o que separa uma rodada fechada em boas condições de meses de conversa sem resultado.",
      ],
    },
    forWho: {
      title: "Para quem é a captação de recursos?",
      intro: "Se você se reconhece em pelo menos um destes sinais, uma captação bem estruturada pode acelerar o próximo salto da sua empresa.",
      items: [
        "A empresa tem demanda para crescer, mas falta caixa para investir.",
        "Você quer abrir uma filial, lançar um produto ou comprar um concorrente.",
        "As conversas com bancos e investidores não avançam ou terminam em condições ruins.",
        "Você não sabe quanto a sua empresa vale nem quanto ceder de participação.",
        "Os números da empresa não estão prontos para passar por uma análise de investidor.",
      ],
    },
    howItWorks: {
      title: "Como funciona a captação com a Vispe?",
      steps: [
        {
          title: "Diagnóstico e estratégia",
          text: "Entendemos o momento da empresa e definimos quanto captar, para quê e qual tipo de capital faz mais sentido: dívida, equity ou uma combinação.",
        },
        {
          title: "Preparação",
          text: "Organizamos os números, projetamos os resultados e montamos a tese de investimento, o valuation e o pitch deck.",
        },
        {
          title: "Conexão com investidores",
          text: "Apresentamos a empresa aos investidores, bancos e fundos de investimento com o perfil certo para a operação.",
        },
        {
          title: "Negociação e fechamento",
          text: "Conduzimos a negociação dos termos e acompanhamos a operação até o capital entrar no caixa.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Estruturação da rodada",
          widgets: ["cash-runway"],
          text: "Valor, uso dos recursos e tipo de capital definidos a partir das projeções da empresa.",
        },
        {
          title: "Rede de investidores",
          widgets: ["market", "cfo-meeting"],
          text: "Acesso a investidores, bancos e fundos de investimento alinhados ao porte e ao setor da sua empresa.",
        },
        {
          title: "Pitch deck",
          widgets: ["ebitda", "gross-margin", "net-margin"],
          text: "A apresentação da empresa com tese, números e projeções que se sustentam numa análise.",
        },
        {
          title: "Negociação de termos",
          widgets: ["balance", "in-today"],
          text: "Condições, participação e garantias negociadas para proteger você e o futuro da empresa.",
        },
      ],
    },
    comparison: {
      title: "Captar com assessoria, sozinho ou só com o banco?",
      columns: ["Captação com a Vispe", "Buscar investidores sozinho", "Só o gerente do banco"],
      rows: [
        {
          label: "Opções",
          values: ["Dívida, equity ou combinação, comparadas lado a lado", "Os contatos que você já tem", "Os produtos de um banco"],
        },
        {
          label: "Preparação",
          values: ["Números, valuation, tese e pitch deck prontos para análise", "Feita por você, no tempo que sobra", "Documentação pedida pelo banco"],
        },
        {
          label: "Negociação",
          values: ["Conduzida por especialistas, ao seu lado", "Você contra investidores experientes", "Condições padrão do banco"],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas em captação, valuation e M&A",
            "Você e o seu time",
            "Gerente da conta",
          ],
        },
        {
          label: "Tempo",
          values: ["Você segue tocando a empresa", "Tira o foco da operação", "Depende do processo do banco"],
        },
      ],
    },
    caseSolutions: ["Captação de recursos"],
    playlistId: "PLvYKJsau6evJveXhoQCB_BjM6exPZbasw",
    faq: [
      {
        question: "Qual a diferença entre captar com dívida e com equity?",
        answer:
          "Na dívida, a empresa pega um empréstimo e devolve com juros, sem ceder participação. No equity, um investidor ou um fundo de investimento coloca dinheiro em troca de uma parte da empresa e passa a ser sócio. A escolha depende do momento, do custo do capital e de quanto controle você quer manter.",
      },
      {
        question: "Quanto da empresa vou precisar ceder?",
        answer:
          "Depende do valor da empresa e de quanto será captado. Por isso o valuation vem antes da negociação: ele define o preço de cada participação e evita ceder mais do que o necessário.",
      },
      {
        question: "Minha empresa precisa estar dando lucro para captar?",
        answer:
          "Não necessariamente, mas precisa ter números organizados e uma tese convincente. Investidores e fundos de investimento avaliam o potencial de crescimento; bancos olham principalmente a capacidade de pagamento e as garantias.",
      },
      {
        question: "O que é um pitch deck?",
        answer:
          "É a apresentação da empresa para investidores e fundos de investimento: o problema que ela resolve, o mercado, o modelo de negócio, os números, as projeções e o uso dos recursos. É o primeiro filtro de qualquer investidor.",
      },
      {
        question: "Quanto tempo leva uma captação?",
        answer:
          "Varia com o tipo de capital e o tamanho da operação. Linhas de crédito costumam ser mais rápidas; rodadas com investidores e fundos de investimento passam por análise e due diligence e levam mais tempo. Chegar com os números prontos é o que mais encurta o processo.",
      },
      {
        question: "A Vispe também ajuda depois que o dinheiro entra?",
        answer:
          "Sim. Com a controladoria financeira, a Vispe acompanha o uso dos recursos e os resultados prometidos aos investidores, o que mantém a confiança e prepara a próxima rodada.",
      },
    ],
  },
  {
    slug: "ma",
    seoTitle: "Assessoria em fusões e aquisições (M&A)",
    seoDescription:
      "Assessoria em M&A da Vispe: compra, venda e fusão de empresas, do mapeamento de oportunidades à due diligence, negociação, contratos e fechamento, com mais de R$ 700 milhões transacionados.",
    title: "Assessoria em fusões e aquisições (M&A)",
    lead: "A Vispe conduz a compra, a venda e a fusão de empresas do começo ao fim: mapeamento de oportunidades, valuation, due diligence, negociação, contratos e fechamento. As operações assessoradas pela Vispe já somam mais de R$ 700 milhões.",
    whatIs: {
      question: "O que é M&A?",
      widgets: ["ebitda", "ytd-profit", "net-margin", "avg-ticket", "income-statement", "market", "balance"],
      answer: [
        "M&A (do inglês mergers and acquisitions) são as operações de fusão e aquisição de empresas: vender a empresa ou parte dela, comprar um concorrente ou um fornecedor, ou unir dois negócios. São decisões que mudam o patrimônio de quem participa.",
        "Uma operação de M&A envolve encontrar a contraparte certa, chegar a um valor justo, verificar tudo o que está por trás dos números na due diligence e negociar contratos que protejam o comprador e o vendedor. Cada etapa mal feita pode custar parte do valor do negócio.",
      ],
    },
    forWho: {
      title: "Para quem é a assessoria em M&A?",
      intro: "Se você se reconhece em pelo menos um destes sinais, ter uma assessoria ao seu lado pode fazer diferença no valor e na segurança da operação.",
      items: [
        "Você pensa em vender a empresa, total ou parcialmente, nos próximos anos.",
        "Recebeu uma proposta de compra e não sabe se o valor é justo.",
        "Quer crescer comprando um concorrente, um fornecedor ou uma carteira de clientes.",
        "Está planejando a sucessão e a saída de sócios.",
        "Quer unir forças com outra empresa e precisa estruturar a operação.",
      ],
    },
    howItWorks: {
      title: "Como funciona o M&A com a Vispe?",
      steps: [
        {
          title: "Preparação e valuation",
          text: "Organizamos os números da empresa, calculamos o valor e preparamos o material que será apresentado à outra parte.",
        },
        {
          title: "Mapeamento de oportunidades",
          text: "Buscamos compradores, vendedores ou parceiros com o perfil certo e fazemos as primeiras aproximações com sigilo.",
        },
        {
          title: "Due diligence e negociação",
          text: "Conduzimos a due diligence e a negociação de preço, forma de pagamento e garantias.",
        },
        {
          title: "Contratos",
          text: "Elaboramos o SPA, o contrato de compra e venda de participações, e os demais documentos do deal, com preço, forma de pagamento, garantias e condições de fechamento do jeito que foram negociados.",
        },
        {
          title: "Fechamento",
          text: "Acompanhamos a assinatura, o cumprimento das condições e a transição até o deal estar concluído.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Mapeamento de compradores",
          widgets: ["market"],
          text: "Busca e qualificação de compradores, vendedores ou parceiros alinhados à estratégia da operação.",
        },
        {
          title: "Negociação",
          widgets: ["ebitda", "cfo-meeting"],
          text: "Preço, forma de pagamento e garantias negociados por quem conhece o mercado de M&A.",
        },
        {
          title: "Due diligence",
          widgets: ["reconciliation", "income-statement"],
          text: "Verificação financeira, contábil e tributária para que nenhuma surpresa apareça depois do fechamento.",
        },
        {
          title: "Contratos e fechamento",
          widgets: ["payment-confirmed", "monthly-report"],
          text: "Elaboração do SPA e dos demais contratos, assinatura e transição acompanhadas até a operação estar concluída.",
        },
      ],
    },
    comparison: {
      title: "Assessoria em M&A, negociar sozinho ou só um intermediário?",
      columns: ["M&A com a Vispe", "Negociar sozinho", "Só um intermediário"],
      rows: [
        {
          label: "Valor",
          values: ["Valuation técnico que sustenta o preço na mesa", "Estimativa própria", "Preço de referência do mercado"],
        },
        {
          label: "Alcance",
          values: ["Compradores e vendedores mapeados para a sua estratégia", "Os contatos que você já tem", "A carteira do intermediário"],
        },
        {
          label: "Due diligence",
          values: ["Conduzida e acompanhada pela Vispe", "Feita pela outra parte", "Normalmente fora do escopo"],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas em M&A, valuation e controladoria",
            "Você e os seus advogados",
            "O corretor",
          ],
        },
        {
          label: "Sigilo",
          values: ["Aproximações controladas, sem expor a empresa", "Difícil de manter", "Depende do intermediário"],
        },
      ],
    },
    caseSolutions: ["M&A (sell-side)", "M&A (buy-side)"],
    playlistId: "PLvYKJsau6evLX1NqNlhznxQ5bZqw79aIp",
    faq: [
      {
        question: "O que significa sell-side e buy-side?",
        answer:
          "Sell-side é a assessoria a quem vende a empresa: preparar, encontrar compradores e negociar o melhor valor. Buy-side é a assessoria a quem compra: encontrar alvos, avaliar, fazer a due diligence e negociar a aquisição. A Vispe tem casos dos dois lados.",
      },
      {
        question: "O que é due diligence?",
        answer:
          "É a investigação detalhada da empresa antes do fechamento: finanças, impostos, contratos, passivos trabalhistas e jurídicos. Ela confirma se o que foi apresentado é verdade e mostra riscos que podem mudar o preço ou as garantias do negócio.",
      },
      {
        question: "Quanto tempo leva uma operação de M&A?",
        answer:
          "Depende do tamanho e da complexidade da operação. Preparação, busca da contraparte, due diligence, negociação e contratos levam meses. Empresas com números organizados chegam mais rápido e com mais poder de negociação.",
      },
      {
        question: "Como sei quanto vale a minha empresa?",
        answer:
          "Com um valuation técnico. A Vispe usa o fluxo de caixa descontado, que calcula o valor pela geração de caixa futura da empresa, e outras metodologias quando a operação pede. É ele que sustenta o preço pedido e evita vender por menos do que a empresa vale.",
      },
      {
        question: "O que é o SPA?",
        answer:
          "SPA (do inglês share purchase agreement) é o contrato de compra e venda de participações, o principal documento de uma operação de M&A. Ele registra o preço, a forma de pagamento, as garantias, as condições para o fechamento e as responsabilidades de cada parte depois dele.",
      },
      {
        question: "Minha empresa é pequena demais para uma operação de M&A?",
        answer:
          "Não necessariamente. Pequenas e médias empresas são compradas por concorrentes, fundos de investimento e grupos que querem crescer. O que pesa é ter números organizados, receita previsível e uma operação que não dependa só do dono. Quanto antes essa preparação começa, maior tende a ser o valor na hora da venda.",
      },
    ],
  },
  {
    slug: "cfo-as-a-service",
    seoTitle: "CFO as a Service: diretor financeiro para PMEs",
    seoDescription:
      "CFO as a Service da Vispe: um diretor financeiro sênior de forma fracionada para liderar orçamento, caixa, captação e decisões de crescimento, sem o custo de um executivo CLT.",
    title: "CFO as a Service para PMEs",
    lead: "Com o CFO as a Service da Vispe, sua empresa conta com um diretor financeiro sênior de forma fracionada, sem o custo de um executivo contratado. O CFO lidera a estratégia financeira (orçamento, caixa, captação, margem e valor da empresa), com a controladoria como um dos seus braços.",
    whatIs: {
      question: "O que é CFO as a Service?",
      widgets: ["revenue-goal", "ytd-profit"],
      answer: [
        "CFO as a Service é a contratação de um diretor financeiro (CFO) sênior de forma fracionada. Em vez de arcar com o salário e os encargos de um executivo em tempo integral, a empresa conta com o time da Vispe para liderar a área financeira e participar das decisões estratégicas.",
        "O CFO vai além da controladoria. A controladoria confere os números e mostra o que aconteceu; o CFO usa esses números para decidir o que fazer: define orçamento e metas, planeja o caixa e os investimentos, negocia com bancos e investidores e prepara a empresa para crescer, captar ou ser vendida. A controladoria é um dos braços desse trabalho.",
      ],
    },
    forWho: {
      title: "Para quem é o CFO as a Service?",
      intro: "Se você se reconhece em pelo menos um destes sinais, ter um diretor financeiro ao seu lado vai mudar a qualidade das decisões da sua empresa.",
      items: [
        "A empresa cresceu e as decisões financeiras ficaram grandes demais para o dono tomar sozinho.",
        "Você tem os números, mas falta alguém para transformá-los em estratégia.",
        "Não existe orçamento anual nem metas financeiras claras para o time.",
        "A empresa vai captar recursos, negociar com bancos ou se preparar para uma venda.",
        "Contratar um diretor financeiro em tempo integral ainda não cabe no orçamento.",
      ],
    },
    howItWorks: {
      title: "Como funciona o CFO as a Service da Vispe?",
      steps: [
        {
          title: "Diagnóstico estratégico",
          text: "Avaliamos a saúde financeira, a estrutura da área e os objetivos dos sócios para definir as prioridades do CFO.",
        },
        {
          title: "Plano financeiro",
          text: "Montamos o orçamento, as metas e o planejamento de caixa e de investimentos, alinhados à estratégia da empresa.",
        },
        {
          title: "Gestão e governança",
          text: "O CFO lidera a área financeira, com a controladoria conferindo os números, e conduz reuniões periódicas de resultado com os sócios.",
        },
        {
          title: "Decisões e crescimento",
          text: "Apoio nas decisões de preço, investimento, crédito, captação e M&A, sempre medindo o impacto no caixa e no valor da empresa.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Estratégia e orçamento",
          widgets: ["revenue-goal", "break-even"],
          text: "Orçamento anual, metas financeiras e acompanhamento do realizado contra o planejado.",
        },
        {
          title: "Controladoria",
          widgets: ["income-statement", "reconciliation"],
          text: "DRE gerencial, conferência do fechamento e indicadores: a base de números para as decisões do CFO.",
        },
        {
          title: "Caixa e capital",
          widgets: ["cash-runway", "bank-balances"],
          text: "Planejamento de caixa, relacionamento com bancos e estrutura de capital para financiar o crescimento.",
        },
        {
          title: "Governança e reuniões de resultado",
          widgets: ["cfo-meeting", "monthly-report"],
          text: "Reuniões periódicas com os sócios para apresentar resultados, riscos e próximos passos.",
        },
      ],
    },
    comparison: {
      title: "CFO as a Service, CFO contratado ou só a controladoria?",
      columns: ["CFO as a Service Vispe", "CFO contratado (CLT)", "Só a controladoria"],
      rows: [
        {
          label: "Foco",
          values: [
            "Estratégia financeira: caixa, crescimento e valor da empresa",
            "Estratégia financeira",
            "Números confiáveis e análise do que aconteceu",
          ],
        },
        {
          label: "Custo",
          values: [
            "Uma fração do custo de um executivo, sem encargos trabalhistas",
            "Salário de executivo sênior mais encargos",
            "Mensalidade do serviço",
          ],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas em controladoria, M&A e captação",
            "Uma pessoa, que ainda precisa montar a própria equipe",
            "Equipe de controladoria",
          ],
        },
        {
          label: "Decisões",
          values: ["Lidera as decisões financeiras junto com os sócios", "Participa das decisões", "Entrega os números para quem decide"],
        },
        {
          label: "Painel",
          values: ["Fin 24/7 com caixa e indicadores", "Depende da estrutura da empresa", "Relatórios gerenciais"],
        },
      ],
    },
    // Tag dos estudos de caso: a seção aparece quando houver casos publicados com ela.
    caseSolutions: ["CFO as a Service"],
    faq: [
      {
        question: "Qual a diferença entre CFO e controladoria?",
        answer:
          "A controladoria audita e organiza os números e mostra o que aconteceu. O CFO é o diretor financeiro: usa esses números para definir a estratégia, o orçamento, o caixa e as decisões de crescimento. A controladoria é um dos braços do trabalho do CFO.",
      },
      {
        question: "Por que um CFO fracionado e não um CFO em tempo integral?",
        answer:
          "Porque a PME tem acesso ao mesmo nível de experiência por uma fração do custo, sem encargos trabalhistas, e ainda conta com um time de especialistas da Vispe por trás, em vez de uma pessoa só.",
      },
      {
        question: "O CFO as a Service substitui a contabilidade?",
        answer:
          "Não. A contabilidade segue cuidando das obrigações fiscais e contábeis. O CFO trabalha junto com ela e com o financeiro da empresa, olhando para a gestão e para o futuro.",
      },
      {
        question: "Quando a empresa precisa de um CFO?",
        answer:
          "Quando o faturamento cresce e as decisões financeiras ficam mais complexas: orçamento, investimentos, crédito, captação ou a preparação para uma venda. Se o dono decide tudo sozinho e sem números confiáveis, é hora.",
      },
      {
        question: "O CFO participa das decisões da empresa?",
        answer:
          "Sim. Ele participa das reuniões de resultado com os sócios, apresenta cenários e recomenda caminhos para preço, investimentos, caixa e crescimento. A decisão final é sempre dos sócios.",
      },
      {
        question: "Como o CFO aumenta o valor da empresa?",
        answer:
          "Organizando margem, caixa e governança, que são o que compradores e investidores mais olham. Uma empresa com números confiáveis, orçamento e gestão financeira estruturada vale mais e negocia melhor.",
      },
    ],
  },
  {
    slug: "valuation",
    seoTitle: "Valuation de empresas: laudo técnico",
    seoDescription:
      "Valuation de empresas com a Vispe: laudo técnico pelo fluxo de caixa descontado, o método que avalia a empresa pela geração de caixa futura, para vender, captar, receber sócios ou planejar a sucessão. Mais de 300 laudos emitidos.",
    title: "Valuation de empresas",
    lead: "A Vispe calcula o valor real da sua empresa num laudo técnico feito pelo Fluxo de Caixa Descontado, o método que avalia o negócio pelo caixa que ele vai gerar. É o número que sustenta a negociação na venda, na captação, na entrada de sócios ou na sucessão. São mais de 300 laudos de valuation já emitidos.",
    whatIs: {
      question: "O que é valuation?",
      widgets: ["revenue", "cash-flow-30d", "gross-margin", "fixed-cost", "income-statement", "market", "monthly-report"],
      answer: [
        "Valuation é a avaliação do valor econômico de uma empresa. Ele estima quanto o negócio vale hoje a partir da sua capacidade de gerar caixa no futuro e dos riscos envolvidos.",
        "A Vispe usa o Fluxo de Caixa Descontado (FCD): projeta o caixa que a empresa deve gerar nos próximos anos e traz esse valor para hoje, descontado pelo risco do negócio. É o método mais completo porque olha para a própria empresa (margens, crescimento, investimentos e riscos), em vez de depender só da comparação com outras, e deixa claras as premissas por trás do valor, o que torna o número fácil de defender numa negociação. Quando a realidade da operação pede, também usamos outras metodologias.",
        "Mais do que um número, o laudo de valuation mostra o que sustenta esse valor e o que o reduz. Isso dá argumentos para negociar e aponta onde a empresa pode melhorar para valer mais.",
      ],
    },
    forWho: {
      title: "Para quem é o valuation?",
      intro: "Se você se reconhece em pelo menos uma destas situações, saber o valor real da empresa vai mudar a forma como você negocia e decide.",
      items: [
        "Você recebeu uma proposta de compra ou pensa em vender a empresa.",
        "Vai captar recursos ou receber um novo sócio e precisa definir quanto ceder.",
        "Um sócio vai sair e é preciso chegar a um valor justo para a participação.",
        "Está planejando a sucessão familiar ou a divisão do patrimônio.",
        "Quer saber o que aumenta o valor da empresa para crescer com esse foco.",
      ],
    },
    howItWorks: {
      title: "Como funciona o valuation da Vispe?",
      steps: [
        {
          title: "Levantamento",
          text: "Reunimos os números históricos, a estrutura da empresa e as informações do mercado em que ela atua.",
        },
        {
          title: "Projeções",
          text: "Projetamos receitas, margens e investimentos com premissas discutidas com você e coerentes com o mercado.",
        },
        {
          title: "Cálculo",
          text: "Calculamos o valor pelo Fluxo de Caixa Descontado, que traz para hoje o caixa futuro da empresa ajustado pelo risco e mostra cada premissa que forma o número. Quando a operação pede, aplicamos também outras metodologias.",
        },
        {
          title: "Laudo e apresentação",
          text: "Entregamos o laudo técnico e explicamos cada número, com os pontos que sustentam e os que reduzem o valor.",
        },
      ],
    },
    includes: {
      title: "O que está incluído?",
      items: [
        {
          title: "Laudo técnico",
          widgets: ["monthly-report"],
          text: "Documento com metodologia, premissas e resultado, pronto para ser apresentado a terceiros.",
        },
        {
          title: "Múltiplos de mercado",
          widgets: ["market", "ebitda"],
          text: "Quando a realidade da operação pede, comparação com o valor de empresas e operações parecidas no mesmo setor.",
        },
        {
          title: "Fluxo de caixa descontado",
          widgets: ["cash-flow-30d", "net-margin"],
          text: "O valor presente do caixa que a empresa deve gerar, ajustado pelo risco do negócio.",
        },
        {
          title: "Relatório para negociação",
          widgets: ["ytd-profit", "cfo-meeting"],
          text: "Os argumentos que sustentam o valor na mesa e os pontos que a outra parte vai questionar.",
        },
      ],
    },
    comparison: {
      title: "Laudo de valuation, regra de bolso ou calculadora online?",
      columns: ["Laudo de valuation Vispe", "Regra de bolso (múltiplo do faturamento)", "Calculadora online"],
      rows: [
        {
          label: "Método",
          values: ["Metodologia aplicada de acordo com a realidade da operação", "Um múltiplo genérico", "Fórmula padrão"],
        },
        {
          label: "Premissas",
          values: ["Discutidas com você e coerentes com o mercado", "Nenhuma", "As de quem fez a ferramenta"],
        },
        {
          label: "Uso na negociação",
          values: ["Laudo técnico que se sustenta diante de terceiros", "Difícil de defender", "Apenas uma referência"],
        },
        {
          label: "Equipe",
          values: [
            "Time da Vispe com especialistas em valuation, M&A e captação",
            "Ninguém",
            "Nenhuma",
          ],
        },
        {
          label: "O que mostra",
          values: ["O valor, o que o sustenta e o que o reduz", "Só um número", "Só um número"],
        },
      ],
    },
    caseSolutions: ["Valuation"],
    playlistId: "PLvYKJsau6evKGLo4-5YrQ8pm_aL6Vo-qm",
    faq: [
      {
        question: "Quando fazer o valuation da empresa?",
        answer:
          "Antes de vender, captar recursos, receber ou desligar um sócio, planejar a sucessão ou negociar uma fusão. Também é útil para acompanhar a evolução do valor da empresa e orientar a estratégia de crescimento.",
      },
      {
        question: "Qual método de valuation a Vispe usa?",
        answer:
          "O Fluxo de Caixa Descontado, que traz a valor presente o caixa que a empresa deve gerar, ajustado pelo risco do negócio. Ele avalia a empresa pelos próprios resultados e mostra as premissas de cada número, o que dá um valor mais sólido para negociar. Quando a realidade da operação pede, a Vispe também aplica outras metodologias, como os múltiplos de mercado.",
      },
      {
        question: "Por que não usar só um múltiplo do faturamento?",
        answer:
          "Porque o múltiplo genérico ignora o que torna cada empresa única: margem, crescimento, investimentos e riscos. O Fluxo de Caixa Descontado parte dos números da própria empresa, por isso chega a um valor que se sustenta diante de compradores, investidores e sócios.",
      },
      {
        question: "Valuation é o mesmo que o faturamento da empresa?",
        answer:
          "Não. Duas empresas com o mesmo faturamento podem valer muito diferente, porque o valor depende da margem, da geração de caixa, do crescimento e do risco. Uma empresa lucrativa e previsível vale mais do que uma que fatura muito e lucra pouco.",
      },
      {
        question: "O laudo serve para processos judiciais e societários?",
        answer:
          "O laudo de valuation é usado em negociações, entrada e saída de sócios e planejamento sucessório. Para exigências específicas de um processo judicial, o escopo é alinhado caso a caso no início do trabalho.",
      },
      {
        question: "Como aumentar o valor da minha empresa?",
        answer:
          "Aumentando a margem e a geração de caixa, tornando a receita mais previsível, reduzindo a dependência do dono e organizando os números. O laudo mostra quais desses pontos mais pesam no valor da sua empresa.",
      },
    ],
  },
];

// Versão em inglês: mesma estrutura e mesmos widgets, slugs e tags de estudo de caso
// (as tags ficam em português, como no banco). Sem playlistId: os vídeos são em
// português e a faixa não aparece em /en.
// TODO(content): revisão por um falante nativo de inglês antes de publicar.
const enUS: readonly ServicePage[] = [
  {
    slug: "controladoria-financeira",
    seoTitle: "Financial controllership for SMBs",
    seoDescription:
      "Vispe's financial controllership: an audit of your finance routines, management P&L, cash flow and KPIs in a monthly routine, so you decide with reliable numbers.",
    title: "Financial controllership for SMBs",
    lead: "Vispe's financial controllership audits your company's finance routines, organizes the management P&L, cash flow and KPIs into a monthly routine and guides your team on what needs to change. That way you know, with reliable numbers, where the company makes money and where it loses margin.",
    whatIs: {
      question: "What is financial controllership?",
      widgets: ["balance", "cash-runway", "ebitda", "next-due", "gross-margin"],
      answer: [
        "Financial controllership is the function that checks a company's numbers and turns them into information for decision-making. It audits the finance team's entries and routines, consolidates revenue, costs and expenses into the management P&L, forecasts cash flow and tracks indicators such as margin, default rate and break-even point.",
        "In practice, it is the difference between looking at the bank balance and understanding why it looks that way: which products and customers are profitable, which costs grow faster than revenue and how much cash the company will have in the coming months.",
      ],
    },
    forWho: {
      title: "Who is financial controllership for?",
      intro: "If you recognize at least one of these signs, controllership will make a difference to your company's results.",
      items: [
        "The company sells well, but cash does not grow at the same pace.",
        "Pricing, hiring and investments are decided on gut feeling.",
        "You are not sure which products, services or customers are profitable.",
        "Month-end closing depends on scattered spreadsheets and takes too long, if it happens at all.",
        "The company wants to raise capital, sell or bring in a partner and needs numbers that hold up.",
      ],
    },
    howItWorks: {
      title: "How does Vispe's controllership work?",
      steps: [
        {
          title: "Diagnosis",
          text: "An X-ray of the finances: processes, cash, margins and hidden costs, to map where the company loses money and where the biggest opportunities are.",
        },
        {
          title: "Audit and guidance",
          text: "We audit the chart of accounts and the payables, receivables and reconciliation routines run by your team, point out what is wrong and guide the fix. Execution stays with your team; controllership makes sure the numbers add up.",
        },
        {
          title: "Monthly routine",
          text: "Every month, we review the closing, analyze margins and KPIs and hold a meeting to turn the numbers into decisions.",
        },
        {
          title: "Ongoing support",
          text: "Cash, forecasts and KPIs kept up to date in Fin 24/7, Vispe's dashboard, so you can decide at any time.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Cash flow",
          widgets: ["cash-flow-30d"],
          text: "A forecast of inflows and outflows to anticipate tight spots and make investment decisions with confidence.",
        },
        {
          title: "Management P&L",
          widgets: ["expenses-by-category", "ytd-profit"],
          text: "Revenue, costs and expenses organized to show the real margin of each business line.",
        },
        {
          title: "Financial KPIs",
          widgets: ["net-margin", "gross-margin", "break-even"],
          text: "Margin, default rate, average ticket and break-even point tracked every month.",
        },
        {
          title: "Month-end closing routine",
          widgets: ["monthly-report", "reconciliation"],
          text: "Review of the monthly closing and bank reconciliation, so you can trust the numbers you decide with.",
        },
      ],
    },
    comparison: {
      title: "Controllership, outsourced bookkeeping or just the accountant?",
      columns: ["Vispe controllership", "Outsourced bookkeeping (BPO)", "Accountant only"],
      rows: [
        {
          label: "Focus",
          values: ["Audit, guide and analyze: margin, cash and company value", "Running the finance routines", "Tax and accounting obligations"],
        },
        {
          label: "Role",
          values: [
            "Checks what the finance team does and guides what needs to change",
            "Records, pays, collects and reconciles",
            "Calculates and records what already happened",
          ],
        },
        {
          label: "Team",
          values: [
            "Vispe team with specialists in controllership, M&A and fundraising",
            "Operations team",
            "Accounting team",
          ],
        },
        {
          label: "Outlook",
          values: ["Forward-looking: cash forecasts and scenarios", "Day-to-day accounts", "Mostly backward-looking"],
        },
        {
          label: "Dashboard",
          values: ["Fin 24/7 with cash and KPIs", "Operational reports", "Periodic accounting reports"],
        },
      ],
    },
    caseSolutions: ["Controladoria financeira"],
    faq: [
      {
        question: "What is the difference between controllership and accounting?",
        answer:
          "Accounting takes care of tax obligations and records what has already happened. Controllership is managerial: it organizes the same numbers for management, shows the real margin of each part of the business and forecasts cash to guide the next decisions. One does not replace the other.",
      },
      {
        question: "Does controllership record the company's entries and payments?",
        answer:
          "No. Running the routines (recording, paying, collecting and reconciling) is the job of the company's finance team or an outsourced bookkeeping service. Controllership sits one level above: it audits those processes, checks that the numbers are right, guides what needs fixing and turns the data into analysis for decisions.",
      },
      {
        question: "Does my company need financial controllership?",
        answer:
          "If the company sells well but cash does not grow, if decisions are made on gut feeling or if you spend too much time putting out fires, yes. Controllership brings cash predictability, clarity about what really generates profit and protection against waste.",
      },
      {
        question: "What is a management P&L?",
        answer:
          "It is the income statement built for management rather than for the tax authorities. It organizes revenue, costs and expenses to show, month by month, the real margin of each product, service or unit of the company.",
      },
      {
        question: "Is controllership useful for small companies?",
        answer:
          "Yes. Vispe mainly serves small and medium-sized companies that want to leave financial improvisation behind. An SMB does not need to build an in-house controllership department: Vispe's team audits, guides and analyzes the numbers together with whoever already runs the finances.",
      },
      {
        question: "How does controllership increase the company's value?",
        answer:
          "By revealing margins and costs that, once fixed, increase profit, which is the basis of valuation. And because organized, verifiable numbers give banks, investors and buyers confidence: the company's value stops being a promise and becomes backed by data.",
      },
    ],
  },
  {
    slug: "aceleracao-comercial",
    seoTitle: "Sales acceleration for SMBs",
    seoDescription:
      "Vispe's sales acceleration: funnel, sales playbook, targets and KPIs so your SMB sells more and with better margins, linking every sale to the financial result.",
    title: "Sales acceleration for SMBs",
    lead: "Vispe's sales acceleration structures your funnel, sales playbook and team targets, with every stage measured by data. The goal is not just to sell more: it is to sell to the customers and at the prices that leave profit in the bank.",
    whatIs: {
      question: "What is sales acceleration?",
      widgets: ["receivables", "gross-margin", "cash-flow-30d", "default-rate", "net-margin", "in-today", "monthly-report", "cfo-meeting"],
      answer: [
        "Sales acceleration is the structuring of the sales function so that growth no longer depends on the owner or a star salesperson. It defines the ideal customer, designs the funnel stages, creates the playbook with the step-by-step of each sale and tracks targets and KPIs every week.",
        "At Vispe, sales goes hand in hand with finance: we look at average ticket, margin per customer and collection terms, so that every new contract improves the company's results, not just its revenue.",
      ],
    },
    forWho: {
      title: "Who is sales acceleration for?",
      intro: "If you recognize at least one of these signs, structuring your sales function will change your company's growth pace.",
      items: [
        "Sales depend on you or on one or two people on the team.",
        "Revenue goes up and down and nobody can explain why.",
        "There is no clear process from first contact to closing.",
        "The company sells a lot to customers who bring little margin or pay late.",
        "You want to grow, but you do not know how much to invest in sales or what return to expect.",
      ],
    },
    howItWorks: {
      title: "How does Vispe's sales acceleration work?",
      steps: [
        {
          title: "Sales diagnosis",
          text: "We analyze the current funnel, the customer base, pricing and the margin of each sale, to find where the company loses deals and money.",
        },
        {
          title: "Strategy and funnel",
          text: "We define the ideal customer, the funnel stages and the targets for each one, tied to the financial result the company wants to achieve.",
        },
        {
          title: "Playbook and team",
          text: "We document the sales process in the playbook and organize the sales team's roles, routines and rituals.",
        },
        {
          title: "Management by KPIs",
          text: "We track conversion, average ticket and revenue against target, adjusting course every cycle.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Sales funnel",
          widgets: ["revenue"],
          text: "Clear stages from first contact to closing, with the conversion rate measured at each one.",
        },
        {
          title: "Sales playbook",
          widgets: ["tasks", "payment-confirmed"],
          text: "The step-by-step of every sale documented, so the team sells the same way and newcomers learn faster.",
        },
        {
          title: "Data intelligence",
          widgets: ["avg-ticket", "gross-margin", "break-even"],
          text: "Average ticket, margin per customer and break-even point guiding where it is worth investing.",
        },
        {
          title: "Team management",
          widgets: ["revenue-goal", "calendar"],
          text: "Targets, routines and follow-up for the sales team to keep sales on pace.",
        },
      ],
    },
    comparison: {
      title: "Sales acceleration, a sales manager or a lead agency?",
      columns: ["Vispe sales acceleration", "Hiring a sales manager", "Marketing agency only"],
      rows: [
        {
          label: "Focus",
          values: ["A sales process tied to margin and cash", "Managing the sales team", "Generating leads and visibility"],
        },
        {
          label: "Process",
          values: ["Funnel, playbook and targets structured and documented", "Depends on the professional's experience", "Ends when the lead is delivered"],
        },
        {
          label: "Financial view",
          values: ["Ticket, margin and collection of every sale", "Usually focused on volume", "Cost per lead"],
        },
        {
          label: "Team",
          values: ["Vispe team with sales and finance specialists", "One person, who still has to build the process", "Marketing team"],
        },
        {
          label: "KPIs",
          values: ["Dashboard with revenue, target and conversion", "Depends on the company's structure", "Campaign metrics"],
        },
      ],
    },
    caseSolutions: ["Aceleração comercial"],
    faq: [
      {
        question: "What is the difference between sales acceleration and marketing?",
        answer:
          "Marketing attracts prospects. Sales acceleration organizes what happens next: how the team approaches, qualifies, negotiates and closes, and how each stage is measured. One feeds the other, but without a sales process the leads generated by marketing get lost.",
      },
      {
        question: "What is a sales playbook?",
        answer:
          "It is the sales team's manual: who the ideal customer is, how to approach them, which questions to ask, how to present the proposal and how to handle objections. With it, the team sells consistently and new salespeople learn faster.",
      },
      {
        question: "Does selling more always increase profit?",
        answer:
          "No. Selling to low-margin customers, with too many discounts or long payment terms, can increase revenue and squeeze cash. That is why Vispe tracks margin, average ticket and collections alongside sales volume.",
      },
      {
        question: "My company is small. Does it make sense to structure the sales function?",
        answer:
          "Yes. The sooner the process exists, the less growth depends on the owner. For an SMB, structuring the funnel and the playbook is what makes it possible to hire salespeople and grow without losing control.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "It depends on your business's sales cycle. The first gains usually come from organizing the funnel and prioritizing the right customers; the most consistent results appear when the team starts following the playbook and the targets every cycle.",
      },
      {
        question: "Does sales acceleration increase the company's value?",
        answer:
          "Yes. Predictable revenue that does not depend on the owner is one of the things investors and buyers value most. A documented, measured sales process makes growth credible and supports a higher valuation.",
      },
    ],
  },
  {
    slug: "captacao-de-recursos",
    seoTitle: "Fundraising for companies",
    seoDescription:
      "Fundraising with Vispe: we prepare the numbers, investment thesis and pitch deck and connect your company to investors, banks and investment funds, leading the negotiation until the capital arrives.",
    title: "Fundraising for companies",
    lead: "Vispe prepares your company's numbers, investment thesis and pitch deck, connects you to investors, banks and investment funds and leads the negotiation. The goal is for the capital to arrive at the right amount, on time and on the right terms for where you are.",
    whatIs: {
      question: "What is fundraising?",
      widgets: ["ebitda", "ytd-profit", "revenue", "net-margin", "monthly-report", "income-statement"],
      answer: [
        "Fundraising is the search for capital to finance the company's growth, either through debt (banks and credit lines) or through new partners and investors (equity). It involves deciding how much to raise, what for, from whom and on what terms.",
        "Before any meeting, investors want reliable numbers and a clear thesis: why the company will grow and how the money will be used. Preparing this well is what separates a round closed on good terms from months of conversations that go nowhere.",
      ],
    },
    forWho: {
      title: "Who is fundraising for?",
      intro: "If you recognize at least one of these signs, a well-structured raise can speed up your company's next leap.",
      items: [
        "The company has demand to grow, but lacks the cash to invest.",
        "You want to open a new branch, launch a product or buy a competitor.",
        "Conversations with banks and investors stall or end on poor terms.",
        "You do not know what your company is worth or how much equity to give up.",
        "The company's numbers are not ready to go through an investor's analysis.",
      ],
    },
    howItWorks: {
      title: "How does fundraising with Vispe work?",
      steps: [
        {
          title: "Diagnosis and strategy",
          text: "We understand where the company is and define how much to raise, what for and which type of capital makes the most sense: debt, equity or a combination.",
        },
        {
          title: "Preparation",
          text: "We organize the numbers, project the results and build the investment thesis, the valuation and the pitch deck.",
        },
        {
          title: "Connecting with investors",
          text: "We present the company to investors, banks and investment funds with the right profile for the deal.",
        },
        {
          title: "Negotiation and closing",
          text: "We lead the negotiation of the terms and follow the deal until the capital is in the bank.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Round structuring",
          widgets: ["cash-runway"],
          text: "Amount, use of funds and type of capital defined from the company's projections.",
        },
        {
          title: "Investor network",
          widgets: ["market", "cfo-meeting"],
          text: "Access to investors, banks and investment funds aligned with your company's size and sector.",
        },
        {
          title: "Pitch deck",
          widgets: ["ebitda", "gross-margin", "net-margin"],
          text: "The company presentation, with a thesis, numbers and projections that hold up under scrutiny.",
        },
        {
          title: "Term negotiation",
          widgets: ["balance", "in-today"],
          text: "Terms, equity and guarantees negotiated to protect you and the company's future.",
        },
      ],
    },
    comparison: {
      title: "Raise with an advisor, on your own or just with the bank?",
      columns: ["Fundraising with Vispe", "Finding investors on your own", "Bank manager only"],
      rows: [
        {
          label: "Options",
          values: ["Debt, equity or a combination, compared side by side", "The contacts you already have", "One bank's products"],
        },
        {
          label: "Preparation",
          values: ["Numbers, valuation, thesis and pitch deck ready for analysis", "Done by you, in your spare time", "Documents requested by the bank"],
        },
        {
          label: "Negotiation",
          values: ["Led by specialists, on your side", "You against experienced investors", "The bank's standard terms"],
        },
        {
          label: "Team",
          values: ["Vispe team with specialists in fundraising, valuation and M&A", "You and your team", "Account manager"],
        },
        {
          label: "Time",
          values: ["You keep running the company", "Takes focus away from operations", "Depends on the bank's process"],
        },
      ],
    },
    caseSolutions: ["Captação de recursos"],
    faq: [
      {
        question: "What is the difference between raising debt and equity?",
        answer:
          "With debt, the company takes a loan and pays it back with interest, without giving up ownership. With equity, an investor or an investment fund puts in money in exchange for a share of the company and becomes a partner. The choice depends on the moment, the cost of capital and how much control you want to keep.",
      },
      {
        question: "How much of the company will I have to give up?",
        answer:
          "It depends on the company's value and how much will be raised. That is why the valuation comes before the negotiation: it sets the price of each share and avoids giving up more than necessary.",
      },
      {
        question: "Does my company need to be profitable to raise capital?",
        answer:
          "Not necessarily, but it needs organized numbers and a convincing thesis. Investors and investment funds assess growth potential; banks mainly look at repayment capacity and collateral.",
      },
      {
        question: "What is a pitch deck?",
        answer:
          "It is the company's presentation for investors and investment funds: the problem it solves, the market, the business model, the numbers, the projections and the use of funds. It is every investor's first filter.",
      },
      {
        question: "How long does a fundraising round take?",
        answer:
          "It varies with the type of capital and the size of the deal. Credit lines tend to be faster; rounds with investors and investment funds go through analysis and due diligence and take longer. Arriving with the numbers ready is what shortens the process the most.",
      },
      {
        question: "Does Vispe also help after the money comes in?",
        answer:
          "Yes. With financial controllership, Vispe tracks the use of funds and the results promised to investors, which keeps their trust and prepares the next round.",
      },
    ],
  },
  {
    slug: "ma",
    seoTitle: "Mergers and acquisitions (M&A) advisory",
    seoDescription:
      "Vispe's M&A advisory: buying, selling and merging companies, from mapping opportunities to due diligence, negotiation, contracts and closing, with over $140 million in transactions.",
    title: "Mergers and acquisitions (M&A) advisory",
    lead: "Vispe leads the purchase, sale and merger of companies from start to finish: mapping opportunities, valuation, due diligence, negotiation, contracts and closing. The deals advised by Vispe already add up to over $140 million.",
    whatIs: {
      question: "What is M&A?",
      widgets: ["ebitda", "ytd-profit", "net-margin", "avg-ticket", "income-statement", "market", "balance"],
      answer: [
        "M&A (mergers and acquisitions) covers deals in which companies are bought, sold or combined: selling the company or part of it, buying a competitor or a supplier, or merging two businesses. These are decisions that change the wealth of everyone involved.",
        "An M&A deal involves finding the right counterparty, reaching a fair value, checking everything behind the numbers in due diligence and negotiating contracts that protect both buyer and seller. Every poorly executed stage can cost part of the deal's value.",
      ],
    },
    forWho: {
      title: "Who is M&A advisory for?",
      intro: "If you recognize at least one of these signs, having an advisor on your side can make a difference to the value and security of the deal.",
      items: [
        "You are thinking about selling the company, fully or partially, in the coming years.",
        "You received an offer and do not know whether the price is fair.",
        "You want to grow by buying a competitor, a supplier or a customer base.",
        "You are planning succession and the exit of partners.",
        "You want to join forces with another company and need to structure the deal.",
      ],
    },
    howItWorks: {
      title: "How does M&A with Vispe work?",
      steps: [
        {
          title: "Preparation and valuation",
          text: "We organize the company's numbers, calculate its value and prepare the material that will be presented to the other party.",
        },
        {
          title: "Mapping opportunities",
          text: "We look for buyers, sellers or partners with the right profile and make the first approaches confidentially.",
        },
        {
          title: "Due diligence and negotiation",
          text: "We lead the due diligence and the negotiation of price, payment structure and guarantees.",
        },
        {
          title: "Contracts",
          text: "We draft the SPA, the share purchase agreement, and the other deal documents, with price, payment structure, guarantees and closing conditions exactly as negotiated.",
        },
        {
          title: "Closing",
          text: "We follow the signing, the fulfillment of the conditions and the transition until the deal is done.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Buyer mapping",
          widgets: ["market"],
          text: "Finding and qualifying buyers, sellers or partners aligned with the deal's strategy.",
        },
        {
          title: "Negotiation",
          widgets: ["ebitda", "cfo-meeting"],
          text: "Price, payment structure and guarantees negotiated by people who know the M&A market.",
        },
        {
          title: "Due diligence",
          widgets: ["reconciliation", "income-statement"],
          text: "Financial, accounting and tax review so that no surprises appear after closing.",
        },
        {
          title: "Contracts and closing",
          widgets: ["payment-confirmed", "monthly-report"],
          text: "Drafting of the SPA and the other contracts, with the signing and the transition followed until the deal is complete.",
        },
      ],
    },
    comparison: {
      title: "M&A advisory, negotiating alone or just a broker?",
      columns: ["M&A with Vispe", "Negotiating alone", "Broker only"],
      rows: [
        {
          label: "Value",
          values: ["A technical valuation that backs the price at the table", "Your own estimate", "Market reference price"],
        },
        {
          label: "Reach",
          values: ["Buyers and sellers mapped to your strategy", "The contacts you already have", "The broker's portfolio"],
        },
        {
          label: "Due diligence",
          values: ["Led and followed by Vispe", "Done by the other party", "Usually out of scope"],
        },
        {
          label: "Team",
          values: ["Vispe team with specialists in M&A, valuation and controllership", "You and your lawyers", "The broker"],
        },
        {
          label: "Confidentiality",
          values: ["Controlled approaches, without exposing the company", "Hard to maintain", "Depends on the broker"],
        },
      ],
    },
    caseSolutions: ["M&A (sell-side)", "M&A (buy-side)"],
    faq: [
      {
        question: "What do sell-side and buy-side mean?",
        answer:
          "Sell-side is advising whoever sells the company: preparing it, finding buyers and negotiating the best value. Buy-side is advising whoever buys: finding targets, assessing them, running due diligence and negotiating the acquisition. Vispe has cases on both sides.",
      },
      {
        question: "What is due diligence?",
        answer:
          "It is the detailed investigation of the company before closing: finances, taxes, contracts, labor and legal liabilities. It confirms that what was presented is true and reveals risks that can change the price or the guarantees of the deal.",
      },
      {
        question: "How long does an M&A deal take?",
        answer:
          "It depends on the size and complexity of the deal. Preparation, finding the counterparty, due diligence, negotiation and contracts take months. Companies with organized numbers get there faster and with more negotiating power.",
      },
      {
        question: "How do I know what my company is worth?",
        answer:
          "With a technical valuation. Vispe uses discounted cash flow, which values the company on its future cash generation, and other methodologies when the deal calls for them. It is what backs the asking price and keeps you from selling for less than the company is worth.",
      },
      {
        question: "What is an SPA?",
        answer:
          "An SPA (share purchase agreement) is the contract for buying and selling shares, the main document of an M&A deal. It sets out the price, payment structure, guarantees, closing conditions and each party's obligations after closing.",
      },
      {
        question: "Is my company too small for an M&A deal?",
        answer:
          "Not necessarily. Small and medium-sized companies are bought by competitors, investment funds and groups that want to grow. What matters is having organized numbers, predictable revenue and an operation that does not depend only on the owner. The sooner this preparation starts, the higher the value tends to be at the time of sale.",
      },
    ],
  },
  {
    slug: "cfo-as-a-service",
    seoTitle: "CFO as a Service: a finance director for SMBs",
    seoDescription:
      "Vispe's CFO as a Service: a senior fractional chief financial officer to lead budgeting, cash, fundraising and growth decisions, without the cost of a full-time executive.",
    title: "CFO as a Service for SMBs",
    lead: "With Vispe's CFO as a Service, your company gets a senior chief financial officer on a fractional basis, without the cost of hiring an executive. The CFO leads the financial strategy (budget, cash, fundraising, margin and company value), with controllership as one of its arms.",
    whatIs: {
      question: "What is CFO as a Service?",
      widgets: ["revenue-goal", "ytd-profit"],
      answer: [
        "CFO as a Service means hiring a senior chief financial officer (CFO) on a fractional basis. Instead of bearing the salary and payroll charges of a full-time executive, the company relies on Vispe's team to lead the finance function and take part in strategic decisions.",
        "A CFO goes beyond controllership. Controllership checks the numbers and shows what happened; the CFO uses those numbers to decide what to do: setting the budget and targets, planning cash and investments, negotiating with banks and investors and preparing the company to grow, raise capital or be sold. Controllership is one of the arms of that work.",
      ],
    },
    forWho: {
      title: "Who is CFO as a Service for?",
      intro: "If you recognize at least one of these signs, having a finance director on your side will change the quality of your company's decisions.",
      items: [
        "The company has grown and financial decisions have become too big for the owner to make alone.",
        "You have the numbers, but nobody to turn them into strategy.",
        "There is no annual budget and no clear financial targets for the team.",
        "The company is about to raise capital, negotiate with banks or prepare for a sale.",
        "Hiring a full-time chief financial officer does not fit the budget yet.",
      ],
    },
    howItWorks: {
      title: "How does Vispe's CFO as a Service work?",
      steps: [
        {
          title: "Strategic diagnosis",
          text: "We assess the company's financial health, the structure of the finance function and the partners' goals to set the CFO's priorities.",
        },
        {
          title: "Financial plan",
          text: "We build the budget, the targets and the cash and investment plan, aligned with the company's strategy.",
        },
        {
          title: "Management and governance",
          text: "The CFO leads the finance function, with controllership checking the numbers, and runs regular results meetings with the partners.",
        },
        {
          title: "Decisions and growth",
          text: "Support on pricing, investment, credit, fundraising and M&A decisions, always measuring the impact on cash and on the company's value.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Strategy and budget",
          widgets: ["revenue-goal", "break-even"],
          text: "Annual budget, financial targets and tracking of actual results against the plan.",
        },
        {
          title: "Controllership",
          widgets: ["income-statement", "reconciliation"],
          text: "Management P&L, review of the monthly closing and KPIs: the numbers behind the CFO's decisions.",
        },
        {
          title: "Cash and capital",
          widgets: ["cash-runway", "bank-balances"],
          text: "Cash planning, banking relationships and a capital structure to fund growth.",
        },
        {
          title: "Governance and results meetings",
          widgets: ["cfo-meeting", "monthly-report"],
          text: "Regular meetings with the partners to present results, risks and next steps.",
        },
      ],
    },
    comparison: {
      title: "CFO as a Service, a full-time CFO or controllership only?",
      columns: ["Vispe CFO as a Service", "Full-time CFO", "Controllership only"],
      rows: [
        {
          label: "Focus",
          values: [
            "Financial strategy: cash, growth and company value",
            "Financial strategy",
            "Reliable numbers and analysis of what happened",
          ],
        },
        {
          label: "Cost",
          values: [
            "A fraction of an executive's cost, with no payroll charges",
            "Senior executive salary plus payroll charges",
            "The service's monthly fee",
          ],
        },
        {
          label: "Team",
          values: [
            "Vispe team with specialists in controllership, M&A and fundraising",
            "One person, who still has to build their own team",
            "Controllership team",
          ],
        },
        {
          label: "Decisions",
          values: ["Leads financial decisions together with the partners", "Takes part in decisions", "Delivers the numbers to whoever decides"],
        },
        {
          label: "Dashboard",
          values: ["Fin 24/7 with cash and KPIs", "Depends on the company's structure", "Management reports"],
        },
      ],
    },
    caseSolutions: ["CFO as a Service"],
    faq: [
      {
        question: "What is the difference between a CFO and controllership?",
        answer:
          "Controllership audits and organizes the numbers and shows what happened. The CFO is the chief financial officer: they use those numbers to set the strategy, the budget, cash and growth decisions. Controllership is one of the arms of the CFO's work.",
      },
      {
        question: "Why a fractional CFO instead of a full-time one?",
        answer:
          "Because an SMB gets the same level of experience for a fraction of the cost, with no payroll charges, and has a team of Vispe specialists behind it instead of a single person.",
      },
      {
        question: "Does CFO as a Service replace the accountant?",
        answer:
          "No. The accountant keeps handling tax and accounting obligations. The CFO works alongside them and the company's finance team, focused on management and the future.",
      },
      {
        question: "When does a company need a CFO?",
        answer:
          "When revenue grows and financial decisions become more complex: budgeting, investments, credit, fundraising or preparing for a sale. If the owner decides everything alone and without reliable numbers, it is time.",
      },
      {
        question: "Does the CFO take part in the company's decisions?",
        answer:
          "Yes. They join the results meetings with the partners, present scenarios and recommend paths for pricing, investments, cash and growth. The final decision always belongs to the partners.",
      },
      {
        question: "How does a CFO increase the company's value?",
        answer:
          "By organizing margin, cash and governance, which are what buyers and investors look at most. A company with reliable numbers, a budget and structured financial management is worth more and negotiates better.",
      },
    ],
  },
  {
    slug: "valuation",
    seoTitle: "Business valuation: technical report",
    seoDescription:
      "Business valuation with Vispe: a technical report based on discounted cash flow, the method that values a company on its future cash generation, to sell, raise capital, bring in partners or plan succession. Over 300 reports issued.",
    title: "Business valuation",
    lead: "Vispe calculates your company's real value in a technical report based on Discounted Cash Flow, the method that values the business on the cash it will generate. It is the number that backs the negotiation in a sale, a fundraising round, the entry of partners or succession. Over 300 valuation reports have been issued.",
    whatIs: {
      question: "What is valuation?",
      widgets: ["revenue", "cash-flow-30d", "gross-margin", "fixed-cost", "income-statement", "market", "monthly-report"],
      answer: [
        "Valuation is the assessment of a company's economic value. It estimates what the business is worth today based on its ability to generate cash in the future and the risks involved.",
        "Vispe uses Discounted Cash Flow (DCF): it projects the cash the company is expected to generate over the coming years and brings that value to today, discounted for the business's risk. It is the most complete method because it looks at the company itself (margins, growth, investments and risks) instead of relying only on comparisons with others, and it makes the assumptions behind the value explicit, which makes the number easy to defend in a negotiation. When the reality of the business calls for it, we also use other methodologies.",
        "More than a number, the valuation report shows what supports that value and what reduces it. This gives you arguments to negotiate and points out where the company can improve to be worth more.",
      ],
    },
    forWho: {
      title: "Who is valuation for?",
      intro: "If you are in at least one of these situations, knowing your company's real value will change the way you negotiate and decide.",
      items: [
        "You received an offer or are thinking about selling the company.",
        "You are going to raise capital or bring in a new partner and need to decide how much equity to give up.",
        "A partner is leaving and you need to reach a fair value for their stake.",
        "You are planning family succession or the division of assets.",
        "You want to know what increases the company's value so you can grow with that focus.",
      ],
    },
    howItWorks: {
      title: "How does Vispe's valuation work?",
      steps: [
        {
          title: "Data gathering",
          text: "We gather the historical numbers, the company's structure and information about the market it operates in.",
        },
        {
          title: "Projections",
          text: "We project revenue, margins and investments with assumptions discussed with you and consistent with the market.",
        },
        {
          title: "Calculation",
          text: "We calculate the value using Discounted Cash Flow, which brings the company's future cash to present value adjusted for risk and shows every assumption behind the number. When the business calls for it, we also apply other methodologies.",
        },
        {
          title: "Report and presentation",
          text: "We deliver the technical report and explain every number, with the points that support and those that reduce the value.",
        },
      ],
    },
    includes: {
      title: "What is included?",
      items: [
        {
          title: "Technical report",
          widgets: ["monthly-report"],
          text: "A document with the methodology, assumptions and result, ready to be presented to third parties.",
        },
        {
          title: "Market multiples",
          widgets: ["market", "ebitda"],
          text: "When the reality of the business calls for it, a comparison with the value of similar companies and deals in the same sector.",
        },
        {
          title: "Discounted cash flow",
          widgets: ["cash-flow-30d", "net-margin"],
          text: "The present value of the cash the company is expected to generate, adjusted for the business's risk.",
        },
        {
          title: "Negotiation report",
          widgets: ["ytd-profit", "cfo-meeting"],
          text: "The arguments that back the value at the table and the points the other party will question.",
        },
      ],
    },
    comparison: {
      title: "Valuation report, rule of thumb or online calculator?",
      columns: ["Vispe valuation report", "Rule of thumb (revenue multiple)", "Online calculator"],
      rows: [
        {
          label: "Method",
          values: ["Methodology applied according to the reality of the business", "One generic multiple", "A standard formula"],
        },
        {
          label: "Assumptions",
          values: ["Discussed with you and consistent with the market", "None", "Those of whoever built the tool"],
        },
        {
          label: "Use in negotiation",
          values: ["A technical report that holds up before third parties", "Hard to defend", "Just a reference"],
        },
        {
          label: "Team",
          values: ["Vispe team with specialists in valuation, M&A and fundraising", "Nobody", "None"],
        },
        {
          label: "What it shows",
          values: ["The value, what supports it and what reduces it", "Just a number", "Just a number"],
        },
      ],
    },
    caseSolutions: ["Valuation"],
    faq: [
      {
        question: "When should a company be valued?",
        answer:
          "Before selling, raising capital, bringing in or buying out a partner, planning succession or negotiating a merger. It is also useful for tracking how the company's value evolves and guiding the growth strategy.",
      },
      {
        question: "Which valuation method does Vispe use?",
        answer:
          "Discounted Cash Flow, which brings the cash the company is expected to generate to present value, adjusted for the business's risk. It values the company on its own results and shows the assumptions behind every number, which gives a more solid value to negotiate with. When the reality of the business calls for it, Vispe also applies other methodologies, such as market multiples.",
      },
      {
        question: "Why not just use a revenue multiple?",
        answer:
          "Because a generic multiple ignores what makes each company unique: margin, growth, investments and risks. Discounted Cash Flow starts from the company's own numbers, so it reaches a value that holds up before buyers, investors and partners.",
      },
      {
        question: "Is valuation the same as the company's revenue?",
        answer:
          "No. Two companies with the same revenue can be worth very different amounts, because value depends on margin, cash generation, growth and risk. A profitable, predictable company is worth more than one that bills a lot and earns little.",
      },
      {
        question: "Can the report be used in legal and corporate proceedings?",
        answer:
          "The valuation report is used in negotiations, partner entries and exits and succession planning. For the specific requirements of a legal proceeding, the scope is agreed case by case at the start of the work.",
      },
      {
        question: "How can I increase my company's value?",
        answer:
          "By increasing margin and cash generation, making revenue more predictable, reducing dependence on the owner and organizing the numbers. The report shows which of these points weigh most on your company's value.",
      },
    ],
  },
];

const pages: Record<Locale, readonly ServicePage[]> = { "pt-BR": ptBR, "en-US": enUS };

/** Página no idioma pedido; sem tradução, o português (contentLocale diz o idioma real do texto). */
export type LocalizedServicePage = ServicePage & { contentLocale: Locale };

/** Todas as páginas (a lista em português manda: inglês é tradução). */
export function getServicePages(): readonly ServicePage[] {
  return pages["pt-BR"];
}

export function getServicePage(slug: string, locale: Locale): LocalizedServicePage | undefined {
  const translated = pages[locale].find((page) => page.slug === slug);
  if (translated) return { ...translated, contentLocale: locale };
  const pt = pages["pt-BR"].find((page) => page.slug === slug);
  return pt && { ...pt, contentLocale: "pt-BR" };
}

/** A página tem texto próprio em inglês? (senão, a /en usa o português) */
export function hasEnglishServicePage(slug: string): boolean {
  return pages["en-US"].some((page) => page.slug === slug);
}

export function getServicePageLabels(locale: Locale): ServicePageLabels {
  return labels[locale];
}
