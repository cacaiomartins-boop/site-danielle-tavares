// English version of all site texts. Same shape as `pt` in clinic.ts.
// To be reviewed with her: translated from the Portuguese text.
import { pt, type Content, type TimelineItem } from "./clinic";

export const en: Content = {
  clinic: {
    ...pt.clinic,
    title: "Psychologist, psychoanalyst and body psychotherapist",
    whatsappMessage: "Hello, Danielle! I saw your website and would like to schedule my first session.",
    cta: "Book your first session",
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
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "It is in the possibility of being truly who we are that life gains meaning and vitality.",
      },
      {
        name: "Bioenergetic Analysis",
        paragraphs: [
          "Developed by Alexander Lowen, Bioenergetic Analysis is a psychotherapeutic approach that understands body and psyche as inseparable dimensions of human experience.",
          "Our emotional history is also expressed in the body: in breathing, posture, muscle tension, movement, and in the way we make contact with ourselves and with others.",
          "Throughout life we develop forms of protection and adaptation that, although important at certain times, can limit our spontaneity, our emotional expression and our vitality.",
          "Combining verbal exploration with body awareness, breathing and movement fosters greater self-awareness, an understanding of defensive patterns and the discovery of new possibilities for emotional expression and relationships.",
          "Bioenergetic Analysis values the capacity to feel pleasure, to experience joy, to express feelings and to establish a more alive and genuine contact with one's own body.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "The therapeutic work seeks to foster vitality, emotional freedom, autonomy and the possibility of living in a more vibrant, integrated and pleasurable way.",
      },
      {
        name: "Biosynthesis",
        paragraphs: [
          "Developed by David Boadella, Biosynthesis is a body-oriented psychotherapeutic approach that integrates the dimensions of feeling, thinking and acting, considering the processes of human development from their origins.",
          "Its understanding of human experience takes into account the interaction between bodily, emotional and psychic processes, recognizing the influence of early experiences on the organization of personality and on the ways we make contact with the world.",
          "One of the distinctive features of this approach is its appreciation of each person's inner resources and potentials, broadening the clinical view beyond conflicts, difficulties and symptoms.",
          "Through listening, body awareness, breathing and movement, the therapeutic work seeks to foster the integration of the different dimensions of human experience, respecting the uniqueness of each path.",
          "Biosynthesis fosters a deeper contact with oneself, the development of inner resources and a greater capacity to respond creatively to the challenges of existence.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "Its focus on human potential supports more harmonious, spontaneous and meaningful ways of feeling, thinking, acting and being in the world.",
      },
      {
        name: "Somatic Experiencing® — Somatic Experience",
        paragraphs: [
          "Developed by Peter Levine, Somatic Experience is an approach aimed at understanding and working with the effects of trauma, stress and the survival responses of the nervous system.",
          "Difficult, threatening or emotionally intense experiences can have repercussions that persist even after the situation that caused them has passed. These repercussions may show up as anxiety, hypervigilance, bodily tension, difficulty relaxing, a sense of insecurity or disconnection.",
          "Somatic Experience proposes a gradual and careful work with bodily sensations, recognizing the body's physiological responses and valuing its inner resources and its capacity for self-regulation and recovery.",
          "The process respects each person's pace and limits, without requiring that traumatic experiences be relived intensely.",
          "The therapeutic work seeks to expand the nervous system's capacity for regulation, foster a sense of safety and develop greater flexibility in the face of stress.",
        ],
        // Frase em destaque (pedido dela em 04/12/2026)
        highlight: "As self-regulation resources grow, new possibilities open up for experiencing calm, presence, connection, pleasure and openness to life.",
      },
    ],
  },

  uniqueness: {
    title: "The uniqueness of each therapeutic process",
    // Frase em itálico abaixo do título (pedido dela em 04/12/2026)
    quote: "Each person is unique. So is their therapeutic path.",
    paragraphs: [
      "The richness of these different perspectives lies in the possibility of understanding human experience in its complexity, recognizing that both suffering and each person's potentials are expressed in multiple dimensions.",
      "More than applying techniques, it is about placing the breadth of this knowledge at the service of a unique, attentive and sensitive listening.",
      "Each therapeutic process is unique and is built in the relationship between therapist and patient, in a space of welcome, trust, respect and exploration.",
      "Clinical interventions are carefully chosen, taking into account each person's needs, resources, pace and moment in life.",
    ],
  },

  beyond: {
    title: "Beyond suffering: a life with more vitality and meaning",
    paragraphs: [
      "I understand psychotherapy as a space not only for working through painful experiences, but also for transformation, development and the expansion of the possibilities of living.",
      "My work seeks to foster an understanding of one's own history, more flexible emotional and relational patterns, the capacity to experience pleasure and joy, form authentic bonds and make choices more connected to one's own desires and needs.",
      "Throughout the therapeutic process, it becomes possible to recognize forms of protection that, although necessary at certain moments of life, can restrict our freedom, creativity and vitality.",
      "The aim is not to build a life without difficulties, but to develop resources to go through them without losing the capacity to feel, desire, create, love and enjoy existence.",
      "It is about expanding the possibilities of living, cultivating greater emotional freedom and developing a more sensitive, integrated and authentic relationship with oneself, with others and with the world.",
    ],
    highlight:
      "More than relieving suffering, my work seeks to foster a life lived with greater presence, autonomy, lightness, vitality, pleasure and meaning.",
  },

  topics: {
    title: "When to seek psychotherapy?",
    intro: [
      "You do not always have to be suffering to begin a therapeutic process.",
      "Psychotherapy can also arise from the wish to know yourself more deeply, understand patterns that repeat, transform relationships and expand the possibilities of living with more authenticity, freedom, lightness and vitality.",
      "My work welcomes different moments of life and emotional needs, respecting each person's uniqueness, history and pace.",
    ],
    listLead: "Among the issues that can be worked on are:",
    items: [
      "Anxiety, fears and panic attacks",
      "Depression, distress and a sense of emptiness",
      "Stress, trauma and adverse experiences",
      "Difficulties in romantic and family relationships",
      "Separations and couple conflicts",
      "Issues related to parenting and the relationship with children",
      "Compulsions and repetitive behaviors",
      "Self-esteem and difficulties with emotional regulation",
      "Grief and loss",
      "Life crises and transitions",
      "Self-knowledge and personal development",
    ],
    highlight:
      "Psychotherapy is not limited to working through suffering. It is also a path to expanding our capacity to feel, create, love and live.",
  },

  locations: {
    title: "Where I see people",
    intro:
      "I see people in person at my offices in Leblon and Copacabana, in Rio de Janeiro, and also online, for people living in Brazil or abroad.",
    intro2:
      "In both formats, I offer a space of welcome, privacy and careful listening, respecting each person's uniqueness and needs.",
    items: [
      { ...pt.locations.items[0], address: "Rua Jerônimo Monteiro, 73 – room 102" },
      { ...pt.locations.items[1], address: "Avenida Nossa Senhora de Copacabana, 613 – room 505" },
      {
        name: "Online sessions",
        address: "Video sessions, in Portuguese and Spanish.",
        detail: "",
        map: "",
      },
    ],
    infoTitle: "Information and scheduling",
    info: [
      "Sessions are held by prior appointment. For information on availability, fees and payment methods, please contact me on WhatsApp.",
    ],
  },

  mapSection: {
    title: "Places of care",
    intro:
      "Spaces carefully designed to offer welcome, comfort, privacy and safety, supporting the therapeutic bond and the encounter with oneself.",
    intro2:
      "I see people in person at two offices, in Leblon and Copacabana, in Rio de Janeiro, as well as online, which allows the therapeutic process to continue regardless of where you are.",
    places: pt.mapSection.places,
    online: {
      "name": "Online",
      "title": "Online sessions",
      "text": "Video call sessions for people living in Brazil and abroad, preserving the quality of listening, the bond, privacy and professional confidentiality."
    },
  },

  training: {
    title: "Training and professional path",
    intro: [
      "My professional path is marked by a commitment to continuous training, clinical depth and dialogue between different psychotherapeutic perspectives.",
      "Over almost three decades of clinical experience, I have built a solid and integrative education, bringing together national and international specializations and certifications.",
      "The articulation between psychoanalysis and body psychotherapies broadens my understanding of human complexity and underpins my work as a psychologist, psychoanalyst, body psychotherapist, teacher and clinical supervisor.",
    ],
    highlights: [
      { value: "30", label: "Almost three decades of clinical experience" },
      { value: "4", label: "Integrated psychotherapeutic approaches" },
      { value: "globe", label: "International training and work" },
    ],
    categories: [
      {
        label: "Academic education and specializations",
        summary:
          "A path of continuing education that integrates Psychology, Psychoanalysis and Body Psychotherapies, broadening the understanding of the complexity of human experience.",
        items: [
          {
            title: "Postgraduate degree in Supervisor Training in Bioenergetic Therapy",
            where: "IABSP",
            years: "2019–2021",
          },
          {
            title: "Postgraduate degree in Psychoanalytic Theory and Practice",
            where: "CEPCOP · Universidade Santa Úrsula",
            years: "2003–2004",
          },
          { title: "Bachelor's degree in Psychology", where: "Universidade Santa Úrsula · Rio de Janeiro", years: "1995–1999" },
        ] as TimelineItem[],
      },
      {
        label: "International certifications",
        summary:
          "International certifications in Bioenergetic Analysis and Somatic Experiencing®, associated with leading institutions in Switzerland and the United States.",
        items: [
          { title: "Somatic Experiencing® Practitioner — SEP", where: "Somatic Experience", years: "2023–2024" },
          {
            title: "Biosynthesis",
            where: "Instituto Brasileiro de Biossíntese, affiliated with the International Institute for Biosynthesis – Switzerland",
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
        label: "Teaching, supervision and international work",
        summary:
          "A path also dedicated to training psychotherapists, clinical supervision, the coordination of continuing education programs and participation in national and international training teams.",
        items: [
          {
            title: "Instituto de Análise Bioenergética de São Paulo (IABSP)",
            years: "2021 – present",
            lines: [
              "Clinical supervisor.",
              "Coordinator of Continuing Education.",
              "Coordinator of the Supervisor Training in Bioenergetic Analysis.",
            ],
          },
          {
            title: "Federal University of Rio de Janeiro (UFRJ)",
            years: "2012–2025",
            lines: [
              "Clinical supervisor.",
              "Co-founder of the psychological care program of the Pharmacy Department.",
              "Supervision of professionals and follow-up of clinical cases.",
            ],
          },
          {
            title: "Universidade Santa Úrsula (USU)",
            years: "2003–2008",
            lines: [
              "Professor and supervisor of Psychology teaching.",
              "Advisor of academic papers.",
              "Member of thesis examination boards.",
            ],
          },
          {
            title: "Somatic Experiencing® – Professional training",
            lines: [
              "Assistant in Somatic Experiencing® professional training programs.",
              "Member of training teams in São Paulo, Vitória, Belo Horizonte, Salvador and Brasília.",
              "Support for experiential practices and integration of theory into clinical practice.",
            ],
          },
          {
            title: "Clinical supervision and professional training",
            lines: [
              "Clinical supervision in Psychoanalysis and Bioenergetic Analysis.",
              "Teaching, lectures and professional training activities.",
              "Supervisor training and follow-up of therapists' clinical development.",
            ],
          },
          {
            title: "International work",
            lines: [
              "Spain – Barcelona: assistant in Somatic Experiencing® training.",
              "Peru – Lima: assistant in Somatic Experiencing® training programs (scheduled for August 2027).",
            ],
          },
        ] as TimelineItem[],
      },
    ],
  },

  faq: {
    "title": "Frequently asked questions",
    "intro": "Starting a therapeutic process can raise questions. Here I answer some that may help you take this first step.",
    "items": [
      {
        "q": "How do I know if psychotherapy is right for me?",
        "a": [
          "Psychotherapy is suited both to those going through emotional suffering, anxiety, difficulties in relationships, losses or major life transitions, and to those who wish to deepen self-knowledge and build a healthier relationship with themselves and others.",
          "Psychological suffering is not always expressed in words or clearly identifiable emotions. It often shows in the body as well, through muscle tension, recurring pain, sleep changes, persistent tiredness, breathing difficulties or digestive discomfort. These symptoms may be related to emotional experiences, stress and difficulties in self-regulation, which does not rule out the importance of medical assessment."
        ]
      },
      {
        "q": "What is the first session like?",
        "a": [
          "The first meeting is a space for listening and welcome, where we can talk about what led you to seek psychotherapy, get to know some of your story and understand what you need at this point in life.",
          "It is also a chance to learn how I work, clear up questions and notice how you feel in this meeting. Building a bond of trust is a fundamental part of the therapeutic process."
        ]
      },
      {
        "q": "How are Psychoanalysis and body approaches integrated?",
        "a": [
          "Body psychotherapy starts from the understanding that body and psyche are inseparable dimensions of human experience. Our stories, emotions and relationships are expressed not only in words, but also in breathing, posture, muscle tension and bodily sensations.",
          "In my clinical practice I integrate psychoanalytic listening with the resources of Bioenergetic Analysis, Biosynthesis and Somatic Experiencing®, broadening the possibilities of understanding and working through emotional experiences.",
          "This integration supports body awareness, the capacity for self-regulation and a more spontaneous, creative and vital relationship with life. All the work respects each person's limits, pace and uniqueness."
        ]
      },
      {
        "q": "Is online psychotherapy possible?",
        "a": [
          "Yes. Besides in-person sessions at the Leblon and Copacabana offices, I see people online who live in Brazil and abroad, subject to the applicable professional conditions.",
          "Online sessions allow the therapeutic process to continue regardless of distance, preserving the quality of listening, the bond, privacy and professional confidentiality."
        ]
      },
      {
        "q": "Who is the care intended for?",
        "a": [
          "My clinical work is mainly directed at young people and adults going through emotional suffering, crises, losses, separations, family and couple conflicts, difficulties in relationships or major life transitions.",
          "I also see people who, even without a specific crisis, wish to deepen self-knowledge, understand their emotional and relational patterns, expand their inner resources and build a more authentic, lighter and more vibrant life.",
          "Psychotherapy does not need to begin only when something is wrong. It can also be a path of maturing, personal growth and widening the possibilities of living."
        ]
      },
      {
        "q": "How often are the sessions?",
        "a": [
          "Sessions are usually weekly, which supports the continuity of the therapeutic process, deeper work on the issues and the building of the bond.",
          "The frequency may vary, however, according to individual needs, the moment in life and the particularities of each process. It is decided together, respecting each person's uniqueness and clinical needs."
        ]
      },
      {
        "q": "How do appointments and fees work?",
        "a": [
          "Sessions are by appointment, at times agreed individually. Their frequency is set considering each person's needs and the particularities of their therapeutic process.",
          "Information on available times, fees and payment methods is given at the first contact, on WhatsApp."
        ]
      },
      {
        "q": "Do you offer clinical supervision to professionals?",
        "a": [
          "Yes. I offer individual clinical supervision to psychologists and psychotherapists, both in training and experienced professionals who wish to deepen and broaden their clinical practice.",
          "My approach to supervision brings together theoretical reflection, understanding of psychological and bodily processes, discussion of clinical cases and attention to the therapeutic relationship.",
          "I aim to offer a space for dialogue, exchange and professional development that helps build a clinical thinking of one's own: consistent, sensitive and creative."
        ]
      }
    ]
  },

  cta: {
    "title": "A first step toward yourself",
    "paragraphs": [
      "Starting a psychotherapeutic process means opening space for new possibilities of feeling, thinking, acting and relating.",
      "A path of reconnecting with yourself, of transformation and of building a life with more freedom, lightness and vitality.",
      "Get in touch to clear up your questions and schedule your first session."
    ],
    "places": "In-person sessions in Leblon and Copacabana, in Rio de Janeiro, and online sessions."
  },

  emergency: {
    title: "In urgent situations",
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
    mapOf: "Map of the office in",
    facadeAlt: "Facade of the office building in Leblon, Rio de Janeiro",
    tabsOffices: "Offices",
    tabsTraining: "Training",
    tabsApproaches: "Approaches",
    placesLine: "Leblon · Copacabana · Online",
    whatsappWord: "WhatsApp",
    doctoraliaProfile: "Doctoralia profile",
    directions: "Get directions",
    showMap: "Show map",
    hideMap: "Hide map",
    mapNotice: "The map is loaded from Google, which may use cookies.",
    details: "See details",
    hideDetails: "Hide details",
    contact: "Contact",
    instagram: "Instagram",
    privacy: "Privacy Policy",
    backHome: "Back to the site",
  },
};
