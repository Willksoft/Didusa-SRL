/** Textos legales del sitio. Son una base clara y honesta de lo que hace esta web; conviene que un abogado los revise. */
export interface LegalSection { h: string; p?: string[]; ul?: string[]; after?: string[] }
export interface LegalDoc { title: string; intro: string; updated: string; sections: LegalSection[] }

const EMPRESA = 'Didusa SRL';
const CONTACTO = 'info@didusasrl.com o al +1 (829) 208-8107';

const PRIVACIDAD: LegalDoc = {
  title: 'Política de privacidad',
  intro: `Esta página explica qué datos personales recoge ${EMPRESA} a través de www.didusasrl.com, para qué los usa y cómo puede usted consultarlos, corregirlos o pedir que se eliminen.`,
  updated: '8 de diciembre de 2026',
  sections: [
    {
      h: 'Quién es el responsable',
      p: [`${EMPRESA}, con oficina en Residencial Sol Bávaro, Av. Barceló, Punta Cana, La Altagracia, República Dominicana. Para cualquier asunto sobre sus datos puede escribir a ${CONTACTO}.`],
    },
    {
      h: 'Qué datos recogemos',
      ul: [
        'Los que usted escribe en el formulario de contacto: nombre, teléfono, correo electrónico (opcional) y el mensaje con su solicitud.',
        'Los que nos da cuando nos escribe o llama por WhatsApp, teléfono o correo.',
        'Datos técnicos mínimos que el servidor registra al cargar cualquier página web, como la dirección IP, el tipo de navegador y la hora de la visita.',
      ],
    },
    {
      h: 'Para qué los usamos',
      ul: [
        'Responder a su solicitud y preparar cotizaciones.',
        'Dar seguimiento a los proyectos y servicios que usted contrate.',
        'Mantener el sitio seguro y saber, de forma agregada, qué páginas se visitan más.',
      ],
      after: ['No vendemos sus datos ni los usamos para enviarle publicidad de terceros.'],
    },
    {
      h: 'Cookies y medición de visitas',
      p: [
        'Este sitio no usa cookies publicitarias ni de seguimiento entre sitios. Si medimos las visitas, lo hacemos con estadísticas agregadas que no identifican a personas concretas.',
        'El mapa que aparece en algunas páginas lo sirve Google Maps y puede guardar sus propias cookies al mostrarse. Si pulsa un enlace de WhatsApp, la conversación ocurre en WhatsApp y se rige por las condiciones de ese servicio.',
      ],
    },
    {
      h: 'Con quién los compartimos',
      p: ['Solo con los proveedores que hacen funcionar el sitio y nuestra comunicación con usted, y únicamente para ese fin:'],
      ul: [
        'Vercel, que aloja el sitio web.',
        'Supabase, donde se guardan el contenido del sitio y los mensajes del formulario.',
        'WhatsApp (Meta), cuando usted decide escribirnos por ese canal.',
        'Google, que sirve el mapa de ubicación.',
      ],
    },
    {
      h: 'Cuánto tiempo los guardamos',
      p: ['Conservamos sus datos el tiempo necesario para atender su solicitud y, si llega a ser cliente, mientras dure la relación comercial y los plazos que exige la ley. Puede pedirnos que los eliminemos antes.'],
    },
    {
      h: 'Sus derechos',
      p: [
        `La Ley 172-13 de la República Dominicana le reconoce el derecho a acceder a sus datos, rectificarlos, cancelarlos y oponerse a su uso. Para ejercerlos, escriba a ${CONTACTO} indicando su nombre y qué necesita. Le respondemos sin costo.`,
      ],
    },
    {
      h: 'Cambios en esta política',
      p: ['Si cambiamos la forma en que tratamos sus datos, actualizaremos esta página y la fecha que aparece arriba.'],
    },
  ],
};

const TERMINOS: LegalDoc = {
  title: 'Términos de uso',
  intro: `Estas son las condiciones para usar www.didusasrl.com, el sitio web de ${EMPRESA}. Al navegar por el sitio usted las acepta.`,
  updated: '8 de diciembre de 2026',
  sections: [
    {
      h: 'Qué ofrece este sitio',
      p: [`El sitio presenta los servicios, proyectos y datos de contacto de ${EMPRESA}. La información es orientativa: no constituye una oferta vinculante ni sustituye una visita técnica.`],
    },
    {
      h: 'Cotizaciones y contratos',
      p: ['Los precios, plazos y alcances de cada trabajo se fijan únicamente en la cotización o el contrato por escrito que le entreguemos. Los mensajes enviados por el formulario o por WhatsApp son solicitudes de información y no obligan a ninguna de las partes.'],
    },
    {
      h: 'Propiedad del contenido',
      p: [
        `Los textos, fotografías, el nombre y el logotipo de ${EMPRESA} pertenecen a la empresa o se usan con permiso. Puede compartir enlaces a este sitio; para reproducir el contenido con otros fines, pídanos autorización.`,
        'Los nombres y logotipos de clientes y marcas que aparecen en el sitio pertenecen a sus respectivos dueños y se muestran solo para identificar proyectos realizados.',
      ],
    },
    {
      h: 'Uso correcto del sitio',
      ul: [
        'No intente acceder a zonas restringidas ni alterar el funcionamiento del sitio.',
        'No envíe por el formulario contenido falso, ofensivo o datos de terceros sin su permiso.',
      ],
    },
    {
      h: 'Enlaces a otros sitios',
      p: ['El sitio enlaza a servicios de terceros, como WhatsApp o Google Maps. No controlamos su contenido ni sus políticas.'],
    },
    {
      h: 'Responsabilidad',
      p: ['Trabajamos para que la información esté actualizada y el sitio disponible, pero no garantizamos que esté libre de errores o interrupciones. Las decisiones técnicas sobre una instalación deben tomarse con una evaluación profesional del caso concreto.'],
    },
    {
      h: 'Ley aplicable',
      p: ['Estos términos se rigen por las leyes de la República Dominicana.'],
    },
    {
      h: 'Contacto',
      p: [`Si tiene dudas sobre estos términos, escriba a ${CONTACTO}.`],
    },
  ],
};

const COMPANY_EN = 'Didusa SRL';
const CONTACT_EN = 'info@didusasrl.com or +1 (829) 208-8107';

const PRIVACY_EN: LegalDoc = {
  title: 'Privacy policy',
  intro: `This page explains what personal data ${COMPANY_EN} collects through www.didusasrl.com, what we use it for, and how you can access it, correct it or ask us to delete it.`,
  updated: 'December 8, 2026',
  sections: [
    {
      h: 'Who is responsible',
      p: [`${COMPANY_EN}, with offices at Residencial Sol Bávaro, Av. Barceló, Punta Cana, La Altagracia, Dominican Republic. For anything about your data, you can write to ${CONTACT_EN}.`],
    },
    {
      h: 'What data we collect',
      ul: [
        'What you type into the contact form: name, phone number, email address (optional) and the message with your request.',
        'What you share when you write or call us by WhatsApp, phone or email.',
        'Minimal technical data that the server records when any web page loads, such as IP address, browser type and time of visit.',
      ],
    },
    {
      h: 'What we use it for',
      ul: [
        'Replying to your request and preparing quotes.',
        'Following up on the projects and services you hire us for.',
        'Keeping the site secure and knowing, in aggregate, which pages are visited most.',
      ],
      after: ['We do not sell your data or use it to send you third-party advertising.'],
    },
    {
      h: 'Cookies and visit statistics',
      p: [
        'This site does not use advertising cookies or cross-site tracking. If we measure visits, we do so with aggregate statistics that do not identify individual people.',
        'The map shown on some pages is served by Google Maps and may set its own cookies when it loads. If you follow a WhatsApp link, the conversation takes place on WhatsApp and is governed by that service\'s terms.',
      ],
    },
    {
      h: 'Who we share it with',
      p: ['Only with the providers that keep the site and our communication with you running, and only for that purpose:'],
      ul: [
        'Vercel, which hosts the website.',
        'Supabase, where the site content and contact form messages are stored.',
        'WhatsApp (Meta), when you choose to contact us through that channel.',
        'Google, which serves the location map.',
      ],
    },
    {
      h: 'How long we keep it',
      p: ['We keep your data for as long as it takes to handle your request and, if you become a client, for the length of our business relationship and any period the law requires. You can ask us to delete it sooner.'],
    },
    {
      h: 'Your rights',
      p: [
        `Law 172-13 of the Dominican Republic recognizes your right to access your data, rectify it, cancel it and object to its use. To exercise these rights, write to ${CONTACT_EN} with your name and what you need. We reply free of charge.`,
      ],
    },
    {
      h: 'Changes to this policy',
      p: ['If we change how we handle your data, we will update this page and the date shown above.'],
    },
  ],
};

const TERMS_EN: LegalDoc = {
  title: 'Terms of use',
  intro: `These are the conditions for using www.didusasrl.com, the website of ${COMPANY_EN}. By browsing the site you accept them.`,
  updated: 'December 8, 2026',
  sections: [
    {
      h: 'What this site offers',
      p: [`The site presents the services, projects and contact details of ${COMPANY_EN}. The information is a general guide: it is not a binding offer and does not replace a technical site visit.`],
    },
    {
      h: 'Quotes and contracts',
      p: ['Prices, timelines and scope for each job are set only in the written quote or contract we give you. Messages sent through the form or WhatsApp are requests for information and do not bind either party.'],
    },
    {
      h: 'Ownership of content',
      p: [
        `The text, photographs, name and logo of ${COMPANY_EN} belong to the company or are used with permission. You are welcome to link to this site; to reproduce its content for any other purpose, please ask us for authorization.`,
        'Client and brand names and logos shown on the site belong to their respective owners and appear only to identify completed projects.',
      ],
    },
    {
      h: 'Acceptable use',
      ul: [
        'Do not try to access restricted areas or interfere with how the site works.',
        'Do not send false or offensive content through the form, or other people\'s data without their permission.',
      ],
    },
    {
      h: 'Links to other sites',
      p: ['The site links to third-party services such as WhatsApp and Google Maps. We do not control their content or policies.'],
    },
    {
      h: 'Liability',
      p: ['We work to keep the information current and the site available, but we do not guarantee that it is free of errors or interruptions. Technical decisions about an installation should be made with a professional assessment of the specific case.'],
    },
    {
      h: 'Governing law',
      p: ['These terms are governed by the laws of the Dominican Republic.'],
    },
    {
      h: 'Contact',
      p: [`If you have questions about these terms, write to ${CONTACT_EN}.`],
    },
  ],
};

import type { Lang } from './i18n/config';

export type LegalKind = 'privacy' | 'terms';

/** Textos legales por idioma, más las etiquetas de la página. */
export const LEGAL: Record<Lang, { docs: Record<LegalKind, LegalDoc>; updatedLabel: string; seeAlso: string; other: Record<LegalKind, { label: string; href: string }> }> = {
  es: {
    docs: { privacy: PRIVACIDAD, terms: TERMINOS },
    updatedLabel: 'Última actualización',
    seeAlso: 'Vea también',
    other: { privacy: { label: 'Términos de uso', href: '/terminos' }, terms: { label: 'Política de privacidad', href: '/privacidad' } },
  },
  en: {
    docs: { privacy: PRIVACY_EN, terms: TERMS_EN },
    updatedLabel: 'Last updated',
    seeAlso: 'See also',
    other: { privacy: { label: 'Terms of use', href: '/terminos' }, terms: { label: 'Privacy policy', href: '/privacidad' } },
  },
};
