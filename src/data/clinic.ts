// Todos os textos, links e imagens do site ficam aqui.
// Fonte: perfil dela no Doctoralia, currículo (03/11/2026) e textos enviados por ela (01 e 02/12/2026).
// Valores de sessão NÃO aparecem no site, a pedido dela.

export const clinic = {
  name: "Danielle Tavares Siqueira",
  shortName: "Danielle Tavares",
  title: "Psicóloga, psicanalista e psicoterapeuta corporal",
  crp: "CRP 05/26048",
  whatsapp: "5521997318579",
  whatsappLabel: "(21) 99731-8579",
  whatsappMessage: "Olá, Danielle! Vi seu site e gostaria de agendar uma consulta.",
  // Link discreto (no rodapé), sem destacar a nota, por causa das orientações do CFP sobre publicidade
  doctoralia: "https://www.doctoralia.com.br/perfil/danielle-tavares-siqueira",
  email: "danielletavaressiqueira@gmail.com",
  // Rótulo único do botão de ação, repetido no menu, no topo, em "Consultórios" e no fim da página.
  cta: "Agende sua consulta",
  images: {
    portrait: "/img/danielle-nova.webp",
    leblon: "/img/consultorio-leblon.webp",
    // Fotografia delicada (expansão, movimento, vitalidade) para "Quando procurar psicoterapia?".
    // Coloque o arquivo em public/img e escreva o caminho aqui (ex.: "/img/vitalidade.jpg").
    // Enquanto estiver vazio aparece um espaço reservado discreto.
    vitality: "",
  },
};

export const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#abordagem", label: "Abordagem" },
  { href: "#atendimento", label: "Consultórios" },
  { href: "#formacao", label: "Formação" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const hero = {
  label: "Danielle Tavares Siqueira",
  titleStart: "Um espaço de escuta, transformação e integração ",
  titleEm: "entre corpo e mente.",
  text: "Psicóloga, psicanalista e psicoterapeuta corporal, com quase 30 anos de experiência clínica.",
  text2:
    "Uma abordagem integrativa que favorece o autoconhecimento, a transformação emocional e a construção de uma vida mais leve, plena e vibrante.",
  places: "Atendimento presencial no Leblon e em Copacabana · Atendimento online",
};

// Faixa logo abaixo do topo (sem a nota do Doctoralia, a pedido dela)
export const trust = [
  { title: "Desde 1997", text: "Em constante formação e aprimoramento profissional." },
  { title: "Abordagem integrativa", text: "Integração entre psicanálise, psicoterapia corporal e regulação do sistema nervoso." },
  { title: "Atendimento singular", text: "Um cuidado que respeita a história, o ritmo e a singularidade de cada pessoa." },
];

export const about = {
  title: "Sobre mim",
  paragraphs: [
    "Sou psicóloga, psicanalista e psicoterapeuta corporal, com quase 30 anos de experiência clínica.",
    "Meu trabalho integra a Psicanálise, a Análise Bioenergética, a Biossíntese e o Somatic Experiencing®, abordagens que, em sua complementaridade, possibilitam uma compreensão mais ampla e profunda do ser humano, considerando as dimensões psíquica, emocional, corporal e relacional.",
    "Atendo crianças, adolescentes e adultos, presencialmente no Leblon e em Copacabana, e também online.",
    "Atuo ainda como docente, supervisora clínica e assistente em formações profissionais no Brasil e no exterior, aliando experiência, sensibilidade e rigor clínico ao respeito pela singularidade de cada pessoa.",
  ],
};

// ---------- Minha abordagem clínica (texto enviado por ela em 02/12/2026) ----------
export const approach = {
  title: "Minha abordagem clínica",
  subtitle: "Um olhar ampliado sobre a experiência humana",
  // Frase em destaque, abaixo do subtítulo (pedido dela em 04/12/2026)
  quote: "A psicoterapia não se limita à elaboração do sofrimento. Ela também pode abrir caminhos para uma vida mais leve, vibrante e significativa.",
  intro: [
    "Ao longo da minha trajetória profissional, o aprofundamento em diferentes abordagens psicoterapêuticas ampliou minha compreensão do funcionamento humano e das múltiplas dimensões que constituem nossa experiência.",
    "A articulação entre a Psicanálise, a Análise Bioenergética, a Biossíntese e a Experiência Somática permite um olhar clínico mais abrangente, que contempla a história de vida, os processos inconscientes, os vínculos afetivos, as manifestações corporais e o funcionamento do sistema nervoso.",
    "Essa pluralidade de perspectivas enriquece minha escuta, amplia minhas possibilidades de compreensão e intervenção clínica e me permite acolher a complexidade humana em suas diferentes dimensões, sem reduzi-la a um único referencial teórico.",
    "Mais do que integrar diferentes abordagens, trata-se de reconhecer a singularidade de cada pessoa e construir um percurso terapêutico que respeite sua história, seu ritmo, seus recursos e suas necessidades.",
    "Acredito que o processo terapêutico não se limita à compreensão e à elaboração do sofrimento. Ele também pode abrir caminhos para uma vida mais leve, vibrante, espontânea e significativa.",
  ],
  closing: "É a partir desse olhar ampliado, sensível e integrado que conduzo meu trabalho clínico.",
  perspectives: [
    {
      name: "Psicanálise",
      paragraphs: [
        "A psicanálise, de orientação winnicottiana, constitui a base da minha prática clínica. Parte da compreensão de que nossas experiências emocionais e relacionais, desde os primeiros momentos da vida, influenciam a maneira como nos percebemos, estabelecemos vínculos e enfrentamos os desafios da existência.",
        "Por meio de uma escuta cuidadosa e de uma relação terapêutica que favoreça a confiança e a segurança, torna-se possível reconhecer conflitos, compreender padrões que se repetem e elaborar experiências emocionais que nem sempre encontram palavras.",
        "A perspectiva winnicottiana valoriza a importância do ambiente, das relações afetivas e das condições que favorecem o desenvolvimento emocional e a constituição do sentimento de si.",
        "Nesse contexto, a saúde emocional não se restringe à ausência de sintomas, mas envolve também a capacidade de viver criativamente, estabelecer relações significativas e experimentar a existência como algo que vale a pena ser vivido.",
        "O processo terapêutico busca favorecer o amadurecimento emocional, a espontaneidade, a autonomia e a possibilidade de viver de maneira mais autêntica, em maior contato consigo mesmo, com seus sentimentos, desejos e necessidades.",
      ],
    },
    {
      name: "Análise Bioenergética",
      paragraphs: [
        "Desenvolvida por Alexander Lowen, a Análise Bioenergética é uma abordagem psicoterapêutica que compreende corpo e psiquismo como dimensões indissociáveis da experiência humana.",
        "Nossa história emocional também se expressa no corpo, na respiração, na postura, nas tensões musculares, nos movimentos e na maneira como estabelecemos contato com nós mesmos e com os outros.",
        "Ao longo da vida, desenvolvemos formas de proteção e adaptação que, embora tenham sido importantes em determinados momentos, podem limitar nossa espontaneidade, nossa expressão emocional e nossa vitalidade.",
        "A integração da elaboração verbal com a percepção corporal, a respiração e o movimento possibilita ampliar a consciência de si, compreender padrões defensivos e experimentar novas possibilidades de expressão emocional e relacionamento.",
        "A Análise Bioenergética valoriza a capacidade de sentir prazer, experimentar alegria, expressar sentimentos e estabelecer um contato mais vivo e genuíno com o próprio corpo.",
        "O trabalho terapêutico busca favorecer a vitalidade, a liberdade emocional, a autonomia e a possibilidade de viver de maneira mais vibrante, integrada e prazerosa.",
      ],
    },
    {
      name: "Biossíntese",
      paragraphs: [
        "Desenvolvida por David Boadella, a Biossíntese é uma abordagem psicoterapêutica corporal que integra as dimensões do sentir, do pensar e do agir, considerando os processos de desenvolvimento humano desde suas origens.",
        "Sua compreensão da experiência humana contempla a interação entre os processos corporais, emocionais e psíquicos, reconhecendo a influência das experiências precoces na organização da personalidade e nas formas de estabelecer contato com o mundo.",
        "Uma das particularidades dessa abordagem é a valorização dos recursos internos, das potencialidades e das possibilidades de desenvolvimento de cada pessoa, sem restringir o olhar clínico aos conflitos, às dificuldades ou aos sintomas.",
        "Por meio da escuta, da percepção corporal, da respiração e do movimento, o trabalho terapêutico busca favorecer a integração das diferentes dimensões da experiência humana, respeitando a singularidade de cada trajetória.",
        "A Biossíntese possibilita aprofundar o contato consigo mesmo, reconhecer e desenvolver recursos internos e ampliar a capacidade de responder criativamente aos desafios da existência.",
        "Seu olhar para as potencialidades humanas favorece a construção de formas mais harmoniosas, espontâneas e significativas de sentir, agir e estar no mundo.",
      ],
    },
    {
      name: "Somatic Experiencing® — Experiência Somática",
      paragraphs: [
        "Desenvolvida por Peter Levine, a Experiência Somática é uma abordagem voltada à compreensão e ao trabalho com os efeitos do trauma, do estresse e das respostas de sobrevivência do sistema nervoso.",
        "Experiências difíceis, ameaçadoras ou emocionalmente intensas podem produzir repercussões que persistem mesmo quando a situação que as originou já passou. Essas repercussões podem se manifestar como ansiedade, hipervigilância, tensão corporal, dificuldade de relaxar, sensação de insegurança ou desconexão.",
        "A Experiência Somática propõe um trabalho gradual e cuidadoso com as sensações corporais, reconhecendo as respostas fisiológicas do organismo e valorizando sua capacidade de autorregulação.",
        "O processo respeita o ritmo e os limites de cada pessoa, sem exigir que experiências traumáticas sejam revividas de maneira intensa.",
        "O trabalho busca ampliar a capacidade de regulação do sistema nervoso, favorecer a sensação de segurança e desenvolver maior flexibilidade diante das situações de estresse.",
        "À medida que se ampliam os recursos de autorregulação, podem surgir novas possibilidades de experimentar tranquilidade, presença, conexão, prazer e disponibilidade para a vida.",
      ],
    },
  ],
};

export const uniqueness = {
  title: "A singularidade de cada processo terapêutico",
  paragraphs: [
    "A riqueza dessas diferentes perspectivas está na possibilidade de compreender a experiência humana em sua complexidade, reconhecendo que tanto o sofrimento quanto as potencialidades de cada pessoa se expressam de múltiplas formas e em diferentes dimensões.",
    "Não se trata de aplicar um conjunto predeterminado de técnicas, mas de colocar a amplitude desse conhecimento a serviço de uma escuta singular, atenta e sensível.",
    "Cada processo terapêutico é único e se constrói na relação entre terapeuta e paciente, em um espaço de acolhimento, confiança, respeito e elaboração.",
    "A escolha das intervenções clínicas acontece de maneira cuidadosa, considerando as necessidades, os recursos e o momento de vida de cada pessoa.",
  ],
};

export const beyond = {
  title: "Para além do sofrimento: uma vida com mais vitalidade e sentido",
  paragraphs: [
    "Compreendo a psicoterapia como um espaço não apenas de elaboração das experiências dolorosas, mas também de transformação, desenvolvimento e expansão das possibilidades de viver.",
    "Meu trabalho busca favorecer a compreensão da própria história, a flexibilização de padrões emocionais e relacionais e a ampliação da capacidade de sentir prazer, experimentar alegria, estabelecer vínculos autênticos e fazer escolhas mais conectadas com os próprios desejos e necessidades.",
    "Ao longo do processo terapêutico, torna-se possível reconhecer formas de proteção que, embora tenham sido necessárias em determinados momentos da vida, podem restringir nossa liberdade, nossa criatividade e nossa vitalidade.",
    "A proposta não é construir uma vida sem dificuldades, mas desenvolver recursos para atravessá-las sem perder a capacidade de sentir, desejar, criar, amar e desfrutar da existência.",
    "Trata-se de ampliar as possibilidades de viver, cultivar maior liberdade emocional e desenvolver uma relação mais sensível, integrada e autêntica consigo mesmo, com os outros e com o mundo.",
  ],
  // Último parágrafo, em destaque (pedido dela)
  highlight:
    "Mais do que aliviar o sofrimento, meu trabalho busca favorecer a construção de uma vida mais plena e vibrante, vivida com maior presença, liberdade, leveza, prazer e sentido.",
};

// ---------- Quando procurar psicoterapia? ----------
export const topics = {
  title: "Quando procurar psicoterapia?",
  intro: [
    "Nem sempre é preciso estar em sofrimento para iniciar um processo terapêutico. A psicoterapia também pode nascer do desejo de se conhecer melhor, compreender padrões que se repetem, transformar relações e construir uma vida mais autêntica, leve e vibrante.",
    "Meu trabalho acolhe diferentes momentos da vida e necessidades emocionais, respeitando a singularidade e o ritmo de cada pessoa.",
  ],
  listLead: "Entre as questões que podem ser trabalhadas, estão:",
  // A mensagem dela veio cortada em "Compulsões e compor…". Os itens depois de "Compulsões" vêm do perfil dela
  // no Doctoralia; falta o resto da lista dela.
  items: [
    "Ansiedade, medos e crises de pânico",
    "Depressão, angústia e sensação de vazio",
    "Estresse, traumas e experiências adversas",
    "Dificuldades nos relacionamentos afetivos e familiares",
    "Separações e conflitos conjugais",
    "Questões relacionadas à parentalidade e à relação com os filhos",
    "Compulsões",
    "Luto e perdas",
    "Autoestima e instabilidade emocional",
    "Transições de vida",
  ],
};

// ---------- Consultórios e modalidades de atendimento ----------
export const locations = {
  title: "Consultórios e modalidades de atendimento",
  intro:
    "Ofereço atendimento psicoterapêutico presencial no Rio de Janeiro e online, em um ambiente de acolhimento, privacidade e escuta cuidadosa, respeitando a singularidade de cada pessoa.",
  items: [
    {
      name: "Leblon",
      address: "Rua Jerônimo Monteiro, 73 – sala 102",
      detail: "Leblon, Rio de Janeiro – RJ",
      map: "https://www.google.com/maps/search/?api=1&query=Rua+Jer%C3%B4nimo+Monteiro+73+Leblon+Rio+de+Janeiro",
    },
    {
      name: "Copacabana",
      address: "Avenida Nossa Senhora de Copacabana, 613 – sala 505",
      detail: "Copacabana, Rio de Janeiro – RJ",
      map: "https://www.google.com/maps/search/?api=1&query=Avenida+Nossa+Senhora+de+Copacabana+613+Rio+de+Janeiro",
    },
    {
      name: "Atendimento online",
      address: "Sessões por videochamada, em português e espanhol,",
      detail: "para pessoas que residem no Brasil ou no exterior.",
      map: "",
    },
  ],
  infoTitle: "Informações sobre o atendimento",
  info: [
    "Atendimento particular, mediante agendamento prévio.",
    "Para informações sobre horários, honorários e modalidades de pagamento, entre em contato pelo WhatsApp.",
  ],
};

// Texto enviado por ela em 02/12/2026 (substitui "Como chegar"). As abas "Leblon | Copacabana" ficam entre o
// primeiro e o segundo parágrafo.
export const mapSection = {
  title: "Espaços de atendimento",
  intro:
    "Ambientes cuidadosamente preparados para oferecer acolhimento, conforto, privacidade e segurança ao processo terapêutico.",
  locate: "Conheça a localização dos consultórios e encontre a opção mais conveniente para você.",
  online: "Também realizo atendimentos online.",
  places: [
    {
      name: "Leblon",
      address: "Rua Jerônimo Monteiro, 73, sala 102, Leblon",
      query: "Rua Jerônimo Monteiro, 73, Leblon, Rio de Janeiro, RJ, 22431-070",
    },
    {
      name: "Copacabana",
      address: "Avenida Nossa Senhora de Copacabana, 613, sala 505, Copacabana",
      query: "Avenida Nossa Senhora de Copacabana, 613, Copacabana, Rio de Janeiro, RJ, 22050-002",
    },
  ],
};

export const mapEmbedUrl = (query: string, hl = "pt-BR") =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=17&hl=${hl}&output=embed`;

export const mapOpenUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// ---------- Formação e certificações profissionais ----------
export type TimelineItem = { title: string; where?: string; years?: string; note?: string };

export const training = {
  title: "Formação e certificações profissionais",
  intro: [
    "Minha trajetória profissional é marcada pelo investimento contínuo em formação, aprofundamento clínico e interlocução com diferentes abordagens psicoterapêuticas.",
    "Ao longo de quase três décadas de experiência clínica, construí uma formação sólida e integrativa, com especializações e certificações nacionais e internacionais que ampliam minha compreensão da complexidade humana e enriquecem minha prática como psicóloga, psicanalista, psicoterapeuta corporal, docente e supervisora clínica.",
  ],
  categories: [
    {
      label: "Formação acadêmica e especializações",
      items: [
        {
          title: "Pós-graduação em Biossíntese",
          where: "Instituto Brasileiro de Biossíntese, vinculado ao International Institute for Biosynthesis, Suíça",
          years: "2020 a 2022",
        },
        {
          title: "Pós-graduação em Formação de Supervisores em Terapia Bioenergética",
          where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
          years: "2019 a 2021",
        },
        {
          title: "Pós-graduação em Teoria e Prática Psicanalítica",
          where: "CEPCOP, Universidade Santa Úrsula",
          years: "2003 a 2004",
        },
        {
          title: "Graduação em Psicologia",
          where: "Universidade Santa Úrsula, Rio de Janeiro",
          years: "1995 a 1999",
        },
      ] as TimelineItem[],
    },
    {
      label: "Certificações internacionais",
      items: [
        {
          title: "Somatic Experiencing® Practitioner (SEP)",
          where: "Associação Brasileira de Trauma (ABT), vinculada ao Somatic Experiencing International, Estados Unidos",
          years: "2023 a 2024",
        },
        {
          title: "Certified Bioenergetic Therapist (CBT)",
          where: "International Institute for Bioenergetic Analysis (IIBA), Suíça",
          years: "2009 a 2014",
        },
      ] as TimelineItem[],
    },
    {
      label: "Docência, supervisão e atuação em formações profissionais no Brasil e no exterior",
      items: [
        {
          title: "Supervisora clínica e coordenadora de Educação Continuada e Formação de Supervisores",
          where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
          years: "Desde 2021",
        },
        {
          title: "Assistente em formações de Somatic Experiencing®",
          where: "Turmas em São Paulo, Vitória, Belo Horizonte, Salvador e Brasília",
        },
        {
          title: "Psicóloga e supervisora clínica, uma das fundadoras do programa de atendimento psicológico",
          where: "Departamento de Farmácia da UFRJ",
          years: "2012 a 2025",
        },
        {
          title: "Professora e supervisora de ensino de Psicologia",
          where: "Universidade Santa Úrsula, com orientação de monografias e participação em bancas",
          years: "2003 a 2008",
        },
        {
          title: "Professora em cursos preparatórios para concursos públicos",
          where: "PSIU (2005 a 2009) e SPIO (2002 a 2005)",
        },
        {
          title: "Palestras e atividades de formação profissional",
          where: "Participação no fórum do Círculo Psicanalítico do Rio de Janeiro (CPRJ)",
        },
      ] as TimelineItem[],
    },
  ],
};

export const faq = {
  title: "Perguntas frequentes",
  intro: "As dúvidas mais comuns antes da primeira conversa.",
  items: [
    {
      q: "Como funciona a primeira conversa?",
      a: "Você me chama no WhatsApp e combinamos um horário. Na primeira sessão, conversamos sobre o que te trouxe e como a terapia pode ajudar. Não há compromisso de continuar.",
    },
    {
      q: "A terapia pode ser online?",
      a: "Sim. Atendo por videochamada, com o mesmo cuidado e sigilo do consultório, em português e espanhol. Basta um lugar reservado e uma boa conexão.",
    },
    {
      q: "Como funcionam os horários e os honorários?",
      a: "O atendimento é particular, mediante agendamento prévio. Para informações sobre horários, honorários e modalidades de pagamento, entre em contato pelo WhatsApp.",
    },
    {
      q: "O que é psicoterapia corporal?",
      a: "É uma psicoterapia que, além da conversa, presta atenção ao corpo: respiração, tensões, postura e sensações. Entra conforme o seu processo, sem exigir habilidade física.",
    },
    {
      q: "Quem você atende?",
      a: "Crianças, adolescentes e adultos, em psicoterapia individual, em português ou espanhol. Também faço orientação de pais e acompanho questões familiares e relacionais.",
    },
    {
      q: "Você faz supervisão clínica?",
      a: "Sim. Supervisiono psicólogos e terapeutas, em formação e em prática, em Psicanálise e Análise Bioenergética. Para combinar, me chame no WhatsApp.",
    },
  ],
};

// Bloco final (texto enviado por ela em 02/12/2026, substituindo o "Me chame no WhatsApp")
export const cta = {
  title: "Um primeiro passo em direção a si mesmo",
  paragraphs: [
    "Iniciar um processo psicoterapêutico é abrir espaço para novas possibilidades de viver, sentir e se relacionar.",
    "Entre em contato para esclarecer suas dúvidas e agendar sua primeira sessão.",
  ],
  places: "Atendimento presencial no Leblon e em Copacabana, no Rio de Janeiro, e online.",
};

// Aviso no rodapé: separa apoio emocional (CVV) de emergência médica (SAMU)
export const emergency = {
  title: "Em caso de necessidade",
  emotional: "Apoio emocional: o CVV atende 24 horas pelo telefone 188, com ligação gratuita.",
  urgent: "Emergências médicas ou risco imediato à vida: ligue para o SAMU, 192.",
};

// Abertura do site (no estilo do cartão com o logotipo)
export const intro = {
  subtitle: "Psicóloga, psicanalista e psicoterapeuta corporal",
  tagline: "Uma escuta que integra corpo, mente e emoções, para uma vida mais leve, vibrante e significativa.",
};

// Textos fixos da interface (botões, rótulos de acessibilidade, título da aba). Cada idioma tem a sua versão.
export const ui = {
  htmlLang: "pt-BR",
  mapHl: "pt-BR",
  pageTitle: "Danielle Tavares Siqueira | Psicóloga e Psicanalista no Leblon e Copacabana, RJ",
  pageDescription:
    "Psicóloga, psicanalista e psicoterapeuta corporal, com quase 30 anos de experiência clínica. Atendimento presencial no Leblon e em Copacabana (Rio de Janeiro) e online. CRP 05/26048.",
  language: "Idioma",
  menuOpen: "Abrir menu",
  menuClose: "Fechar menu",
  navLabel: "Principal",
  summaryLabel: "Resumo",
  whatsappFloat: "Chamar no WhatsApp",
  seeOnMap: "Ver no mapa",
  openMaps: "Abrir no Google Maps",
  mapOf: "Mapa do consultório em",
  facadeAlt: "Fachada do prédio do consultório no Leblon, Rio de Janeiro",
  tabsOffices: "Consultórios",
  tabsTraining: "Formação",
  tabsApproaches: "Abordagens",
  placesLine: "Leblon · Copacabana · Online",
  whatsappWord: "WhatsApp",
  doctoraliaProfile: "Perfil no Doctoralia",
};

export const whatsappUrl = (message = clinic.whatsappMessage) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

// Pacote completo em português (os outros idiomas ficam em es.ts e en.ts, com a mesma forma)
export const pt = {
  clinic, nav, hero, trust, about, approach, uniqueness, beyond, topics, locations, mapSection, training, faq, cta, emergency, ui,
};
export type Content = typeof pt;
