/** Textos legales del sitio. Son una base clara y honesta de lo que hace esta web; conviene que un abogado los revise. */
export interface LegalSection { h: string; p?: string[]; ul?: string[]; after?: string[] }
export interface LegalDoc { title: string; intro: string; updated: string; sections: LegalSection[] }

const EMPRESA = 'Didusa SRL';
const CONTACTO = 'info@didusasrl.com o al +1 (829) 208-8107';

export const PRIVACIDAD: LegalDoc = {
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

export const TERMINOS: LegalDoc = {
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
