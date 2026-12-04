// Versión en español de todos los textos del sitio. Misma forma que `pt` en clinic.ts.
// Revisar con ella: la traducción fue hecha a partir del texto en portugués.
import { pt, type Content, type TimelineItem } from "./clinic";

export const es: Content = {
  clinic: {
    ...pt.clinic,
    title: "Psicóloga, psicoanalista y psicoterapeuta corporal",
    whatsappMessage: "¡Hola, Danielle! Vi tu sitio web y me gustaría agendar una consulta.",
    cta: "Agenda tu consulta",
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
      },
      {
        name: "Análisis Bioenergético",
        paragraphs: [
          "Desarrollado por Alexander Lowen, el Análisis Bioenergético es un enfoque psicoterapéutico que comprende cuerpo y psiquismo como dimensiones indisociables de la experiencia humana.",
          "Nuestra historia emocional también se expresa en el cuerpo, en la respiración, en la postura, en las tensiones musculares, en los movimientos y en la manera en que establecemos contacto con nosotros mismos y con los demás.",
          "A lo largo de la vida desarrollamos formas de protección y adaptación que, aunque hayan sido importantes en determinados momentos, pueden limitar nuestra espontaneidad, nuestra expresión emocional y nuestra vitalidad.",
          "La integración de la elaboración verbal con la percepción corporal, la respiración y el movimiento posibilita ampliar la conciencia de sí, comprender patrones defensivos y experimentar nuevas posibilidades de expresión emocional y de relación.",
          "El Análisis Bioenergético valora la capacidad de sentir placer, experimentar alegría, expresar sentimientos y establecer un contacto más vivo y genuino con el propio cuerpo.",
          "El trabajo terapéutico busca favorecer la vitalidad, la libertad emocional, la autonomía y la posibilidad de vivir de manera más vibrante, integrada y placentera.",
        ],
      },
      {
        name: "Biosíntesis",
        paragraphs: [
          "Desarrollada por David Boadella, la Biosíntesis es un enfoque psicoterapéutico corporal que integra las dimensiones del sentir, del pensar y del actuar, considerando los procesos de desarrollo humano desde sus orígenes.",
          "Su comprensión de la experiencia humana contempla la interacción entre los procesos corporales, emocionales y psíquicos, reconociendo la influencia de las experiencias tempranas en la organización de la personalidad y en las formas de establecer contacto con el mundo.",
          "Una de las particularidades de este enfoque es la valoración de los recursos internos, de las potencialidades y de las posibilidades de desarrollo de cada persona, sin restringir la mirada clínica a los conflictos, a las dificultades o a los síntomas.",
          "A través de la escucha, de la percepción corporal, de la respiración y del movimiento, el trabajo terapéutico busca favorecer la integración de las diferentes dimensiones de la experiencia humana, respetando la singularidad de cada trayectoria.",
          "La Biosíntesis posibilita profundizar el contacto consigo mismo, reconocer y desarrollar recursos internos y ampliar la capacidad de responder creativamente a los desafíos de la existencia.",
          "Su mirada hacia las potencialidades humanas favorece la construcción de formas más armoniosas, espontáneas y significativas de sentir, actuar y estar en el mundo.",
        ],
      },
      {
        name: "Somatic Experiencing® — Experiencia Somática",
        paragraphs: [
          "Desarrollada por Peter Levine, la Experiencia Somática es un enfoque orientado a la comprensión y al trabajo con los efectos del trauma, del estrés y de las respuestas de supervivencia del sistema nervioso.",
          "Las experiencias difíciles, amenazantes o emocionalmente intensas pueden producir repercusiones que persisten incluso cuando la situación que las originó ya pasó. Estas repercusiones pueden manifestarse como ansiedad, hipervigilancia, tensión corporal, dificultad para relajarse, sensación de inseguridad o desconexión.",
          "La Experiencia Somática propone un trabajo gradual y cuidadoso con las sensaciones corporales, reconociendo las respuestas fisiológicas del organismo y valorando su capacidad de autorregulación.",
          "El proceso respeta el ritmo y los límites de cada persona, sin exigir que las experiencias traumáticas sean revividas de manera intensa.",
          "El trabajo busca ampliar la capacidad de regulación del sistema nervioso, favorecer la sensación de seguridad y desarrollar mayor flexibilidad ante las situaciones de estrés.",
          "A medida que se amplían los recursos de autorregulación, pueden surgir nuevas posibilidades de experimentar tranquilidad, presencia, conexión, placer y disponibilidad para la vida.",
        ],
      },
    ],
  },

  uniqueness: {
    title: "La singularidad de cada proceso terapéutico",
    paragraphs: [
      "La riqueza de estas diferentes perspectivas está en la posibilidad de comprender la experiencia humana en su complejidad, reconociendo que tanto el sufrimiento como las potencialidades de cada persona se expresan de múltiples formas y en diferentes dimensiones.",
      "No se trata de aplicar un conjunto predeterminado de técnicas, sino de poner la amplitud de ese conocimiento al servicio de una escucha singular, atenta y sensible.",
      "Cada proceso terapéutico es único y se construye en la relación entre terapeuta y paciente, en un espacio de acogida, confianza, respeto y elaboración.",
      "La elección de las intervenciones clínicas se realiza de manera cuidadosa, considerando las necesidades, los recursos y el momento de vida de cada persona.",
    ],
  },

  beyond: {
    title: "Más allá del sufrimiento: una vida con más vitalidad y sentido",
    paragraphs: [
      "Comprendo la psicoterapia como un espacio no solo de elaboración de las experiencias dolorosas, sino también de transformación, desarrollo y expansión de las posibilidades de vivir.",
      "Mi trabajo busca favorecer la comprensión de la propia historia, la flexibilización de patrones emocionales y relacionales y la ampliación de la capacidad de sentir placer, experimentar alegría, establecer vínculos auténticos y tomar decisiones más conectadas con los propios deseos y necesidades.",
      "A lo largo del proceso terapéutico, se hace posible reconocer formas de protección que, aunque hayan sido necesarias en determinados momentos de la vida, pueden restringir nuestra libertad, nuestra creatividad y nuestra vitalidad.",
      "La propuesta no es construir una vida sin dificultades, sino desarrollar recursos para atravesarlas sin perder la capacidad de sentir, desear, crear, amar y disfrutar de la existencia.",
      "Se trata de ampliar las posibilidades de vivir, cultivar mayor libertad emocional y desarrollar una relación más sensible, integrada y auténtica consigo mismo, con los demás y con el mundo.",
    ],
    highlight:
      "Más que aliviar el sufrimiento, mi trabajo busca favorecer la construcción de una vida más plena y vibrante, vivida con mayor presencia, libertad, ligereza, placer y sentido.",
  },

  topics: {
    title: "¿Cuándo buscar psicoterapia?",
    intro: [
      "No siempre es necesario estar sufriendo para iniciar un proceso terapéutico. La psicoterapia también puede nacer del deseo de conocerse mejor, comprender patrones que se repiten, transformar relaciones y construir una vida más auténtica, ligera y vibrante.",
      "Mi trabajo acoge diferentes momentos de la vida y necesidades emocionales, respetando la singularidad y el ritmo de cada persona.",
    ],
    listLead: "Entre las cuestiones que pueden trabajarse, están:",
    items: [
      "Ansiedad, miedos y crisis de pánico",
      "Depresión, angustia y sensación de vacío",
      "Estrés, traumas y experiencias adversas",
      "Dificultades en las relaciones afectivas y familiares",
      "Separaciones y conflictos de pareja",
      "Cuestiones relacionadas con la crianza y la relación con los hijos",
      "Compulsiones",
      "Duelo y pérdidas",
      "Autoestima e inestabilidad emocional",
      "Transiciones de vida",
    ],
  },

  locations: {
    title: "Consultorios y modalidades de atención",
    intro:
      "Ofrezco atención psicoterapéutica presencial en Río de Janeiro y online, en un ambiente de acogida, privacidad y escucha cuidadosa, respetando la singularidad de cada persona.",
    items: [
      { ...pt.locations.items[0], address: "Rua Jerônimo Monteiro, 73 – sala 102", detail: "Leblon, Río de Janeiro – RJ" },
      {
        ...pt.locations.items[1],
        address: "Avenida Nossa Senhora de Copacabana, 613 – sala 505",
        detail: "Copacabana, Río de Janeiro – RJ",
      },
      {
        name: "Atención online",
        address: "Sesiones por videollamada, en portugués y español,",
        detail: "para personas que residen en Brasil o en el exterior.",
        map: "",
      },
    ],
    infoTitle: "Información sobre la atención",
    info: [
      "Atención particular, previa cita.",
      "Para información sobre horarios, honorarios y formas de pago, comunícate por WhatsApp.",
    ],
  },

  mapSection: {
    title: "Espacios de atención",
    intro:
      "Ambientes cuidadosamente preparados para ofrecer acogida, comodidad, privacidad y seguridad al proceso terapéutico.",
    locate: "Conoce la ubicación de los consultorios y encuentra la opción más conveniente para ti.",
    online: "También realizo atención online.",
    places: pt.mapSection.places,
  },

  training: {
    title: "Formación y certificaciones profesionales",
    intro: [
      "Mi trayectoria profesional está marcada por la inversión continua en formación, profundización clínica e interlocución con diferentes enfoques psicoterapéuticos.",
      "A lo largo de casi tres décadas de experiencia clínica, construí una formación sólida e integrativa, con especializaciones y certificaciones nacionales e internacionales que amplían mi comprensión de la complejidad humana y enriquecen mi práctica como psicóloga, psicoanalista, psicoterapeuta corporal, docente y supervisora clínica.",
    ],
    categories: [
      {
        label: "Formación académica y especializaciones",
        items: [
          {
            title: "Posgrado en Biosíntesis",
            where: "Instituto Brasileiro de Biossíntese, vinculado al International Institute for Biosynthesis, Suiza",
            years: "2020 a 2022",
          },
          {
            title: "Posgrado en Formación de Supervisores en Terapia Bioenergética",
            where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "2019 a 2021",
          },
          {
            title: "Posgrado en Teoría y Práctica Psicoanalítica",
            where: "CEPCOP, Universidade Santa Úrsula",
            years: "2003 a 2004",
          },
          {
            title: "Licenciatura en Psicología",
            where: "Universidade Santa Úrsula, Río de Janeiro",
            years: "1995 a 1999",
          },
        ] as TimelineItem[],
      },
      {
        label: "Certificaciones internacionales",
        items: [
          {
            title: "Somatic Experiencing® Practitioner (SEP)",
            where: "Associação Brasileira de Trauma (ABT), vinculada a Somatic Experiencing International, Estados Unidos",
            years: "2023 a 2024",
          },
          {
            title: "Certified Bioenergetic Therapist (CBT)",
            where: "International Institute for Bioenergetic Analysis (IIBA), Suiza",
            years: "2009 a 2014",
          },
        ] as TimelineItem[],
      },
      {
        label: "Docencia, supervisión y actuación en formaciones profesionales en Brasil y en el exterior",
        items: [
          {
            title: "Supervisora clínica y coordinadora de Educación Continua y Formación de Supervisores",
            where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "Desde 2021",
          },
          {
            title: "Asistente en formaciones de Somatic Experiencing®",
            where: "Grupos en São Paulo, Vitória, Belo Horizonte, Salvador y Brasilia",
          },
          {
            title: "Psicóloga y supervisora clínica, una de las fundadoras del programa de atención psicológica",
            where: "Departamento de Farmacia de la UFRJ",
            years: "2012 a 2025",
          },
          {
            title: "Profesora y supervisora de enseñanza de Psicología",
            where: "Universidade Santa Úrsula, con orientación de monografías y participación en tribunales",
            years: "2003 a 2008",
          },
          {
            title: "Profesora en cursos preparatorios para oposiciones públicas",
            where: "PSIU (2005 a 2009) y SPIO (2002 a 2005)",
          },
          {
            title: "Charlas y actividades de formación profesional",
            where: "Participación en el foro del Círculo Psicanalítico do Rio de Janeiro (CPRJ)",
          },
        ] as TimelineItem[],
      },
    ],
  },

  faq: {
    title: "Preguntas frecuentes",
    intro: "Las dudas más comunes antes de la primera conversación.",
    items: [
      {
        q: "¿Cómo es la primera conversación?",
        a: "Me escribes por WhatsApp y acordamos un horario. En la primera sesión conversamos sobre lo que te trajo y cómo la terapia puede ayudarte. No hay ningún compromiso de continuar.",
      },
      {
        q: "¿La terapia puede ser online?",
        a: "Sí. Atiendo por videollamada, con el mismo cuidado y confidencialidad del consultorio, en portugués y español. Basta un lugar reservado y una buena conexión.",
      },
      {
        q: "¿Cómo funcionan los horarios y los honorarios?",
        a: "La atención es particular, previa cita. Para información sobre horarios, honorarios y formas de pago, comunícate por WhatsApp.",
      },
      {
        q: "¿Qué es la psicoterapia corporal?",
        a: "Es una psicoterapia que, además de la conversación, presta atención al cuerpo: respiración, tensiones, postura y sensaciones. Se incorpora según tu proceso, sin exigir habilidad física.",
      },
      {
        q: "¿A quiénes atiendes?",
        a: "Niños, adolescentes y adultos, en psicoterapia individual, en portugués o español. También realizo orientación a padres y acompaño cuestiones familiares y relacionales.",
      },
      {
        q: "¿Haces supervisión clínica?",
        a: "Sí. Superviso a psicólogos y terapeutas, en formación y en práctica, en Psicoanálisis y Análisis Bioenergético. Para coordinarlo, escríbeme por WhatsApp.",
      },
    ],
  },

  cta: {
    title: "Un primer paso hacia ti mismo",
    paragraphs: [
      "Iniciar un proceso psicoterapéutico es abrir espacio para nuevas posibilidades de vivir, sentir y relacionarse.",
      "Ponte en contacto para aclarar tus dudas y agendar tu primera sesión.",
    ],
    places: "Atención presencial en Leblon y Copacabana, en Río de Janeiro, y online.",
  },

  emergency: {
    title: "En caso de necesidad",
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
    openMaps: "Abrir en Google Maps",
    mapOf: "Mapa del consultorio en",
    facadeAlt: "Fachada del edificio del consultorio en Leblon, Río de Janeiro",
    tabsOffices: "Consultorios",
    tabsTraining: "Formación",
    tabsApproaches: "Enfoques",
    placesLine: "Leblon · Copacabana · Online",
    whatsappWord: "WhatsApp",
    doctoraliaProfile: "Perfil en Doctoralia",
  },
};
