// English version of all site texts. Same shape as `pt` in clinic.ts.
// To be reviewed with her: translated from the Portuguese text.
import { pt, type Content, type TimelineItem } from "./clinic";

export const en: Content = {
  clinic: {
    ...pt.clinic,
    title: "Psychologist, psychoanalyst and body psychotherapist",
    whatsappMessage: "Hello, Danielle! I saw your website and would like to schedule an appointment.",
    cta: "Book your appointment",
  },

  nav: [
    { href: "#sobre", label: "About" },
    { href: "#abordagem", label: "Approach" },
    { href: "#atendimento", label: "Offices" },
    { href: "#formacao", label: "Training" },
    { href: "#duvidas", label: "FAQ" },
  ],

  hero: {
    label: "Danielle Tavares Siqueira",
    titleStart: "A space for listening, transformation and integration ",
    titleEm: "between body and mind.",
    text: "Psychologist, psychoanalyst and body psychotherapist, with almost 30 years of clinical experience.",
    text2:
      "An integrative approach that supports self-knowledge, emotional transformation and the building of a lighter, fuller and more vibrant life.",
    places: "In-person sessions in Leblon and Copacabana · Online sessions",
  },

  trust: [
    { title: "Since 1997", text: "Continuously training and refining professional practice." },
    {
      title: "Integrative approach",
      text: "Integration of psychoanalysis, body psychotherapy and nervous system regulation.",
    },
    { title: "Individual care", text: "Care that respects each person's history, pace and uniqueness." },
  ],

  about: {
    title: "About me",
    paragraphs: [
      "I am a psychologist, psychoanalyst and body psychotherapist, with almost 30 years of clinical experience.",
      "My work integrates Psychoanalysis, Bioenergetic Analysis, Biosynthesis and Somatic Experiencing®, approaches that, in their complementarity, allow a broader and deeper understanding of the human being, considering the psychic, emotional, bodily and relational dimensions.",
      "I see children, adolescents and adults, in person in Leblon and Copacabana, and also online.",
      "I also work as a teacher, clinical supervisor and assistant in professional training programs in Brazil and abroad, combining experience, sensitivity and clinical rigor with respect for each person's uniqueness.",
    ],
  },

  approach: {
    title: "My clinical approach",
    subtitle: "A broader view of human experience",
    quote:
      "Psychotherapy is not limited to working through suffering. It can also open paths to a lighter, more vibrant and more meaningful life.",
    intro: [
      "Throughout my professional career, studying different psychotherapeutic approaches in depth has broadened my understanding of how people function and of the many dimensions that make up our experience.",
      "Bringing together Psychoanalysis, Bioenergetic Analysis, Biosynthesis and Somatic Experience allows a more comprehensive clinical view, one that takes into account life history, unconscious processes, emotional bonds, bodily expressions and the functioning of the nervous system.",
      "This plurality of perspectives enriches my listening, widens my possibilities for clinical understanding and intervention, and allows me to welcome human complexity in all its dimensions, without reducing it to a single theoretical framework.",
      "More than integrating different approaches, it is about recognizing each person's uniqueness and building a therapeutic path that respects their history, pace, resources and needs.",
      "I believe the therapeutic process is not limited to understanding and working through suffering. It can also open paths to a lighter, more vibrant, spontaneous and meaningful life.",
    ],
    closing: "It is from this broad, sensitive and integrated view that I conduct my clinical work.",
    perspectives: [
      {
        name: "Psychoanalysis",
        paragraphs: [
          "Psychoanalysis, in the Winnicottian tradition, is the foundation of my clinical practice. It starts from the understanding that our emotional and relational experiences, from the very first moments of life, shape how we see ourselves, form bonds and face the challenges of existence.",
          "Through careful listening and a therapeutic relationship that fosters trust and safety, it becomes possible to recognize conflicts, understand patterns that repeat, and work through emotional experiences that do not always find words.",
          "The Winnicottian perspective values the importance of the environment, of affective relationships and of the conditions that support emotional development and the constitution of a sense of self.",
          "In this context, emotional health is not just the absence of symptoms, but also the capacity to live creatively, to form meaningful relationships and to experience existence as something worth living.",
          "The therapeutic process seeks to foster emotional maturity, spontaneity, autonomy and the possibility of living more authentically, in closer contact with oneself, with one's feelings, desires and needs.",
        ],
      },
      {
        name: "Bioenergetic Analysis",
        paragraphs: [
          "Developed by Alexander Lowen, Bioenergetic Analysis is a psychotherapeutic approach that understands body and psyche as inseparable dimensions of human experience.",
          "Our emotional history is also expressed in the body: in breathing, posture, muscle tension, movement, and in the way we make contact with ourselves and with others.",
          "Throughout life we develop forms of protection and adaptation that, although important at certain times, can limit our spontaneity, our emotional expression and our vitality.",
          "Combining verbal exploration with body awareness, breathing and movement makes it possible to expand self-awareness, understand defensive patterns and experience new ways of expressing emotion and relating.",
          "Bioenergetic Analysis values the capacity to feel pleasure, to experience joy, to express feelings and to establish a more alive and genuine contact with one's own body.",
          "The therapeutic work seeks to foster vitality, emotional freedom, autonomy and the possibility of living in a more vibrant, integrated and pleasurable way.",
        ],
      },
      {
        name: "Biosynthesis",
        paragraphs: [
          "Developed by David Boadella, Biosynthesis is a body-oriented psychotherapeutic approach that integrates the dimensions of feeling, thinking and acting, considering the processes of human development from their origins.",
          "Its understanding of human experience takes into account the interaction between bodily, emotional and psychic processes, recognizing the influence of early experiences on the organization of personality and on the ways we make contact with the world.",
          "One of the distinctive features of this approach is its appreciation of each person's inner resources, potentials and possibilities for development, without limiting the clinical view to conflicts, difficulties or symptoms.",
          "Through listening, body awareness, breathing and movement, the therapeutic work seeks to foster the integration of the different dimensions of human experience, respecting the uniqueness of each path.",
          "Biosynthesis makes it possible to deepen contact with oneself, to recognize and develop inner resources, and to expand the capacity to respond creatively to the challenges of existence.",
          "Its focus on human potential supports the building of more harmonious, spontaneous and meaningful ways of feeling, acting and being in the world.",
        ],
      },
      {
        name: "Somatic Experiencing® — Somatic Experience",
        paragraphs: [
          "Developed by Peter Levine, Somatic Experience is an approach aimed at understanding and working with the effects of trauma, stress and the survival responses of the nervous system.",
          "Difficult, threatening or emotionally intense experiences can have repercussions that persist even after the situation that caused them has passed. These repercussions may show up as anxiety, hypervigilance, bodily tension, difficulty relaxing, a sense of insecurity or disconnection.",
          "Somatic Experience proposes a gradual and careful work with bodily sensations, recognizing the body's physiological responses and valuing its capacity for self-regulation.",
          "The process respects each person's pace and limits, without requiring that traumatic experiences be relived intensely.",
          "The work seeks to expand the nervous system's capacity for regulation, foster a sense of safety and develop greater flexibility in the face of stressful situations.",
          "As self-regulation resources grow, new possibilities may emerge for experiencing calm, presence, connection, pleasure and openness to life.",
        ],
      },
    ],
  },

  uniqueness: {
    title: "The uniqueness of each therapeutic process",
    paragraphs: [
      "The richness of these different perspectives lies in the possibility of understanding human experience in its complexity, recognizing that both suffering and each person's potentials are expressed in many ways and across different dimensions.",
      "It is not about applying a predetermined set of techniques, but about placing the breadth of this knowledge at the service of a unique, attentive and sensitive listening.",
      "Each therapeutic process is unique and is built in the relationship between therapist and patient, in a space of welcome, trust, respect and exploration.",
      "Clinical interventions are chosen carefully, taking into account each person's needs, resources and moment in life.",
    ],
  },

  beyond: {
    title: "Beyond suffering: a life with more vitality and meaning",
    paragraphs: [
      "I understand psychotherapy as a space not only for working through painful experiences, but also for transformation, development and the expansion of the possibilities of living.",
      "My work seeks to foster an understanding of one's own history, more flexible emotional and relational patterns, and a greater capacity to feel pleasure, experience joy, form authentic bonds and make decisions more connected to one's own desires and needs.",
      "Throughout the therapeutic process, it becomes possible to recognize forms of protection that, although necessary at certain moments of life, can restrict our freedom, our creativity and our vitality.",
      "The aim is not to build a life without difficulties, but to develop resources to go through them without losing the capacity to feel, desire, create, love and enjoy existence.",
      "It is about expanding the possibilities of living, cultivating greater emotional freedom and developing a more sensitive, integrated and authentic relationship with oneself, with others and with the world.",
    ],
    highlight:
      "More than relieving suffering, my work seeks to foster the building of a fuller, more vibrant life, lived with greater presence, freedom, lightness, pleasure and meaning.",
  },

  topics: {
    title: "When to seek psychotherapy?",
    intro: [
      "You do not always have to be suffering to begin a therapeutic process. Psychotherapy can also arise from the wish to know yourself better, understand patterns that repeat, transform relationships and build a more authentic, lighter and more vibrant life.",
      "My work welcomes different moments of life and emotional needs, respecting each person's uniqueness and pace.",
    ],
    listLead: "Among the issues that can be worked on are:",
    items: [
      "Anxiety, fears and panic attacks",
      "Depression, distress and a sense of emptiness",
      "Stress, trauma and adverse experiences",
      "Difficulties in romantic and family relationships",
      "Separations and couple conflicts",
      "Issues related to parenting and the relationship with children",
      "Compulsions",
      "Grief and loss",
      "Self-esteem and emotional instability",
      "Life transitions",
    ],
  },

  locations: {
    title: "Offices and ways of meeting",
    intro:
      "I offer psychotherapy in person in Rio de Janeiro and online, in a setting of welcome, privacy and careful listening, respecting each person's uniqueness.",
    items: [
      { ...pt.locations.items[0], address: "Rua Jerônimo Monteiro, 73 – room 102", detail: "Leblon, Rio de Janeiro – RJ" },
      {
        ...pt.locations.items[1],
        address: "Avenida Nossa Senhora de Copacabana, 613 – room 505",
        detail: "Copacabana, Rio de Janeiro – RJ",
      },
      {
        name: "Online sessions",
        address: "Video sessions, in Portuguese and Spanish,",
        detail: "for people living in Brazil or abroad.",
        map: "",
      },
    ],
    infoTitle: "About the sessions",
    info: [
      "Private practice, by appointment.",
      "For information on schedules, fees and payment methods, please contact me on WhatsApp.",
    ],
  },

  mapSection: {
    title: "Places of care",
    intro:
      "Carefully prepared spaces that offer welcome, comfort, privacy and safety to the therapeutic process.",
    locate: "See where the offices are and find the most convenient option for you.",
    online: "I also see people online.",
    places: pt.mapSection.places,
  },

  training: {
    title: "Training and professional certifications",
    intro: [
      "My professional path is marked by continuous investment in training, clinical depth and dialogue with different psychotherapeutic approaches.",
      "Over almost three decades of clinical experience, I have built a solid and integrative education, with national and international specializations and certifications that broaden my understanding of human complexity and enrich my practice as a psychologist, psychoanalyst, body psychotherapist, teacher and clinical supervisor.",
    ],
    categories: [
      {
        label: "Academic education and specializations",
        items: [
          {
            title: "Postgraduate degree in Biosynthesis",
            where: "Instituto Brasileiro de Biossíntese, affiliated with the International Institute for Biosynthesis, Switzerland",
            years: "2020 to 2022",
          },
          {
            title: "Postgraduate degree in Supervisor Training in Bioenergetic Therapy",
            where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "2019 to 2021",
          },
          {
            title: "Postgraduate degree in Psychoanalytic Theory and Practice",
            where: "CEPCOP, Universidade Santa Úrsula",
            years: "2003 to 2004",
          },
          {
            title: "Bachelor's degree in Psychology",
            where: "Universidade Santa Úrsula, Rio de Janeiro",
            years: "1995 to 1999",
          },
        ] as TimelineItem[],
      },
      {
        label: "International certifications",
        items: [
          {
            title: "Somatic Experiencing® Practitioner (SEP)",
            where: "Associação Brasileira de Trauma (ABT), affiliated with Somatic Experiencing International, United States",
            years: "2023 to 2024",
          },
          {
            title: "Certified Bioenergetic Therapist (CBT)",
            where: "International Institute for Bioenergetic Analysis (IIBA), Switzerland",
            years: "2009 to 2014",
          },
        ] as TimelineItem[],
      },
      {
        label: "Teaching, supervision and work in professional training programs in Brazil and abroad",
        items: [
          {
            title: "Clinical supervisor and coordinator of Continuing Education and Supervisor Training",
            where: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "Since 2021",
          },
          {
            title: "Assistant in Somatic Experiencing® training programs",
            where: "Groups in São Paulo, Vitória, Belo Horizonte, Salvador and Brasília",
          },
          {
            title: "Psychologist and clinical supervisor, one of the founders of the psychological care program",
            where: "Pharmacy Department, UFRJ",
            years: "2012 to 2025",
          },
          {
            title: "Professor and supervisor of Psychology teaching",
            where: "Universidade Santa Úrsula, supervising theses and sitting on examination boards",
            years: "2003 to 2008",
          },
          {
            title: "Teacher in preparatory courses for public-service exams",
            where: "PSIU (2005 to 2009) and SPIO (2002 to 2005)",
          },
          {
            title: "Lectures and professional training activities",
            where: "Participation in the forum of the Círculo Psicanalítico do Rio de Janeiro (CPRJ)",
          },
        ] as TimelineItem[],
      },
    ],
  },

  faq: {
    title: "Frequently asked questions",
    intro: "The most common questions before a first conversation.",
    items: [
      {
        q: "What is the first conversation like?",
        a: "You message me on WhatsApp and we agree on a time. In the first session we talk about what brought you here and how therapy can help. There is no commitment to continue.",
      },
      {
        q: "Can therapy be online?",
        a: "Yes. I see people by video call, with the same care and confidentiality as in the office, in Portuguese and Spanish. All you need is a private place and a good connection.",
      },
      {
        q: "How do schedules and fees work?",
        a: "Sessions are private, by appointment. For information on schedules, fees and payment methods, please contact me on WhatsApp.",
      },
      {
        q: "What is body psychotherapy?",
        a: "It is a psychotherapy that, besides conversation, pays attention to the body: breathing, tension, posture and sensations. It is introduced according to your process, with no physical skill required.",
      },
      {
        q: "Who do you see?",
        a: "Children, adolescents and adults, in individual psychotherapy, in Portuguese or Spanish. I also offer parent guidance and support family and relational issues.",
      },
      {
        q: "Do you offer clinical supervision?",
        a: "Yes. I supervise psychologists and therapists, in training and in practice, in Psychoanalysis and Bioenergetic Analysis. To arrange it, message me on WhatsApp.",
      },
    ],
  },

  cta: {
    title: "A first step toward yourself",
    paragraphs: [
      "Starting a psychotherapeutic process means opening space for new possibilities of living, feeling and relating.",
      "Get in touch to clear up your questions and schedule your first session.",
    ],
    places: "In-person sessions in Leblon and Copacabana, in Rio de Janeiro, and online.",
  },

  emergency: {
    title: "If you need help now",
    emotional: "Emotional support: CVV is available 24 hours by phone at 188, free of charge (in Brazil).",
    urgent: "Medical emergencies or immediate risk to life: call SAMU, 192 (in Brazil).",
  },

  ui: {
    htmlLang: "en",
    mapHl: "en",
    pageTitle: "Danielle Tavares Siqueira | Psychologist and Psychoanalyst in Leblon and Copacabana, Rio de Janeiro",
    pageDescription:
      "Psychologist, psychoanalyst and body psychotherapist with almost 30 years of clinical experience. In-person sessions in Leblon and Copacabana (Rio de Janeiro) and online. CRP 05/26048.",
    language: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navLabel: "Main",
    summaryLabel: "Summary",
    whatsappFloat: "Message on WhatsApp",
    seeOnMap: "See on map",
    openMaps: "Open in Google Maps",
    mapOf: "Map of the office in",
    facadeAlt: "Facade of the office building in Leblon, Rio de Janeiro",
    tabsOffices: "Offices",
    tabsTraining: "Training",
    tabsApproaches: "Approaches",
    placesLine: "Leblon · Copacabana · Online",
    whatsappWord: "WhatsApp",
    doctoraliaProfile: "Doctoralia profile",
  },
};
