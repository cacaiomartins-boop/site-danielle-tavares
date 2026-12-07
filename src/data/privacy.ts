// Política de Privacidade (MINUTA, escrita em 07/12/2026 a partir do que o site usa de verdade).
// Precisa de revisão da Danielle e, de preferência, de um advogado.
// ATENÇÃO: se instalar estatística, tag do Google Ads, pixel ou qualquer outra ferramenta, atualizar este texto
// e colocar um aviso de consentimento de cookies antes de publicar.
import type { Lang } from "../i18n";

export type Privacy = { title: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

export const privacy: Record<Lang, Privacy> = {
  pt: {
    title: "Política de Privacidade",
    updated: "Última atualização: 7 de dezembro de 2026.",
    intro:
      "Esta política explica como são tratados os dados pessoais de quem visita este site ou entra em contato, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).",
    sections: [
      {
        h: "1. Quem é responsável pelos dados",
        p: [
          "Danielle Tavares Siqueira, psicóloga, CRP 05/26048. Contato para assuntos de privacidade: danielletavaressiqueira@gmail.com ou WhatsApp (21) 99731-8579.",
        ],
      },
      {
        h: "2. Quais dados são tratados",
        p: [
          "O site não tem cadastro nem formulários e não pede nenhum dado para ser visitado.",
          "Ao entrar em contato por WhatsApp ou e-mail, são tratados os dados que você enviar, como nome, telefone, e-mail e o conteúdo da mensagem. No primeiro contato, evite enviar informações detalhadas sobre sua saúde.",
        ],
      },
      {
        h: "3. Para que os dados são usados",
        p: [
          "Para responder ao contato, esclarecer dúvidas, agendar sessões e, quando houver atendimento, prestar o serviço psicológico e cumprir obrigações legais e profissionais.",
          "As bases legais são os procedimentos preliminares e a execução de contrato solicitados por você (art. 7º, V), o cumprimento de obrigação legal ou regulatória (art. 7º, II, e art. 11, II, a) e a tutela da saúde em procedimento realizado por profissional de saúde (art. 11, II, f).",
        ],
      },
      {
        h: "4. Serviços de terceiros usados pelo site",
        p: [
          "Vercel (hospedagem): para entregar as páginas, registra dados técnicos de acesso, como endereço IP, tipo de navegador, data e hora.",
          "Google Fonts (letras do site): seu navegador busca as fontes em servidores do Google, que recebem o endereço IP.",
          "Google Maps: o mapa só é carregado quando você clica em “Ver mapa”. A partir daí o Google pode usar cookies e coletar dados conforme a política dele.",
          "WhatsApp, Doctoralia e Google Maps (links): ao clicar, você sai deste site e passa a valer a política de privacidade de cada serviço.",
          "Alguns desses fornecedores podem tratar dados em servidores fora do Brasil.",
        ],
      },
      {
        h: "5. Cookies e armazenamento no navegador",
        p: [
          "Este site não usa cookies próprios, nem ferramentas de estatística, publicidade ou rastreamento.",
          "A única informação guardada no seu navegador é o idioma escolhido (português, espanhol ou inglês). Ela fica apenas no seu aparelho e pode ser apagada nas configurações do navegador.",
        ],
      },
      {
        h: "6. Compartilhamento e sigilo",
        p: [
          "Os dados não são vendidos. Só são compartilhados com os serviços necessários para o funcionamento do contato e do atendimento, ou quando a lei exigir.",
          "As informações compartilhadas em atendimento psicológico são protegidas pelo sigilo previsto no Código de Ética Profissional do Psicólogo.",
        ],
      },
      {
        h: "7. Por quanto tempo os dados são guardados",
        p: [
          "Pelo tempo necessário para a finalidade que motivou o contato. Registros de atendimento são guardados pelos prazos exigidos pelas normas do Conselho Federal de Psicologia e pela legislação.",
        ],
      },
      {
        h: "8. Seus direitos",
        p: [
          "Você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informações sobre compartilhamento e revogação de consentimento, nos termos do art. 18 da LGPD.",
          "Para isso, escreva para danielletavaressiqueira@gmail.com. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
        ],
      },
      {
        h: "9. Crianças e adolescentes",
        p: ["Dados de crianças e adolescentes são tratados no melhor interesse deles, com a participação dos pais ou responsáveis."],
      },
      {
        h: "10. Mudanças nesta política",
        p: ["Esta política pode ser atualizada. A data no início da página indica a versão em vigor."],
      },
    ],
  },
  es: {
    title: "Política de Privacidad",
    updated: "Última actualización: 7 de diciembre de 2026.",
    intro:
      "Esta política explica cómo se tratan los datos personales de quienes visitan este sitio o se ponen en contacto, conforme a la Ley General de Protección de Datos de Brasil (Ley n.º 13.709/2018 – LGPD).",
    sections: [
      {
        h: "1. Quién es responsable de los datos",
        p: [
          "Danielle Tavares Siqueira, psicóloga, CRP 05/26048. Contacto para asuntos de privacidad: danielletavaressiqueira@gmail.com o WhatsApp (21) 99731-8579.",
        ],
      },
      {
        h: "2. Qué datos se tratan",
        p: [
          "El sitio no tiene registro ni formularios y no pide ningún dato para visitarlo.",
          "Si te comunicas por WhatsApp o correo, se tratan los datos que envíes, como nombre, teléfono, correo y el contenido del mensaje. En el primer contacto, evita enviar información detallada sobre tu salud.",
        ],
      },
      {
        h: "3. Para qué se usan",
        p: [
          "Para responder, aclarar dudas, agendar sesiones y, cuando haya atención, prestar el servicio psicológico y cumplir obligaciones legales y profesionales.",
          "Las bases legales son los procedimientos previos y la ejecución del contrato que solicites (art. 7, V), el cumplimiento de una obligación legal o regulatoria (art. 7, II, y art. 11, II, a) y la protección de la salud en un procedimiento realizado por un profesional de la salud (art. 11, II, f).",
        ],
      },
      {
        h: "4. Servicios de terceros que usa el sitio",
        p: [
          "Vercel (alojamiento): para entregar las páginas, registra datos técnicos de acceso, como dirección IP, tipo de navegador, fecha y hora.",
          "Google Fonts (tipografías): tu navegador descarga las fuentes de servidores de Google, que reciben la dirección IP.",
          "Google Maps: el mapa solo se carga cuando haces clic en “Ver mapa”. A partir de ahí Google puede usar cookies y recopilar datos según su política.",
          "WhatsApp, Doctoralia y Google Maps (enlaces): al hacer clic sales de este sitio y se aplica la política de privacidad de cada servicio.",
          "Algunos de estos proveedores pueden tratar datos en servidores fuera de Brasil.",
        ],
      },
      {
        h: "5. Cookies y almacenamiento en el navegador",
        p: [
          "Este sitio no usa cookies propias ni herramientas de estadística, publicidad o rastreo.",
          "La única información guardada en tu navegador es el idioma elegido. Permanece solo en tu dispositivo y puedes borrarla en la configuración del navegador.",
        ],
      },
      {
        h: "6. Compartición y confidencialidad",
        p: [
          "Los datos no se venden. Solo se comparten con los servicios necesarios para el contacto y la atención, o cuando la ley lo exija.",
          "La información compartida en la atención psicológica está protegida por el secreto previsto en el Código de Ética Profesional del Psicólogo.",
        ],
      },
      {
        h: "7. Cuánto tiempo se conservan",
        p: [
          "El tiempo necesario para la finalidad del contacto. Los registros de atención se conservan durante los plazos exigidos por las normas del Consejo Federal de Psicología y por la legislación.",
        ],
      },
      {
        h: "8. Tus derechos",
        p: [
          "Puedes pedir confirmación del tratamiento, acceso, corrección, anonimización, bloqueo o eliminación de datos innecesarios, portabilidad, información sobre comparticiones y revocación del consentimiento, según el art. 18 de la LGPD.",
          "Para ello, escribe a danielletavaressiqueira@gmail.com. También puedes presentar una reclamación ante la Autoridad Nacional de Protección de Datos de Brasil (ANPD).",
        ],
      },
      {
        h: "9. Niños y adolescentes",
        p: ["Los datos de niños y adolescentes se tratan en su interés superior, con la participación de sus padres o responsables."],
      },
      {
        h: "10. Cambios en esta política",
        p: ["Esta política puede actualizarse. La fecha al inicio de la página indica la versión vigente."],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: December 7, 2026.",
    intro:
      "This policy explains how personal data of those who visit this site or get in touch is processed, in line with Brazil's General Data Protection Law (Law No. 13,709/2018 – LGPD).",
    sections: [
      {
        h: "1. Who is responsible for the data",
        p: [
          "Danielle Tavares Siqueira, psychologist, CRP 05/26048. Privacy contact: danielletavaressiqueira@gmail.com or WhatsApp +55 21 99731-8579.",
        ],
      },
      {
        h: "2. What data is processed",
        p: [
          "The site has no sign-up or forms and asks for no data to be visited.",
          "If you get in touch by WhatsApp or email, the data you send is processed, such as name, phone number, email and message content. Please avoid sending detailed health information in your first contact.",
        ],
      },
      {
        h: "3. What the data is used for",
        p: [
          "To reply, answer questions, schedule sessions and, when care takes place, provide the psychological service and meet legal and professional duties.",
          "The legal bases are preliminary steps and performance of a contract at your request (art. 7, V), compliance with a legal or regulatory obligation (art. 7, II, and art. 11, II, a) and protection of health in a procedure carried out by a health professional (art. 11, II, f).",
        ],
      },
      {
        h: "4. Third-party services used by the site",
        p: [
          "Vercel (hosting): to deliver the pages, it records technical access data such as IP address, browser type, date and time.",
          "Google Fonts (typefaces): your browser fetches the fonts from Google servers, which receive your IP address.",
          "Google Maps: the map is loaded only when you click “Show map”. From then on Google may use cookies and collect data under its own policy.",
          "WhatsApp, Doctoralia and Google Maps (links): clicking them takes you off this site, and each service's privacy policy applies.",
          "Some of these providers may process data on servers outside Brazil.",
        ],
      },
      {
        h: "5. Cookies and browser storage",
        p: [
          "This site uses no cookies of its own and no analytics, advertising or tracking tools.",
          "The only information kept in your browser is the chosen language. It stays on your device and can be deleted in your browser settings.",
        ],
      },
      {
        h: "6. Sharing and confidentiality",
        p: [
          "Data is not sold. It is shared only with the services needed for contact and care, or when required by law.",
          "Information shared during psychological care is protected by the confidentiality set out in the Psychologist's Code of Professional Ethics.",
        ],
      },
      {
        h: "7. How long data is kept",
        p: [
          "For as long as needed for the purpose of the contact. Care records are kept for the periods required by the Federal Council of Psychology and by law.",
        ],
      },
      {
        h: "8. Your rights",
        p: [
          "You may ask for confirmation of processing, access, correction, anonymization, blocking or deletion of unnecessary data, portability, information on sharing and withdrawal of consent, under art. 18 of the LGPD.",
          "To do so, write to danielletavaressiqueira@gmail.com. You may also file a complaint with Brazil's National Data Protection Authority (ANPD).",
        ],
      },
      {
        h: "9. Children and adolescents",
        p: ["Data of children and adolescents is processed in their best interest, with the participation of parents or guardians."],
      },
      {
        h: "10. Changes to this policy",
        p: ["This policy may be updated. The date at the top of the page indicates the version in force."],
      },
    ],
  },
};
