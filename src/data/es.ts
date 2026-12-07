// Versión en español de todos los textos del sitio. Misma forma que `pt` en clinic.ts.
// Revisar con ella: la traducción fue hecha a partir del texto en portugués.
import { pt, type Content, type TimelineItem } from "./clinic";

export const es: Content = {
  clinic: {
    ...pt.clinic,
    title: "Psicóloga, psicoanalista y psicoterapeuta corporal",
    whatsappMessage: "¡Hola, Danielle! Vi tu sitio web y me gustaría agendar mi primera sesión.",
    cta: "Agenda tu primera sesión",
  },

  nav: [
    { href: "#sobre", label: "Sobre mí" },
    { href: "#abordagem", label: "Enfoque" },
    { href: "#atendimento", label: "Consultorios" },
    { href: "#formacao", label: "Formación" },
    { href: "#duvidas", label: "Preguntas" },
  ],

  hero: {
    label: "Danielle Tavares Siqueira",
    titleStart: "Un espacio de escucha, transformación e integración ",
    titleEm: "entre cuerpo y mente.",
    text: "Psicóloga, psicoanalista y psicoterapeuta corporal, con casi 30 años de experiencia clínica.",
    text2:
      "Un enfoque integrativo que favorece el autoconocimiento, la transformación emocional y la construcción de una vida más ligera, plena y vibrante.",
    places: "Atención presencial en Leblon y Copacabana · Atención online",
  },

  trust: [
    { title: "Desde 1997", text: "En constante formación y perfeccionamiento profesional." },
    {
      title: "Enfoque integrativo",
      text: "Integración entre psicoanálisis, psicoterapia corporal y regulación del sistema nervioso.",
    },
    { title: "Atención singular", text: "Un cuidado que respeta la historia, el ritmo y la singularidad de cada persona." },
  ],

  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy psicóloga, psicoanalista y psicoterapeuta corporal, con casi 30 años de experiencia clínica.",
      "Mi trabajo integra el Psicoanálisis, el Análisis Bioenergético, la Biosíntesis y el Somatic Experiencing®, enfoques que, en su complementariedad, posibilitan una comprensión más amplia y profunda del ser humano, considerando las dimensiones psíquica, emocional, corporal y relacional.",
      "Atiendo a niños, adolescentes y adultos, de forma presencial en Leblon y Copacabana, y también online.",
      "Actúo además como docente, supervisora clínica y asistente en formaciones profesionales en Brasil y en el exterior, uniendo experiencia, sensibilidad y rigor clínico al respeto por la singularidad de cada persona.",
    ],
  },

  approach: {
    title: "Mi enfoque clínico",
    subtitle: "Una mirada ampliada sobre la experiencia humana",
    quote:
      "La psicoterapia no se limita a la elaboración del sufrimiento. También puede abrir caminos hacia una vida más ligera, vibrante y significativa.",
    intro: [
      "A lo largo de mi trayectoria profesional, la profundización en diferentes enfoques psicoterapéuticos amplió mi comprensión del funcionamiento humano y de las múltiples dimensiones que constituyen nuestra experiencia.",
      "La articulación entre el Psicoanálisis, el Análisis Bioenergético, la Biosíntesis y la Experiencia Somática permite una mirada clínica más abarcadora, que contempla la historia de vida, los procesos inconscientes, los vínculos afectivos, las manifestaciones corporales y el funcionamiento del sistema nervioso.",
      "Esta pluralidad de perspectivas enriquece mi escucha, amplía mis posibilidades de comprensión e intervención clínica y me permite acoger la complejidad humana en sus diferentes dimensiones, sin reducirla a un único referente teórico.",
      "Más que integrar diferentes enfoques, se trata de reconocer la singularidad de cada persona y construir un recorrido terapéutico que respete su historia, su ritmo, sus recursos y sus necesidades.",
      "Creo que el proceso terapéutico no se limita a la comprensión y a la elaboración del sufrimiento. También puede abrir caminos hacia una vida más ligera, vibrante, espontánea y significativa.",
    ],
    closing: "Desde esta mirada ampliada, sensible e integrada conduzco mi trabajo clínico.",
    perspectives: [
      {
        name: "Psicoanálisis",
        paragraphs: [
          "El psicoanálisis, de orientación winnicottiana, constituye la base de mi práctica clínica. Parte de la comprensión de que nuestras experiencias emocionales y relacionales, desde los primeros momentos de la vida, influyen en la manera en que nos percibimos, establecemos vínculos y enfrentamos los desafíos de la existencia.",
          "A través de una escucha cuidadosa y de una relación terapéutica que favorezca la confianza y la seguridad, se hace posible reconocer conflictos, comprender patrones que se repiten y elaborar experiencias emocionales que no siempre encuentran palabras.",
          "La perspectiva winnicottiana valora la importancia del ambiente, de las relaciones afectivas y de las condiciones que favorecen el desarrollo emocional y la constitución del sentimiento de sí.",
          "En este contexto, la salud emocional no se restringe a la ausencia de síntomas, sino que implica también la capacidad de vivir creativamente, establecer relaciones significativas y experimentar la existencia como algo que vale la pena ser vivido.",
          "El proceso terapéutico busca favorecer la maduración emocional, la espontaneidad, la autonomía y la posibilidad de vivir de manera más auténtica, en mayor contacto consigo mismo, con sus sentimientos, deseos y necesidades.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "Es en la posibilidad de ser verdaderamente quienes somos donde la vida cobra sentido y vitalidad.",
      },
      {
        name: "Análisis Bioenergético",
        paragraphs: [
          "Desarrollado por Alexander Lowen, el Análisis Bioenergético es un enfoque psicoterapéutico que comprende cuerpo y psiquismo como dimensiones indisociables de la experiencia humana.",
          "Nuestra historia emocional también se expresa en el cuerpo, en la respiración, en la postura, en las tensiones musculares, en los movimientos y en la manera en que establecemos contacto con nosotros mismos y con los demás.",
          "A lo largo de la vida desarrollamos formas de protección y adaptación que, aunque hayan sido importantes en determinados momentos, pueden limitar nuestra espontaneidad, nuestra expresión emocional y nuestra vitalidad.",
          "La integración de la elaboración verbal con la percepción corporal, la respiración y el movimiento favorece la ampliación de la conciencia de sí, la comprensión de los patrones defensivos y el descubrimiento de nuevas posibilidades de expresión emocional y de relación.",
          "El Análisis Bioenergético valora la capacidad de sentir placer, experimentar alegría, expresar sentimientos y establecer un contacto más vivo y genuino con el propio cuerpo.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "El trabajo terapéutico busca favorecer la vitalidad, la libertad emocional, la autonomía y la posibilidad de vivir de manera más vibrante, integrada y placentera.",
      },
      {
        name: "Biosíntesis",
        paragraphs: [
          "Desarrollada por David Boadella, la Biosíntesis es un enfoque psicoterapéutico corporal que integra las dimensiones del sentir, del pensar y del actuar, considerando los procesos de desarrollo humano desde sus orígenes.",
          "Su comprensión de la experiencia humana contempla la interacción entre los procesos corporales, emocionales y psíquicos, reconociendo la influencia de las experiencias tempranas en la organización de la personalidad y en las formas de establecer contacto con el mundo.",
          "Una de las particularidades de este enfoque es la valoración de los recursos internos y de las potencialidades de cada persona, ampliando la mirada clínica más allá de los conflictos, las dificultades y los síntomas.",
          "A través de la escucha, la percepción corporal, la respiración y el movimiento, el trabajo terapéutico busca favorecer la integración de las diferentes dimensiones de la experiencia humana, respetando la singularidad de cada trayectoria.",
          "La Biosíntesis favorece la profundización del contacto consigo mismo, el desarrollo de los recursos internos y la ampliación de la capacidad de responder creativamente a los desafíos de la existencia.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "Su mirada hacia las potencialidades humanas favorece formas más armoniosas, espontáneas y significativas de sentir, pensar, actuar y estar en el mundo.",
      },
      {
        name: "Somatic Experiencing® — Experiencia Somática",
        paragraphs: [
          "Desarrollada por Peter Levine, la Experiencia Somática es un enfoque orientado a la comprensión y al trabajo con los efectos del trauma, del estrés y de las respuestas de supervivencia del sistema nervioso.",
          "Las experiencias difíciles, amenazantes o emocionalmente intensas pueden producir repercusiones que persisten incluso cuando la situación que las originó ya pasó. Estas repercusiones pueden manifestarse como ansiedad, hipervigilancia, tensión corporal, dificultad para relajarse, sensación de inseguridad o desconexión.",
          "La Experiencia Somática propone un trabajo gradual y cuidadoso con las sensaciones corporales, reconociendo las respuestas fisiológicas del organismo y valorando sus recursos internos y su capacidad de autorregulación y recuperación.",
          "El proceso respeta el ritmo y los límites de cada persona, sin exigir que las experiencias traumáticas sean revividas de manera intensa.",
          "El trabajo terapéutico busca ampliar la capacidad de regulación del sistema nervioso, favorecer la sensación de seguridad y desarrollar mayor flexibilidad ante las situaciones de estrés.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "A medida que se amplían los recursos de autorregulación, se abren nuevas posibilidades de experimentar tranquilidad, presencia, conexión, placer y disponibilidad para la vida.",
      },
    ],
  },

  uniqueness: {
    title: "La singularidad de cada proceso terapéutico",
    // Frase em itálico abaixo do título (pedido dela em 04/12/2026)
    quote: "Cada persona es única. Su camino terapéutico también.",
    paragraphs: [
      "La riqueza de estas diferentes perspectivas está en la posibilidad de comprender la experiencia humana en su complejidad, reconociendo que tanto el sufrimiento como las potencialidades de cada persona se expresan en múltiples dimensiones.",
      "Más que aplicar técnicas, se trata de poner la amplitud de ese conocimiento al servicio de una escucha singular, atenta y sensible.",
      "Cada proceso terapéutico es único y se construye en la relación entre terapeuta y paciente, en un espacio de acogida, confianza, respeto y elaboración.",
      "Las intervenciones clínicas se eligen con cuidado, considerando las necesidades, los recursos, el ritmo y el momento de vida de cada persona.",
    ],
  },

  beyond: {
    title: "Más allá del sufrimiento: una vida con más vitalidad y sentido",
    paragraphs: [
      "Comprendo la psicoterapia como un espacio no solo de elaboración de las experiencias dolorosas, sino también de transformación, desarrollo y expansión de las posibilidades de vivir.",
      "Mi trabajo busca favorecer la comprensión de la propia historia, la flexibilización de patrones emocionales y relacionales, la capacidad de experimentar placer y alegría, establecer vínculos auténticos y tomar decisiones más conectadas con los propios deseos y necesidades.",
      "A lo largo del proceso terapéutico, se hace posible reconocer formas de protección que, aunque hayan sido necesarias en determinados momentos de la vida, pueden restringir nuestra libertad, creatividad y vitalidad.",
      "La propuesta no es construir una vida sin dificultades, sino desarrollar recursos para atravesarlas sin perder la capacidad de sentir, desear, crear, amar y disfrutar de la existencia.",
      "Se trata de ampliar las posibilidades de vivir, cultivar mayor libertad emocional y desarrollar una relación más sensible, integrada y auténtica consigo mismo, con los demás y con el mundo.",
    ],
    highlight:
      "Más que aliviar el sufrimiento, mi trabajo busca favorecer una vida vivida con mayor presencia, autonomía, ligereza, vitalidad, placer y sentido.",
  },

  topics: {
    title: "¿Cuándo buscar psicoterapia?",
    intro: [
      "No siempre es necesario estar sufriendo para iniciar un proceso terapéutico.",
      "La psicoterapia también puede nacer del deseo de conocerse más profundamente, comprender patrones que se repiten, transformar relaciones y ampliar las posibilidades de vivir con más autenticidad, libertad, ligereza y vitalidad.",
      "Mi trabajo acoge diferentes momentos de la vida y necesidades emocionales, respetando la singularidad, la historia y el ritmo de cada persona.",
    ],
    listLead: "Entre las cuestiones que pueden trabajarse, están:",
    items: [
      "Ansiedad, miedos y crisis de pánico",
      "Depresión, angustia y sensación de vacío",
      "Estrés, traumas y experiencias adversas",
      "Dificultades en las relaciones afectivas y familiares",
      "Separaciones y conflictos de pareja",
      "Cuestiones relacionadas con la crianza y la relación con los hijos",
      "Compulsiones y comportamientos repetitivos",
      "Autoestima y dificultades de regulación emocional",
      "Duelo y pérdidas",
      "Crisis y transiciones de vida",
      "Autoconocimiento y desarrollo personal",
    ],
    highlight:
      "La psicoterapia no se limita a la elaboración del sufrimiento. Es también un camino de ampliación de la capacidad de sentir, crear, amar y vivir.",
  },

  locations: {
    title: "Espacio de atención",
    intro:
      "Realizo atenciones presenciales en mis consultorios en Leblon y en Copacabana, en Río de Janeiro, y también en la modalidad online, para personas que residen en Brasil o en el exterior.",
    intro2:
      "En ambas modalidades, ofrezco un espacio de acogida, privacidad y escucha cuidadosa, respetando la singularidad y las necesidades de cada persona.",
    items: [
      { ...pt.locations.items[0] },
      { ...pt.locations.items[1] },
      {
        name: "Atención online",
        address: "Sesiones por videollamada, en portugués y español.",
        detail: "",
        map: "",
      },
    ],
    infoTitle: "Información y cita",
    info: [
      "Las atenciones se realizan previa cita. Para información sobre disponibilidad, honorarios y formas de pago, comunícate por WhatsApp.",
    ],
  },

  mapSection: {
    title: "Espacios de atención",
    intro:
      "Ambientes cuidadosamente concebidos para brindar acogida, comodidad, privacidad y seguridad, favoreciendo la construcción del vínculo terapéutico y el encuentro consigo mismo.",
    intro2:
      "Atiendo presencialmente en dos consultorios, en Leblon y Copacabana, en Río de Janeiro, además de la atención online, que permite la continuidad del proceso terapéutico independientemente de la ubicación geográfica.",
    places: pt.mapSection.places,
    online: {
      "name": "Online",
      "title": "Atención online",
      "text": "Sesiones por videollamada para personas que residen en Brasil y en el exterior, preservando la calidad de la escucha, el vínculo, la privacidad y el secreto profesional."
    },
  },

  training: {
    title: "Formación y trayectoria profesional",
    intro: [
      "Mi trayectoria profesional está marcada por el compromiso con la formación continua, la profundización clínica y el diálogo entre diferentes perspectivas psicoterapéuticas.",
      "A lo largo de casi tres décadas de experiencia clínica, construí una formación sólida e integrativa, reuniendo especializaciones y certificaciones nacionales e internacionales.",
      "La articulación entre psicoanálisis y psicoterapias corporales amplía mi comprensión de la complejidad humana y fundamenta mi labor como psicóloga, psicoanalista, psicoterapeuta corporal, docente y supervisora clínica.",
    ],
    highlights: [
      { value: "30", label: "Casi tres décadas de experiencia clínica" },
      { value: "4", label: "Enfoques psicoterapéuticos integrados" },
      { value: "globe", label: "Formación y actuación internacional" },
    ],
    categories: [
      {
        label: "Formación académica y especializaciones",
        summary:
          "Una trayectoria de formación continua que integra Psicología, Psicoanálisis y Psicoterapias Corporales, ampliando la comprensión de la complejidad de la experiencia humana.",
        items: [
          {
            title: "Posgrado en Formación de Supervisores en Terapia Bioenergética",
            where: "IABSP",
            years: "2019–2021",
          },
          {
            title: "Posgrado en Teoría y Práctica Psicoanalítica",
            where: "CEPCOP · Universidade Santa Úrsula",
            years: "2003–2004",
          },
          { title: "Licenciatura en Psicología", where: "Universidade Santa Úrsula · Río de Janeiro", years: "1995–1999" },
        ] as TimelineItem[],
      },
      {
        label: "Certificaciones internacionales",
        summary:
          "Certificaciones internacionales en Análisis Bioenergético y Somatic Experiencing®, asociadas a instituciones de referencia en Suiza y Estados Unidos.",
        items: [
          { title: "Somatic Experiencing® Practitioner — SEP", where: "Experiencia Somática", years: "2023–2024" },
          {
            title: "Biosíntesis",
            where: "Instituto Brasileiro de Biossíntese, vinculado al International Institute for Biosynthesis – Suiza",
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
        label: "Docencia, supervisión y actuación internacional",
        summary:
          "Una trayectoria dedicada también a la formación de psicoterapeutas, a la supervisión clínica, a la coordinación de programas de educación continua y a la participación en equipos de formación nacionales e internacionales.",
        items: [
          {
            title: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "2021 – actualidad",
            lines: [
              "Supervisora clínica.",
              "Coordinadora de Educación Continua (Continuing Education).",
              "Coordinadora de la Formación de Supervisores en Análisis Bioenergético.",
            ],
          },
          {
            title: "Universidade Federal do Rio de Janeiro (UFRJ)",
            years: "2012–2025",
            lines: [
              "Supervisora clínica.",
              "Cofundadora del programa de atención psicológica del Departamento de Farmacia.",
              "Supervisión de profesionales y acompañamiento de casos clínicos.",
            ],
          },
          {
            title: "Universidade Santa Úrsula (USU)",
            years: "2003–2008",
            lines: [
              "Profesora y supervisora de enseñanza de Psicología.",
              "Orientadora de trabajos académicos.",
              "Participación en tribunales de monografías.",
            ],
          },
          {
            title: "Somatic Experiencing® – Formación de profesionales",
            lines: [
              "Asistente en formaciones profesionales de Somatic Experiencing®.",
              "Actuación en equipos de formación en São Paulo, Vitória, Belo Horizonte, Salvador y Brasilia.",
              "Acompañamiento de prácticas experienciales e integración de los conocimientos teóricos con la práctica clínica.",
            ],
          },
          {
            title: "Supervisión clínica y formación profesional",
            lines: [
              "Supervisión clínica en Psicoanálisis y Análisis Bioenergético.",
              "Docencia, charlas y actividades de formación profesional.",
              "Formación de supervisores y acompañamiento del desarrollo clínico de terapeutas.",
            ],
          },
          {
            title: "Actuación internacional",
            lines: [
              "España – Barcelona: asistencia en formación de Somatic Experiencing®.",
              "Perú – Lima: asistencia en formaciones de Somatic Experiencing® (programada para agosto de 2027).",
            ],
          },
        ] as TimelineItem[],
      },
    ],
  },

  faq: {
    "title": "Preguntas frecuentes",
    "intro": "Iniciar un proceso terapéutico puede despertar dudas. Aquí aclaro algunas cuestiones que pueden ayudarte a dar ese primer paso.",
    "items": [
      {
        "q": "¿Cómo saber si la psicoterapia es indicada para mí?",
        "a": [
          "La psicoterapia es indicada tanto para quien atraviesa momentos de sufrimiento emocional, ansiedad, dificultades en las relaciones, pérdidas o transiciones importantes de la vida, como para quien desea ampliar el autoconocimiento y desarrollar una relación más sana consigo mismo y con los demás.",
          "El sufrimiento psíquico no siempre se expresa mediante palabras o emociones claramente identificables. Muchas veces se manifiesta también en el cuerpo, con tensiones musculares, dolores recurrentes, alteraciones del sueño, cansancio persistente, dificultades respiratorias o molestias digestivas. Estos síntomas pueden estar relacionados con experiencias emocionales, situaciones de estrés y dificultades de autorregulación, sin que ello excluya la importancia de la evaluación médica."
        ]
      },
      {
        "q": "¿Cómo es la primera sesión?",
        "a": [
          "El primer encuentro es un espacio de escucha y acogida, en el que podemos conversar sobre lo que motivó tu búsqueda de psicoterapia, conocer un poco de tu historia y comprender tus necesidades en este momento de la vida.",
          "Es también una oportunidad para conocer mi forma de trabajar, aclarar dudas y percibir cómo te sientes en ese encuentro. La construcción de un vínculo de confianza es parte fundamental del proceso terapéutico."
        ]
      },
      {
        "q": "¿Cómo funciona la integración entre el Psicoanálisis y los enfoques corporales?",
        "a": [
          "La psicoterapia corporal parte de la comprensión de que cuerpo y psiquismo son dimensiones inseparables de la experiencia humana. Nuestras historias, emociones y relaciones se expresan no solo mediante las palabras, sino también en la respiración, la postura, las tensiones musculares y las sensaciones corporales.",
          "En mi práctica clínica integro la escucha psicoanalítica con los recursos del Análisis Bioenergético, la Biosíntesis y Somatic Experiencing®, ampliando las posibilidades de comprensión y elaboración de las experiencias emocionales.",
          "Esta integración favorece el desarrollo de la conciencia corporal, de la capacidad de autorregulación y de una relación más espontánea, creativa y vital con la vida. Todo el trabajo respeta los límites, el ritmo y la singularidad de cada persona."
        ]
      },
      {
        "q": "¿Es posible hacer psicoterapia online?",
        "a": [
          "Sí. Además de la atención presencial en los consultorios de Leblon y Copacabana, atiendo online a personas que residen en Brasil y en el exterior, observadas las condiciones profesionales aplicables.",
          "La atención online permite la continuidad del proceso terapéutico independientemente de la distancia geográfica, preservando la calidad de la escucha, el vínculo, la privacidad y el secreto profesional."
        ]
      },
      {
        "q": "¿A quién se dirige la atención?",
        "a": [
          "Mi trabajo clínico se dirige principalmente a jóvenes y adultos que atraviesan momentos de sufrimiento emocional, crisis, pérdidas, separaciones, conflictos familiares y de pareja, dificultades en las relaciones o transiciones importantes de la vida.",
          "Atiendo también a personas que, aun sin vivir una crisis específica, desean profundizar el autoconocimiento, comprender sus patrones emocionales y relacionales, ampliar sus recursos internos y construir una vida más auténtica, ligera y vibrante.",
          "La psicoterapia no necesita empezar solo cuando algo no va bien. Puede ser también un camino de maduración, crecimiento personal y ampliación de las posibilidades de vivir."
        ]
      },
      {
        "q": "¿Con qué frecuencia son las sesiones?",
        "a": [
          "En general, las sesiones son semanales, lo que favorece la continuidad del proceso terapéutico, la profundización de las cuestiones trabajadas y la construcción del vínculo.",
          "La frecuencia, sin embargo, puede variar según las necesidades individuales, el momento de vida y las particularidades de cada proceso. Se define en conjunto, respetando la singularidad de cada persona y sus demandas clínicas."
        ]
      },
      {
        "q": "¿Cómo funcionan las citas y los honorarios?",
        "a": [
          "La atención es con cita previa, en horarios acordados individualmente. La frecuencia de las sesiones se define considerando las necesidades de cada persona y las particularidades de su proceso terapéutico.",
          "La información sobre horarios disponibles, honorarios y formas de pago se ofrece en el contacto inicial, por WhatsApp."
        ]
      },
      {
        "q": "¿Ofreces supervisión clínica para profesionales?",
        "a": [
          "Sí. Realizo supervisión clínica individual para psicólogos y psicoterapeutas, tanto en formación como para profesionales con experiencia que desean profundizar y ampliar su práctica clínica.",
          "Mi propuesta de supervisión integra la reflexión teórica, la comprensión de los procesos psíquicos y corporales, la discusión de casos clínicos y la atención a la relación terapéutica.",
          "Busco ofrecer un espacio de diálogo, intercambio y desarrollo profesional que favorezca la construcción de un pensamiento clínico propio, consistente, sensible y creativo."
        ]
      }
    ]
  },

  cta: {
    "title": "Un primer paso hacia ti mismo",
    "paragraphs": [
      "Iniciar un proceso psicoterapéutico es abrir espacio para nuevas posibilidades de sentir, pensar, actuar y relacionarse.",
      "Un camino de reconexión consigo mismo, de transformación y de construcción de una vida con más libertad, ligereza y vitalidad.",
      "Ponte en contacto para aclarar tus dudas y agendar tu primera sesión."
    ],
    "places": "Atención presencial en Leblon y Copacabana, en Río de Janeiro, y atención online."
  },

  emergency: {
    title: "En situaciones de urgencia",
    emotional: "Apoyo emocional: el CVV atiende las 24 horas por teléfono al 188, con llamada gratuita (en Brasil).",
    urgent: "Emergencias médicas o riesgo inmediato para la vida: llama al SAMU, 192 (en Brasil).",
  },

  ui: {
    htmlLang: "es",
    mapHl: "es",
    pageTitle: "Danielle Tavares Siqueira | Psicóloga y Psicoanalista en Leblon y Copacabana, Río de Janeiro",
    pageDescription:
      "Psicóloga, psicoanalista y psicoterapeuta corporal, con casi 30 años de experiencia clínica. Atención presencial en Leblon y Copacabana (Río de Janeiro) y online. CRP 05/26048.",
    language: "Idioma",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    navLabel: "Principal",
    summaryLabel: "Resumen",
    whatsappFloat: "Escribir por WhatsApp",
    seeOnMap: "Ver en el mapa",
    mapOf: "Mapa del consultorio en",
    facadeAlt: "Fachada del edificio del consultorio en Leblon, Río de Janeiro",
    tabsOffices: "Consultorios",
    tabsTraining: "Formación",
    tabsApproaches: "Enfoques",
    placesLine: "Leblon · Copacabana · Online",
    whatsappWord: "WhatsApp",
    doctoraliaProfile: "Perfil en Doctoralia",
    directions: "Cómo llegar",
    showMap: "Ver mapa",
    hideMap: "Ocultar mapa",
    mapNotice: "El mapa lo carga Google, que puede usar cookies.",
    details: "Ver detalles",
    hideDetails: "Ocultar detalles",
    contact: "Contacto",
    instagram: "Instagram",
    privacy: "Política de Privacidad",
    backHome: "Volver al sitio",
  },
};
