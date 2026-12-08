/** Zonas donde Didusa atiende proyectos. Los datos son contexto geográfico general, no afirmaciones sobre obras concretas. */
export interface Zone {
  slug: string;
  name: string;
  region: string;
  country: 'DO' | 'JM';
  countryName: string;
  /** Qué tipo de edificaciones abundan y por qué importan los ductos / HVAC allí */
  context: string;
  /** Oficina desde la que se atiende */
  office: string;
}

const RD_OFFICE = 'nuestra sede de Punta Cana';
const JM_OFFICE = 'nuestra oficina de Montego Bay';

const ZONES_ES: Zone[] = [
  { slug: 'punta-cana', name: 'Punta Cana', region: 'La Altagracia', country: 'DO', countryName: 'República Dominicana', office: 'nuestra sede central', context: 'Punta Cana concentra hoteles, resorts y desarrollos residenciales abiertos todo el año, con calor y humedad constantes: los sistemas de aire acondicionado y ventilación trabajan sin descanso y necesitan ductos bien diseñados, aislados y con mantenimiento a tiempo.' },
  { slug: 'bavaro', name: 'Bávaro', region: 'La Altagracia', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Bávaro reúne resorts todo incluido, plazas comerciales y condominios. Son edificaciones con grandes áreas climatizadas, cocinas industriales y salones que exigen ductos eficientes y aislamiento térmico confiable.' },
  { slug: 'cap-cana', name: 'Cap Cana', region: 'La Altagracia', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Cap Cana es una comunidad de resorts, villas y marina donde el acabado y la discreción de la instalación importan tanto como el rendimiento del sistema.' },
  { slug: 'uvero-alto', name: 'Uvero Alto', region: 'La Altagracia', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Uvero Alto agrupa resorts frente al mar, un ambiente salino que acelera el desgaste de los equipos y hace especialmente importante elegir materiales, aislamiento y un plan de mantenimiento adecuados.' },
  { slug: 'santo-domingo', name: 'Santo Domingo', region: 'Distrito Nacional', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Santo Domingo, la capital, combina torres corporativas, centros comerciales, hospitales y zonas industriales con necesidades de climatización y ventilación de gran escala.' },
  { slug: 'santiago', name: 'Santiago de los Caballeros', region: 'Santiago', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Santiago es un centro comercial e industrial del Cibao, con naves, oficinas y plantas que necesitan sistemas de ventilación y ductos dimensionados para su operación.' },
  { slug: 'puerto-plata', name: 'Puerto Plata', region: 'Puerto Plata', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Puerto Plata, en la costa norte, tiene una amplia oferta hotelera y residencial donde el clima costero demanda instalaciones bien aisladas y protegidas.' },
  { slug: 'la-romana', name: 'La Romana', region: 'La Romana', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'La Romana combina zona hotelera, desarrollos turísticos y zona franca industrial, con necesidades distintas de climatización, ventilación y construcción ligera.' },
  { slug: 'samana', name: 'Samaná', region: 'Samaná', country: 'DO', countryName: 'República Dominicana', office: RD_OFFICE, context: 'Samaná ha crecido como destino turístico y residencial; los proyectos nuevos en la península requieren una instalación cuidadosa y soporte técnico planificado desde el inicio.' },
  { slug: 'montego-bay', name: 'Montego Bay', region: 'St. James', country: 'JM', countryName: 'Jamaica', office: JM_OFFICE, context: 'Montego Bay, en la costa noroeste de Jamaica, es un polo hotelero y comercial. Didusa Jamaica opera allí, en Rose Hall, con equipo local para atender proyectos de climatización y ductos.' },
  { slug: 'ocho-rios', name: 'Ocho Rios', region: 'St. Ann', country: 'JM', countryName: 'Jamaica', office: JM_OFFICE, context: 'Ocho Rios es otro de los grandes destinos turísticos de Jamaica; atendemos sus proyectos desde nuestra oficina de Montego Bay.' },
];



import { Lang, DEFAULT_LANG } from './i18n/config';

const RD_OFFICE_EN = 'our Punta Cana headquarters';
const JM_OFFICE_EN = 'our Montego Bay office';

const ZONES_EN: Zone[] = [
  { slug: 'punta-cana', name: 'Punta Cana', region: 'La Altagracia', country: 'DO', countryName: 'Dominican Republic', office: 'our headquarters', context: 'Punta Cana is packed with hotels, resorts and residential developments that stay open all year in constant heat and humidity. Air conditioning and ventilation systems here never get a rest, so they need well-designed, insulated ductwork and maintenance done on time.' },
  { slug: 'bavaro', name: 'Bávaro', region: 'La Altagracia', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Bávaro brings together all-inclusive resorts, shopping plazas and condominiums. These buildings have large air-conditioned areas, industrial kitchens and ballrooms that demand efficient ductwork and reliable thermal insulation.' },
  { slug: 'cap-cana', name: 'Cap Cana', region: 'La Altagracia', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Cap Cana is a resort, villa and marina community where the finish and discretion of the installation matter as much as system performance.' },
  { slug: 'uvero-alto', name: 'Uvero Alto', region: 'La Altagracia', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Uvero Alto is home to oceanfront resorts, a salty environment that wears equipment down faster and makes the right materials, insulation and maintenance plan especially important.' },
  { slug: 'santo-domingo', name: 'Santo Domingo', region: 'Distrito Nacional', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Santo Domingo, the capital, combines corporate towers, shopping centers, hospitals and industrial areas with large-scale air conditioning and ventilation needs.' },
  { slug: 'santiago', name: 'Santiago de los Caballeros', region: 'Santiago', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Santiago is a commercial and industrial hub of the Cibao region, with warehouses, offices and plants that need ventilation systems and ductwork sized for how they operate.' },
  { slug: 'puerto-plata', name: 'Puerto Plata', region: 'Puerto Plata', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Puerto Plata, on the north coast, has a wide range of hotels and residences where the coastal climate calls for well-insulated, well-protected installations.' },
  { slug: 'la-romana', name: 'La Romana', region: 'La Romana', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'La Romana combines a hotel zone, tourism developments and an industrial free-trade zone, each with different air conditioning, ventilation and light construction needs.' },
  { slug: 'samana', name: 'Samaná', region: 'Samaná', country: 'DO', countryName: 'Dominican Republic', office: RD_OFFICE_EN, context: 'Samaná has grown as a tourism and residential destination; new projects on the peninsula need careful installation and technical support planned from the start.' },
  { slug: 'montego-bay', name: 'Montego Bay', region: 'St. James', country: 'JM', countryName: 'Jamaica', office: JM_OFFICE_EN, context: 'Montego Bay, on Jamaica’s north-west coast, is a hub for hotels and commerce. Didusa Jamaica operates there from Rose Hall, with a local team for air conditioning and ductwork projects.' },
  { slug: 'ocho-rios', name: 'Ocho Rios', region: 'St. Ann', country: 'JM', countryName: 'Jamaica', office: JM_OFFICE_EN, context: 'Ocho Rios is another of Jamaica’s major tourism destinations; we serve its projects from our Montego Bay office.' },
];

export const ZONE_DATA: Record<Lang, Zone[]> = { es: ZONES_ES, en: ZONES_EN };
/** Zonas en el idioma por defecto (sirve para las direcciones, que son iguales en los dos idiomas). */
export const ZONES = ZONE_DATA[DEFAULT_LANG];
export const zonesFor = (lang: Lang) => ZONE_DATA[lang];
export const zoneBySlug = (slug: string, lang: Lang = DEFAULT_LANG) => ZONE_DATA[lang].find((z) => z.slug === slug);
