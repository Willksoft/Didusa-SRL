// Contenido de los artículos del blog. Son datos simples para que las páginas muestren texto real desde el servidor.
import type { BlogBlock, BlogPost } from '../types';

export const BLOG_BODIES: Record<number, BlogBlock[]> = {
  1001: [
    {
      "p": "Por una tubería de agua helada circula agua mucho más fría que el aire que la rodea. En un clima húmedo como el dominicano, esa diferencia es todo el problema: el aire cálido y húmedo toca una superficie fría y el agua se condensa sobre ella. El aislamiento evita que eso ocurra y, además, conserva dentro de la tubería el frío que usted ya pagó por producir."
    },
    {
      "h": "Por qué aislar las tuberías de agua helada"
    },
    {
      "ul": [
        "Control de la condensación: las tuberías que gotean manchan plafones, dañan acabados y favorecen el moho en áreas ocupadas.",
        "Eficiencia energética: una tubería sin aislar gana calor por el camino hacia las manejadoras y obliga a los enfriadores a trabajar más para entregar el mismo frío.",
        "Protección del sistema: la tubería y los soportes mojados se corroen y acortan la vida de todo el circuito.",
        "Seguridad y confort: las superficies mantienen una temperatura estable y las líneas quedan protegidas de golpes y de la limpieza con agua."
      ]
    },
    {
      "h": "Cómo elegir el aislamiento"
    },
    {
      "p": "Los aislamientos de celda cerrada, como la espuma elastomérica, absorben muy poca agua y son una opción habitual para líneas de agua helada. Los aislamientos fibrosos, como la fibra de vidrio o la lana mineral, también pueden funcionar, pero dependen de una barrera de vapor continua: si ese forro se corta o queda abierto en una unión, entra humedad y el aislamiento deja de cumplir su función."
    },
    {
      "p": "El espesor no se estima a ojo. Depende del diámetro de la tubería, de la temperatura del agua y de la temperatura y la humedad del ambiente donde pasa. En una zona costera y húmeda el punto de rocío es alto, por lo que el espesor y el sellado de la barrera de vapor merecen más atención que en un clima seco. Los valores deben salir de las especificaciones del proyecto y de las tablas del fabricante."
    },
    {
      "h": "Enchaquetado: proteger el aislamiento"
    },
    {
      "p": "Donde las tuberías están expuestas a golpes, sol, lavado con agua o ambiente salino, una chaqueta sobre el aislamiento lo protege. El enchaquetado de aluminio y el de PVC son los más usados: el aluminio es rígido y duradero en tramos expuestos, mientras que el PVC es liso, fácil de limpiar y resistente a la corrosión, lo que lo hace útil en cuartos de máquinas y cocinas. La elección depende de por dónde pasa la línea."
    },
    {
      "h": "Detalles de instalación que marcan la diferencia"
    },
    {
      "ul": [
        "Selle todas las costuras y uniones para que la barrera de vapor sea continua.",
        "Aísle también válvulas, filtros, bridas y accesorios, no solo los tramos rectos.",
        "Use soportes y cunas que no aplasten el aislamiento ni rompan la barrera de vapor.",
        "Cierre los extremos donde el aislamiento se une a un equipo para que la humedad no avance por debajo.",
        "Mantenga el material seco durante el almacenamiento y la instalación."
      ]
    },
    {
      "h": "Señales de que algo falla"
    },
    {
      "p": "Revise si hay tuberías o accesorios que \"sudan\", plafones húmedos o manchados bajo una línea, chaquetas dañadas o sueltas y tramos de aislamiento que se sienten mojados o hundidos. Son señales de que la barrera se rompió y de que ese tramo debe repararse antes de que el problema se extienda."
    },
    {
      "p": "Didusa SRL realiza el aislamiento térmico de tuberías de agua helada y agua caliente y de calderas, con enchaquetado de aluminio o PVC, dentro de sus servicios de climatización y aislamiento. Si va a instalar un sistema nuevo o tiene condensación en un edificio existente, nuestro equipo puede revisar las líneas y recomendar la solución."
    }
  ],
  1002: [
    {
      "p": "Los hoteles y resorts frente al mar disfrutan de la vista y la pagan en sus equipos de aire acondicionado. El aire cargado de sal, o salitre, se deposita sobre serpentines, carcasas, tornillería y ductos, donde atrae humedad y acelera la corrosión. El resultado es menor eficiencia, fugas de refrigerante y equipos que fallan años antes de lo esperado."
    },
    {
      "h": "Qué le hace el salitre a un sistema de aire acondicionado"
    },
    {
      "ul": [
        "Serpentines: los depósitos de sal en aletas y tubos aíslan el metal, reducen el intercambio de calor y lo corroen.",
        "Carcasas y paneles: los recubrimientos se degradan y el óxido avanza desde rayones, bordes y tornillos.",
        "Tornillería, soportes y colgantes: el herraje de acero común es lo primero que se corroe, y eso puede aflojar equipos y ductos.",
        "Componentes eléctricos: la humedad y la sal provocan malos contactos y fallas en controles y motores."
      ]
    },
    {
      "h": "Decisiones de diseño que ayudan"
    },
    {
      "p": "La mejor protección empieza en el diseño. Especifique recubrimientos resistentes a la corrosión en los serpentines exteriores, elija materiales y tornillería que soporten la sal y piense dónde se colocan los equipos: unidades fuera de la trayectoria directa de la brisa marina, o detrás de una pantalla que no restrinja el flujo de aire, duran más. En tuberías y ductos exteriores, el enchaquetado y los acabados de protección ayudan a mantener íntegro el aislamiento."
    },
    {
      "h": "El mantenimiento que más importa cerca del mar"
    },
    {
      "ul": [
        "Enjuague los serpentines exteriores con agua dulce según un calendario y siguiendo las indicaciones del fabricante, para retirar la sal antes de que se acumule.",
        "Inspeccione y retoque recubrimientos y paneles, y cambie a tiempo la tornillería corroída.",
        "Mantenga limpias las bandejas de drenaje y las líneas de condensado para que el agua estancada no cause corrosión ni moho.",
        "Cambie los filtros con regularidad y verifique el flujo de aire para detectar problemas antes de que se conviertan en averías.",
        "Registre temperaturas, presiones y amperaje en cada visita para notar un deterioro lento."
      ]
    },
    {
      "p": "Un equipo costero suele necesitar más atención que el mismo equipo tierra adentro. Un programa planificado, en lugar de reparaciones después de la avería, normalmente cuesta menos a lo largo de la vida del edificio y evita apagones que afecten a los huéspedes en plena temporada alta."
    },
    {
      "h": "Cuándo llamar a un especialista"
    },
    {
      "p": "Si los serpentines se ven muy corroídos, los paneles se están oxidando por completo o la capacidad de enfriamiento baja, haga evaluar el sistema antes de la próxima temporada. Didusa SRL ofrece mantenimiento y optimización de aires acondicionados centrales y tipo split, con técnicos disponibles las 24 horas para urgencias en Punta Cana y toda la República Dominicana."
    }
  ],
  1003: [
    {
      "p": "Un aire acondicionado central en un hotel trabaja casi sin pausa. Cuando falla en plena ocupación, el costo no es solo la reparación: son habitaciones sin servicio, quejas y reseñas negativas. Un plan de mantenimiento preventivo reduce ese riesgo y mantiene el consumo de energía bajo control."
    },
    {
      "h": "Qué incluye un buen plan preventivo"
    },
    {
      "ul": [
        "Filtros: limpieza o cambio periódico, porque un filtro sucio reduce el caudal de aire y sube el consumo.",
        "Serpentines: limpieza de evaporadores y condensadores para mantener un buen intercambio de calor.",
        "Bandejas y líneas de condensado: revisión y limpieza para evitar goteras, malos olores y moho.",
        "Ductos y rejillas: inspección de fugas, aislamiento dañado y acumulación de polvo.",
        "Equipos: revisión de motores, correas, rodamientos, ventiladores y componentes eléctricos.",
        "Refrigerante y presiones: control de niveles y búsqueda de fugas.",
        "Controles y termostatos: verificación y calibración."
      ]
    },
    {
      "h": "Con qué frecuencia"
    },
    {
      "p": "No hay un calendario único. Depende del tipo de equipo, de las horas de operación, de la calidad del aire exterior y de la cercanía al mar. Como regla general, las tareas simples, como revisar filtros, se hacen con más frecuencia, y las inspecciones más completas se programan en intervalos mayores, siguiendo las recomendaciones de cada fabricante. En zonas costeras conviene un ritmo más alto por el efecto del salitre."
    },
    {
      "h": "Lleve un registro"
    },
    {
      "p": "Anote en cada visita lo que se revisó, las lecturas de temperatura, presión y amperaje, y las piezas cambiadas. Con ese historial se detectan deterioros lentos, se planifican repuestos y se justifican decisiones como reemplazar un equipo en lugar de seguir reparándolo."
    },
    {
      "h": "Prevención frente a reparación"
    },
    {
      "ul": [
        "El preventivo se programa fuera de las horas pico y de la temporada alta; la reparación de emergencia no.",
        "Un equipo limpio y calibrado consume menos energía.",
        "Detectar un problema pequeño a tiempo suele costar menos que reparar una avería mayor."
      ]
    },
    {
      "p": "Didusa SRL realiza el mantenimiento y la optimización de sistemas de aire acondicionado central y split, además del balanceo de sistemas, con atención de emergencias las 24 horas. Si su hotel o edificio aún no tiene un plan, podemos ayudarle a definirlo."
    }
  ],
  1: [
    {
      "p": "Las tuberías de agua caliente y de agua helada pierden o ganan calor en todo su recorrido. El aislamiento mantiene ese intercambio al mínimo, lo que reduce el gasto de energía y protege la tubería, la estructura que la rodea y a las personas que trabajan cerca."
    },
    {
      "h": "Lo que aporta un buen aislamiento"
    },
    {
      "ul": [
        "Menor consumo de energía, porque el agua caliente se mantiene caliente y el agua helada se mantiene fría hasta llegar al equipo.",
        "Control de la condensación en las líneas frías, que protege plafones y acabados.",
        "Protección frente a golpes, intemperie y corrosión cuando una chaqueta de aluminio o PVC cubre el aislamiento.",
        "Superficies más seguras en las líneas calientes."
      ]
    },
    {
      "p": "Para ver con más detalle las líneas de agua helada en climas cálidos y húmedos, lea nuestra guía sobre cómo aislar tuberías de agua helada en hoteles y resorts."
    }
  ],
  2: [
    {
      "p": "El software de diseño actual permite modelar en tres dimensiones los ductos de un edificio y simular cómo se mueve el aire por ellos antes de construir nada."
    },
    {
      "h": "Lo que hace posible el diseño 3D"
    },
    {
      "ul": [
        "Detección de choques entre ductos, tuberías, estructura y plafones, para resolver los conflictos en pantalla y no en obra.",
        "Mejor balance del flujo de aire, porque el trazado se revisa y se ajusta antes de instalar.",
        "Instalación más rápida y limpia, con planos que el equipo puede seguir con precisión.",
        "Registro claro de lo instalado, que facilita el mantenimiento futuro."
      ]
    },
    {
      "p": "Un buen modelado no sustituye a una buena instalación, pero elimina muchas sorpresas. El siguiente paso es el correcto dimensionado de los ductos y el balanceo del aire, que también forma parte de nuestros servicios de climatización."
    }
  ],
  3: [
    {
      "p": "En los edificios comerciales, el sheetrock y los plafones hacen mucho más que terminar un espacio: dividen áreas, controlan el sonido, ocultan instalaciones y contribuyen al comportamiento térmico y frente al fuego."
    },
    {
      "h": "Qué tener en cuenta"
    },
    {
      "ul": [
        "Control del sonido: la construcción de la pared, el aislamiento y las losetas acústicas reducen el ruido entre espacios.",
        "Acceso: el plafón debe permitir llegar a válvulas, compuertas y equipos que están encima.",
        "Humedad: en edificios costeros y húmedos, elija placas y acabados que toleren la humedad donde haga falta.",
        "Coordinación: la iluminación, los difusores y los rociadores deben planificarse junto con la retícula del plafón."
      ]
    },
    {
      "p": "Didusa SRL instala sheetrock, plafones suspendidos y ventanas acústicas, y los coordina con los ductos y las tuberías para que el espacio terminado funcione como se diseñó."
    }
  ]
};

/** Artículos definidos en el código. Los ids altos evitan chocar con los de la base de datos. */
export const ARTICULOS_NUEVOS: BlogPost[] = [
  {
    id: 1003,
    title: 'Mantenimiento de aire acondicionado en hoteles: cómo armar un plan preventivo',
    category: 'Mantenimiento',
    image: "https://qtqfpafhwnfjtecpnjjh.supabase.co/storage/v1/object/public/images/1765581004300-xaut0fzh4k7.jpg",
    date: '8 de Diciembre, 2026',
    excerpt: 'Qué revisar, con qué frecuencia y por qué un plan preventivo cuesta menos que reparar averías en plena temporada alta.',
    body: BLOG_BODIES[1003],
  },
  {
    id: 1002,
    title: 'Salitre y aire acondicionado: cómo proteger los equipos de hoteles frente al mar',
    category: 'Climatización',
    image: "https://qtqfpafhwnfjtecpnjjh.supabase.co/storage/v1/object/public/images/1765578081365-e0ufhbq7ic.webp",
    date: '8 de Diciembre, 2026',
    excerpt: 'El salitre corroe serpentines, carcasas y tornillería. Qué le hace a un sistema de climatización y qué decisiones de diseño y mantenimiento ayudan.',
    body: BLOG_BODIES[1002],
  },
  {
    id: 1001,
    title: 'Cómo aislar tuberías de agua helada en hoteles y resorts',
    category: 'Eficiencia',
    image: "https://qtqfpafhwnfjtecpnjjh.supabase.co/storage/v1/object/public/images/1765581115561-r4835fcrdi.webp",
    date: '8 de Diciembre, 2026',
    excerpt: 'Por qué "sudan" las tuberías en climas húmedos, cómo elegir aislamiento y enchaquetado, y los detalles de instalación que evitan la condensación.',
    body: BLOG_BODIES[1001],
  },
];

/** Añade los artículos nuevos al principio y completa el texto de los que vienen de la base de datos. */
export function conArticulos(posts: BlogPost[]): BlogPost[] {
  const base = posts.filter((p) => p && !(p.id != null && p.id >= 1000)).map((p) => (p.id != null && BLOG_BODIES[p.id] && !p.body ? { ...p, body: BLOG_BODIES[p.id] } : p));
  return [...ARTICULOS_NUEVOS, ...base];
}
