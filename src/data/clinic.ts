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
  whatsappMessage: "Olá, Danielle! Vi seu site e gostaria de agendar minha primeira sessão.",
  // Link discreto (no rodapé), sem destacar a nota, por causa das orientações do CFP sobre publicidade
  doctoralia: "https://www.doctoralia.com.br/perfil/danielle-tavares-siqueira",
  email: "danielletavaressiqueira@gmail.com",
  // Perfil profissional ainda vai ser criado: o link só aparece no rodapé quando houver endereço aqui
  instagram: "",
  // Rótulo único do botão de ação, repetido no menu, no topo, em "Consultórios" e no fim da página.
  cta: "Agende sua primeira sessão",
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
      // Frase em destaque (pedido dela em 04/12/2026)
      highlight: "É na possibilidade de ser verdadeiramente quem somos que a vida ganha sentido e vitalidade.",
    },
    {
      name: "Análise Bioenergética",
      paragraphs: [
        "Desenvolvida por Alexander Lowen, a Análise Bioenergética é uma abordagem psicoterapêutica que compreende corpo e psiquismo como dimensões indissociáveis da experiência humana.",
        "Nossa história emocional também se expressa no corpo, na respiração, na postura, nas tensões musculares, nos movimentos e na maneira como estabelecemos contato com nós mesmos e com os outros.",
        "Ao longo da vida, desenvolvemos formas de proteção e adaptação que, embora tenham sido importantes em determinados momentos, podem limitar nossa espontaneidade, nossa expressão emocional e nossa vitalidade.",
        "A integração da elaboração verbal com a percepção corporal, a respiração e o movimento favorece a ampliação da consciência de si, a compreensão dos padrões defensivos e a descoberta de novas possibilidades de expressão emocional e relacionamento.",
        "A Análise Bioenergética valoriza a capacidade de sentir prazer, experimentar alegria, expressar sentimentos e estabelecer um contato mais vivo e genuíno com o próprio corpo.",
      ],
      // Frase em destaque (pedido dela em 04/12/2026)
      highlight: "O trabalho terapêutico busca favorecer a vitalidade, a liberdade emocional, a autonomia e a possibilidade de viver de maneira mais vibrante, integrada e prazerosa.",
    },
    {
      name: "Biossíntese",
      paragraphs: [
        "Desenvolvida por David Boadella, a Biossíntese é uma abordagem psicoterapêutica corporal que integra as dimensões do sentir, do pensar e do agir, considerando os processos de desenvolvimento humano desde suas origens.",
        "Sua compreensão da experiência humana contempla a interação entre os processos corporais, emocionais e psíquicos, reconhecendo a influência das experiências precoces na organização da personalidade e nas formas de estabelecer contato com o mundo.",
        "Uma das particularidades dessa abordagem é a valorização dos recursos internos e das potencialidades de cada pessoa, ampliando o olhar clínico para além dos conflitos, das dificuldades e dos sintomas.",
        "Por meio da escuta, da percepção corporal, da respiração e do movimento, o trabalho terapêutico busca favorecer a integração das diferentes dimensões da experiência humana, respeitando a singularidade de cada trajetória.",
        "A Biossíntese favorece o aprofundamento do contato consigo mesmo, o desenvolvimento dos recursos internos e a ampliação da capacidade de responder criativamente aos desafios da existência.",
      ],
      // Frase em destaque (pedido dela em 04/12/2026)
      highlight: "Seu olhar para as potencialidades humanas favorece formas mais harmoniosas, espontâneas e significativas de sentir, pensar, agir e estar no mundo.",
    },
    {
      name: "Somatic Experiencing® — Experiência Somática",
      paragraphs: [
        "Desenvolvida por Peter Levine, a Experiência Somática é uma abordagem voltada à compreensão e ao trabalho com os efeitos do trauma, do estresse e das respostas de sobrevivência do sistema nervoso.",
        "Experiências difíceis, ameaçadoras ou emocionalmente intensas podem produzir repercussões que persistem mesmo quando a situação que as originou já passou. Essas repercussões podem se manifestar como ansiedade, hipervigilância, tensão corporal, dificuldade de relaxar, sensação de insegurança ou desconexão.",
        "A Experiência Somática propõe um trabalho gradual e cuidadoso com as sensações corporais, reconhecendo as respostas fisiológicas do organismo e valorizando seus recursos internos e sua capacidade de autorregulação e recuperação.",
        "O processo respeita o ritmo e os limites de cada pessoa, sem exigir que experiências traumáticas sejam revividas de maneira intensa.",
        "O trabalho terapêutico busca ampliar a capacidade de regulação do sistema nervoso, favorecer a sensação de segurança e desenvolver maior flexibilidade diante das situações de estresse.",
      ],
      // Frase em destaque (pedido dela em 04/12/2026)
      highlight: "À medida que se ampliam os recursos de autorregulação, abrem-se novas possibilidades de experimentar tranquilidade, presença, conexão, prazer e disponibilidade para a vida.",
    },
  ],
};

export const uniqueness = {
  title: "A singularidade de cada processo terapêutico",
  // Frase em itálico abaixo do título (pedido dela em 04/12/2026)
  quote: "Cada pessoa é única. Seu caminho terapêutico também.",
  paragraphs: [
    "A riqueza dessas diferentes perspectivas está na possibilidade de compreender a experiência humana em sua complexidade, reconhecendo que tanto o sofrimento quanto as potencialidades de cada pessoa se expressam em múltiplas dimensões.",
    "Mais do que aplicar técnicas, trata-se de colocar a amplitude desse conhecimento a serviço de uma escuta singular, atenta e sensível.",
    "Cada processo terapêutico é único e se constrói na relação entre terapeuta e paciente, em um espaço de acolhimento, confiança, respeito e elaboração.",
    "As intervenções clínicas são cuidadosamente escolhidas, considerando as necessidades, os recursos, o ritmo e o momento de vida de cada pessoa.",
  ],
};

export const beyond = {
  title: "Para além do sofrimento: uma vida com mais vitalidade e sentido",
  paragraphs: [
    "Compreendo a psicoterapia como um espaço não apenas de elaboração das experiências dolorosas, mas também de transformação, desenvolvimento e expansão das possibilidades de viver.",
    "Meu trabalho busca favorecer a compreensão da própria história, a flexibilização de padrões emocionais e relacionais, a capacidade de experimentar prazer e alegria, estabelecer vínculos autênticos e fazer escolhas mais conectadas com os próprios desejos e necessidades.",
    "Ao longo do processo terapêutico, torna-se possível reconhecer formas de proteção que, embora tenham sido necessárias em determinados momentos da vida, podem restringir nossa liberdade, criatividade e vitalidade.",
    "A proposta não é construir uma vida sem dificuldades, mas desenvolver recursos para atravessá-las sem perder a capacidade de sentir, desejar, criar, amar e desfrutar da existência.",
    "Trata-se de ampliar as possibilidades de viver, cultivar maior liberdade emocional e desenvolver uma relação mais sensível, integrada e autêntica consigo mesmo, com os outros e com o mundo.",
  ],
  // Último parágrafo, em destaque (pedido dela)
  highlight:
    "Mais do que aliviar o sofrimento, meu trabalho busca favorecer uma vida vivida com maior presença, autonomia, leveza, vitalidade, prazer e sentido.",
};

// ---------- Quando procurar psicoterapia? ----------
export const topics = {
  title: "Quando procurar psicoterapia?",
  intro: [
    "Nem sempre é preciso estar em sofrimento para iniciar um processo terapêutico.",
    "A psicoterapia também pode nascer do desejo de se conhecer mais profundamente, compreender padrões que se repetem, transformar relações e ampliar as possibilidades de viver com mais autenticidade, liberdade, leveza e vitalidade.",
    "Meu trabalho acolhe diferentes momentos da vida e necessidades emocionais, respeitando a singularidade, a história e o ritmo de cada pessoa.",
  ],
  listLead: "Entre as questões que podem ser trabalhadas, estão:",
  items: [
    "Ansiedade, medos e crises de pânico",
    "Depressão, angústia e sensação de vazio",
    "Estresse, traumas e experiências adversas",
    "Dificuldades nos relacionamentos afetivos e familiares",
    "Separações e conflitos conjugais",
    "Questões relacionadas à parentalidade e à relação com os filhos",
    "Compulsões e comportamentos repetitivos",
    "Autoestima e dificuldades de regulação emocional",
    "Luto e perdas",
    "Crises e transições de vida",
    "Autoconhecimento e desenvolvimento pessoal",
  ],
  // Frase em destaque, centralizada, depois da lista (pedido dela em 04/12/2026)
  highlight:
    "A psicoterapia não se limita à elaboração do sofrimento. É também um caminho de ampliação da capacidade de sentir, criar, amar e viver.",
};

// ---------- Espaço de atendimento (consultórios e online) ----------
export const locations = {
  title: "Espaço de atendimento",
  intro:
    "Realizo atendimentos presenciais em meus consultórios no Leblon e em Copacabana, no Rio de Janeiro, e também na modalidade online, para pessoas que residem no Brasil ou no exterior.",
  intro2:
    "Em ambas as modalidades, ofereço um espaço de acolhimento, privacidade e escuta cuidadosa, respeitando a singularidade e as necessidades de cada pessoa.",
  items: [
    {
      name: "Leblon",
      address: "Rua Jerônimo Monteiro, 73 – sala 102",
      detail: "",
      map: "https://www.google.com/maps/search/?api=1&query=Rua+Jer%C3%B4nimo+Monteiro+73+Leblon+Rio+de+Janeiro",
    },
    {
      name: "Copacabana",
      address: "Avenida Nossa Senhora de Copacabana, 613 – sala 505",
      detail: "",
      map: "https://www.google.com/maps/search/?api=1&query=Avenida+Nossa+Senhora+de+Copacabana+613+Rio+de+Janeiro",
    },
    {
      name: "Atendimento online",
      address: "Sessões por videochamada, em português e espanhol.",
      detail: "",
      map: "",
    },
  ],
  infoTitle: "Informações e agendamento",
  info: [
    "Os atendimentos são realizados mediante agendamento prévio. Para informações sobre disponibilidade, honorários e modalidades de pagamento, entre em contato pelo WhatsApp.",
  ],
};

// Texto e disposição enviados por ela em 05/12/2026. Quando houver fotos dos consultórios, trocar `photo`.
export const mapSection = {
  "title": "Espaços de atendimento",
  "intro": "Ambientes cuidadosamente concebidos para proporcionar acolhimento, conforto, privacidade e segurança, favorecendo a construção do vínculo terapêutico e o encontro consigo mesmo.",
  "intro2": "Realizo atendimentos presenciais em dois consultórios, localizados no Leblon e em Copacabana, no Rio de Janeiro, além de atendimentos online, que possibilitam a continuidade do processo terapêutico independentemente da localização geográfica.",
  "places": [
    {
      "name": "Leblon",
      "address": "Rua Jerônimo Monteiro, 73, sala 102 – Leblon, Rio de Janeiro – RJ, 22431-070",
      "query": "Rua Jerônimo Monteiro, 73, Leblon, Rio de Janeiro, RJ, 22431-070",
      "photo": "/img/consultorio-leblon.webp"
    },
    {
      "name": "Copacabana",
      "address": "Avenida Nossa Senhora de Copacabana, 613, sala 505 – Copacabana, Rio de Janeiro – RJ, 22050-002",
      "query": "Avenida Nossa Senhora de Copacabana, 613, Copacabana, Rio de Janeiro, RJ, 22050-002",
      "photo": ""
    }
  ],
  "online": {
    "name": "Online",
    "title": "Atendimento online",
    "text": "Sessões por videochamada para pessoas que residem no Brasil e no exterior, preservando a qualidade da escuta, o vínculo, a privacidade e o sigilo profissional."
  }
};

export const mapEmbedUrl = (query: string, hl = "pt-BR") =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=17&hl=${hl}&output=embed`;

export const mapOpenUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// ---------- Formação e certificações profissionais ----------
export type TimelineItem = { title: string; where?: string; years?: string; note?: string; lines?: string[] };

export const training = {
  title: "Formação e trajetória profissional",
  intro: [
    "Minha trajetória profissional é marcada pelo compromisso com a formação contínua, o aprofundamento clínico e o diálogo entre diferentes perspectivas psicoterapêuticas.",
    "Ao longo de quase três décadas de experiência clínica, construí uma formação sólida e integrativa, reunindo especializações e certificações nacionais e internacionais.",
    "A articulação entre psicanálise e psicoterapias corporais amplia minha compreensão da complexidade humana e fundamenta minha atuação como psicóloga, psicanalista, psicoterapeuta corporal, docente e supervisora clínica.",
  ],
  // Três destaques antes do currículo: número (ou globo), legenda
  highlights: [
    { value: "30", label: "Quase três décadas de experiência clínica" },
    { value: "4", label: "Abordagens psicoterapêuticas integradas" },
    { value: "globe", label: "Formação e atuação internacional" },
  ],
  categories: [
    {
      label: "Formação acadêmica e especializações",
      summary:
        "Uma trajetória de formação continuada que integra Psicologia, Psicanálise e Psicoterapias Corporais, ampliando a compreensão da complexidade da experiência humana.",
      items: [
        {
          title: "Pós-graduação em Formação de Supervisores em Terapia Bioenergética",
          where: "IABSP",
          years: "2019–2021",
        },
        {
          title: "Pós-graduação em Teoria e Prática Psicanalítica",
          where: "CEPCOP · Universidade Santa Úrsula",
          years: "2003–2004",
        },
        { title: "Graduação em Psicologia", where: "Universidade Santa Úrsula · Rio de Janeiro", years: "1995–1999" },
      ] as TimelineItem[],
    },
    {
      label: "Certificações internacionais",
      summary:
        "Certificações internacionais em Análise Bioenergética e Somatic Experiencing®, associadas a instituições de referência na Suíça e nos Estados Unidos.",
      items: [
        { title: "Somatic Experiencing® Practitioner — SEP", where: "Experiência Somática", years: "2023–2024" },
        {
          title: "Biossíntese",
          where: "Instituto Brasileiro de Biossíntese, vinculado ao International Institute for Biosynthesis – Suíça",
          years: "2020–2022",
        },
        {
          title: "Certified Bioenergetic Therapist — CBT",
          where: "International Institute for Bioenergetic Analysis — IIBA",
          years: "2009–2014",
        },
      ] as TimelineItem[],
    },
    {
      label: "Docência, supervisão e atuação internacional",
      summary:
        "Uma trajetória dedicada também à formação de psicoterapeutas, à supervisão clínica, à coordenação de programas de educação continuada e à participação em equipes de formação nacionais e internacionais.",
      items: [
        {
          title: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
          years: "2021 – atual",
          lines: [
            "Supervisora clínica.",
            "Coordenadora de Educação Continuada (Continuing Education).",
            "Coordenadora da Formação de Supervisores em Análise Bioenergética.",
          ],
        },
        {
          title: "Universidade Federal do Rio de Janeiro (UFRJ)",
          years: "2012–2025",
          lines: [
            "Supervisora clínica.",
            "Cofundadora do programa de atendimento psicológico do Departamento de Farmácia.",
            "Supervisão de profissionais e acompanhamento de casos clínicos.",
          ],
        },
        {
          title: "Universidade Santa Úrsula (USU)",
          years: "2003–2008",
          lines: [
            "Professora e supervisora de ensino de Psicologia.",
            "Orientadora de trabalhos acadêmicos.",
            "Participação em bancas de monografias.",
          ],
        },
        {
          title: "Somatic Experiencing® – Formação de profissionais",
          lines: [
            "Assistente em formações profissionais de Somatic Experiencing®.",
            "Atuação em equipes de formação em São Paulo, Vitória, Belo Horizonte, Salvador e Brasília.",
            "Acompanhamento de práticas experienciais e integração dos conhecimentos teóricos à prática clínica.",
          ],
        },
        {
          title: "Supervisão clínica e formação profissional",
          lines: [
            "Supervisão clínica em Psicanálise e Análise Bioenergética.",
            "Docência, palestras e atividades de formação profissional.",
            "Formação de supervisores e acompanhamento do desenvolvimento clínico de terapeutas.",
          ],
        },
        {
          title: "Atuação internacional",
          lines: [
            "Espanha – Barcelona: assistência em formação de Somatic Experiencing®.",
            "Peru – Lima: assistência em formações de Somatic Experiencing® (programada para agosto de 2027).",
          ],
        },
      ] as TimelineItem[],
    },
  ],
};

export const faq = {
  "title": "Perguntas frequentes",
  "intro": "Iniciar um processo terapêutico pode despertar dúvidas. Aqui, esclareço algumas questões que podem ajudar você a dar esse primeiro passo.",
  "items": [
    {
      "q": "Como saber se a psicoterapia é indicada para mim?",
      "a": [
        "A psicoterapia é indicada tanto para quem atravessa momentos de sofrimento emocional, ansiedade, dificuldades nos relacionamentos, perdas ou transições importantes da vida, quanto para quem deseja ampliar o autoconhecimento e desenvolver uma relação mais saudável consigo mesmo e com os outros.",
        "O sofrimento psíquico nem sempre se expressa por meio de palavras ou emoções claramente identificáveis. Muitas vezes, manifesta-se também no corpo, por meio de tensões musculares, dores recorrentes, alterações do sono, cansaço persistente, dificuldades respiratórias ou desconfortos digestivos. Esses sintomas podem estar relacionados a experiências emocionais, situações de estresse e dificuldades de autorregulação, sem que isso exclua a importância da avaliação médica."
      ]
    },
    {
      "q": "Como funciona a primeira sessão?",
      "a": [
        "O primeiro encontro é um espaço de escuta e acolhimento, no qual podemos conversar sobre o que motivou sua busca pela psicoterapia, conhecer um pouco da sua história e compreender suas necessidades neste momento da vida.",
        "É também uma oportunidade para conhecer minha forma de trabalhar, esclarecer dúvidas e perceber como você se sente nesse encontro. A construção de um vínculo de confiança é parte fundamental do processo terapêutico."
      ]
    },
    {
      "q": "Como funciona a integração entre a Psicanálise e as abordagens corporais?",
      "a": [
        "A psicoterapia corporal parte da compreensão de que corpo e psiquismo constituem dimensões inseparáveis da experiência humana. Nossas histórias, emoções e relações se expressam não apenas por meio das palavras, mas também na respiração, na postura, nas tensões musculares e nas sensações corporais.",
        "Em minha prática clínica, integro a escuta psicanalítica aos recursos da Análise Bioenergética, da Biossíntese e do Somatic Experiencing®, ampliando as possibilidades de compreensão e elaboração das experiências emocionais.",
        "Essa integração favorece o desenvolvimento da consciência corporal, da capacidade de autorregulação e de uma relação mais espontânea, criativa e vital com a vida. Todo o trabalho é conduzido respeitando os limites, o ritmo e a singularidade de cada pessoa."
      ]
    },
    {
      "q": "É possível realizar a psicoterapia on-line?",
      "a": [
        "Sim. Além dos atendimentos presenciais nos consultórios do Leblon e de Copacabana, realizo atendimentos on-line para pessoas que residem no Brasil e no exterior, observadas as condições profissionais aplicáveis.",
        "O atendimento on-line possibilita a continuidade do processo terapêutico independentemente da distância geográfica, preservando a qualidade da escuta, o vínculo, a privacidade e o sigilo profissional."
      ]
    },
    {
      "q": "A quem se destina o atendimento?",
      "a": [
        "Meu trabalho clínico é direcionado principalmente a jovens e adultos que atravessam momentos de sofrimento emocional, crises, perdas, separações, conflitos familiares e conjugais, dificuldades nos relacionamentos ou importantes transições de vida.",
        "Atendo também pessoas que, mesmo sem vivenciarem uma crise específica, desejam aprofundar o autoconhecimento, compreender seus padrões emocionais e relacionais, ampliar seus recursos internos e construir uma vida mais autêntica, leve e vibrante.",
        "A psicoterapia não precisa começar apenas quando algo não vai bem. Ela pode ser também um caminho de amadurecimento, crescimento pessoal e ampliação das possibilidades de viver."
      ]
    },
    {
      "q": "Qual é a frequência das sessões?",
      "a": [
        "Em geral, as sessões acontecem semanalmente, favorecendo a continuidade do processo terapêutico, o aprofundamento das questões trabalhadas e a construção do vínculo.",
        "A frequência, entretanto, pode variar de acordo com as necessidades individuais, o momento de vida e as particularidades de cada processo. Essa definição é construída em conjunto, respeitando a singularidade de cada pessoa e suas demandas clínicas."
      ]
    },
    {
      "q": "Como funcionam os agendamentos e os honorários?",
      "a": [
        "Os atendimentos são realizados mediante agendamento prévio, em horários acordados individualmente. A frequência das sessões é definida considerando as necessidades de cada pessoa e as particularidades do seu processo terapêutico.",
        "As informações sobre disponibilidade de horários, honorários e formas de pagamento são fornecidas no contato inicial, pelo WhatsApp."
      ]
    },
    {
      "q": "Você oferece supervisão clínica para profissionais?",
      "a": [
        "Sim. Realizo supervisão clínica individual para psicólogos e psicoterapeutas, tanto em formação quanto para profissionais experientes que desejam aprofundar e ampliar sua prática clínica.",
        "Minha proposta de supervisão integra a reflexão teórica, a compreensão dos processos psíquicos e corporais, a discussão de casos clínicos e a atenção à relação terapêutica.",
        "Busco oferecer um espaço de interlocução, troca e desenvolvimento profissional que favoreça a construção de um pensamento clínico próprio, consistente, sensível e criativo."
      ]
    }
  ]
};

// Bloco final (texto enviado por ela em 05/12/2026)
export const cta = {
  "title": "Um primeiro passo em direção a si mesmo",
  "paragraphs": [
    "Iniciar um processo psicoterapêutico é abrir espaço para novas possibilidades de sentir, pensar, agir e se relacionar.",
    "Um caminho de reconexão consigo mesmo, de transformação e de construção de uma vida com mais liberdade, leveza e vitalidade.",
    "Entre em contato para esclarecer suas dúvidas e agendar sua primeira sessão."
  ],
  "places": "Atendimento presencial no Leblon e em Copacabana, no Rio de Janeiro, e atendimento online."
};

// Aviso no rodapé: separa apoio emocional (CVV) de emergência médica (SAMU)
export const emergency = {
  title: "Em situações de urgência",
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
  mapOf: "Mapa do consultório em",
  facadeAlt: "Fachada do prédio do consultório no Leblon, Rio de Janeiro",
  tabsOffices: "Consultórios",
  tabsTraining: "Formação",
  tabsApproaches: "Abordagens",
  placesLine: "Leblon · Copacabana · Online",
  whatsappWord: "WhatsApp",
  doctoraliaProfile: "Perfil no Doctoralia",
  directions: "Como chegar",
  showMap: "Ver mapa",
  hideMap: "Ocultar mapa",
  mapNotice: "O mapa é carregado pelo Google, que pode usar cookies.",
  details: "Ver detalhes",
  hideDetails: "Ocultar detalhes",
  contact: "Contato",
  instagram: "Instagram",
  privacy: "Política de Privacidade",
  backHome: "Voltar ao site",
};

export const whatsappUrl = (message = clinic.whatsappMessage) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

// Pacote completo em português (os outros idiomas ficam em es.ts e en.ts, com a mesma forma)
export const pt = {
  clinic, nav, hero, trust, about, approach, uniqueness, beyond, topics, locations, mapSection, training, faq, cta, emergency, ui,
};
export type Content = typeof pt;
