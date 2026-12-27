import siteCms from './site_cms.json';

export const SITE = {
  ...siteCms,
};

export const NAV_LINKS = [
  { label: 'Tu negocio', href: '/#segmentos' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Calculadora', href: '/#calculadora' },
  { label: 'Cómo trabajamos', href: '/#control' },
  { label: 'Blog', href: '/blog' },
];

export const CLIENT_BRANDS = [
  'Krispy Kreme México',
  'Crepes & Waffles',
  "Applebee's",
  'TGI Fridays',
  'Segundo Muelle',
  'Patio Andaluz',
  'Vértigo Rooftop',
  'Hotel Carvallo',
  'Los Troncos',
  'Cassave',
  'Bhoga',
  'Pícaro',
  'PP Botella',
  'Biscuits by Nané',
  'CH Farina',
  'Recetas Nestlé',
];

export interface ServiceItem {
  id: string;
  category: 'operacion' | 'ia_datos' | 'experiencia' | 'crecimiento';
  categoryLabel: string;
  title: string;
  tagline: string;
  whenYouNeedIt: string;
  deliverables: string[];
  photo: string;
  photoAlt: string;
  partnerBadge: string;
  diagnosticPrompt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'operaciones-rentabilidad',
    category: 'operacion',
    categoryLabel: 'Operación y margen',
    title: 'Operaciones, carta y rentabilidad',
    tagline: 'Ordenamos recetas, compras, mermas y precios para que la venta se refleje en utilidad.',
    whenYouNeedIt:
      'Cuando vendes bien cada semana, pero al revisar el balance mensual la ganancia queda por debajo de lo esperado.',
    deliverables: [
      'Costeo exacto por receta, gramajes y control en cocina',
      'Revisión de carta para destacar los platos con mejor margen',
      'Rutina sencilla de inventarios, mermas y control de compras',
    ],
    photo: '/images/mg_pillar_operations.jpg',
    photoAlt: 'Dueño y chef revisando carta e ingredientes en cocina real',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero revisar operaciones, costos de recetas, mermas y rentabilidad de mi carta.',
  },
  {
    id: 'ia-agentes-automatizacion',
    category: 'ia_datos',
    categoryLabel: 'IA y datos',
    title: 'IA, alertas diarias y automatización',
    tagline: 'Herramientas simples que te avisan a tiempo y le quitan trabajo manual a tu equipo.',
    whenYouNeedIt:
      'Cuando te enteras de un problema de costos al cerrar el mes o pierdes horas cruzando hojas de Excel.',
    deliverables: [
      'Alertas cada mañana sobre alzas de insumos y mermas por local',
      'Asistentes de IA para reservas, preguntas frecuentes y reportes diarios',
      'Tableros claros en tu celular con ventas, costos y cumplimiento',
    ],
    photo: '/images/mg_pillar_data_ai.jpg',
    photoAlt: 'Escritorio directivo con tablero mirando el salón',
    partnerBadge: 'Respaldo Mentinno IA',
    diagnosticPrompt:
      'Me interesa activar alertas diarias, tableros claros o asistentes de IA en mi negocio.',
  },
  {
    id: 'investigacion-clientes-mercado',
    category: 'ia_datos',
    categoryLabel: 'IA y datos',
    title: 'Investigación de mercado y clientes',
    tagline: 'Datos reales de tus comensales y de tu zona antes de cambiar precios o invertir.',
    whenYouNeedIt:
      'Antes de ajustar tu carta, lanzar un nuevo concepto, abrir en otro sector o averiguar por qué bajaron las visitas.',
    deliverables: [
      'Estudio de competencia local, precios y comportamiento de consumo',
      'Análisis de clientes frecuentes, consumo promedio y motivos de pérdida',
      'Evaluación de demanda por horarios y ubicaciones antes de abrir',
    ],
    photo: '/images/mg_card_kitchen_precision.jpg',
    photoAlt: 'Cobre, hierro fundido y piedra pizarra en cocina',
    partnerBadge: 'Management Gourmet + Mentinno',
    diagnosticPrompt:
      'Necesito un estudio de mercado, precios o análisis de mis clientes.',
  },
  {
    id: 'mystery-shopping',
    category: 'experiencia',
    categoryLabel: 'Servicio y hoteles',
    title: 'Mystery shopping y auditoría de servicio',
    tagline: 'Evaluaciones incógnitas para ver cómo atienden a tus clientes cuando no estás en el local.',
    whenYouNeedIt:
      'Cuando manejas varios turnos o sucursales y necesitas cuidar que el servicio y la comida salgan igual siempre.',
    deliverables: [
      'Visitas incógnitas planificadas a sala, barra, delivery y salones de hotel',
      'Informe objetivo de tiempos, presentación, sabor y venta sugerida',
      'Capacitación práctica para jefes de sala y meseros sobre los hallazgos',
    ],
    photo: '/images/mg_scene_hotel_table.jpg',
    photoAlt: 'Comedor de hotel boutique preparado antes del servicio nocturno',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero implementar visitas incógnitas (mystery shopping) y evaluación de servicio.',
  },
  {
    id: 'hoteles-catering',
    category: 'experiencia',
    categoryLabel: 'Servicio y hoteles',
    title: 'Hoteles, alimentos y bebidas y catering',
    tagline: 'Control separado para que desayunos, bares, restaurantes y banquetes aporten utilidad.',
    whenYouNeedIt:
      'Cuando el área de alimentos del hotel opera como un gasto fijo o los eventos se cotizan sin saber el margen real.',
    deliverables: [
      'Estado de resultados claro por área (desayunos, bar, restaurante y eventos)',
      'Plantillas rápidas de cotización con personal, montaje y logística reales',
      'Plan comercial para atraer eventos corporativos y convenios fijos',
    ],
    photo: '/images/mg_scene_hotel_table.jpg',
    photoAlt: 'Salón de hotel boutique con iluminación cálida',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Dirijo un hotel o negocio de catering y quiero ordenar la rentabilidad de comidas y eventos.',
  },
  {
    id: 'marketing-crm-comunicacion',
    category: 'crecimiento',
    categoryLabel: 'Marketing y expansión',
    title: 'Marketing gastronómico, CRM y pauta',
    tagline: 'Campañas enfocadas en atraer comensales en los días y horarios donde te faltan mesas.',
    whenYouNeedIt:
      'Cuando tu cocina y tu servicio están listos y buscas aumentar reservas y visitas recurrentes con inversión medible.',
    deliverables: [
      'Pauta en Google, Instagram y TikTok medida por reservas y pedidos',
      'Base de clientes y reactivación periódica por WhatsApp y correo',
      'Comunicación visual y promociones enfocadas en tus platos más rentables',
    ],
    photo: '/images/mg_pillar_expansion.jpg',
    photoAlt: 'Comedor lleno durante el servicio nocturno',
    partnerBadge: 'New Media · Google Partner',
    diagnosticPrompt:
      'Quiero trabajar marketing gastronómico, CRM y campañas para aumentar reservas y ventas.',
  },
  {
    id: 'franquicias-expansion',
    category: 'crecimiento',
    categoryLabel: 'Marketing y expansión',
    title: 'Franquicias y apertura de sucursales',
    tagline: 'Procesos, manuales y números claros para abrir nuevos locales sin perder la calidad.',
    whenYouNeedIt:
      'Cuando tu negocio ya funciona bien y quieres crecer a nuevas sucursales o vender franquicias con orden.',
    deliverables: [
      'Manuales operativos claros de cocina, compras, servicio y supervisión',
      'Proyección financiera y retorno estimado para cada nueva apertura',
      'Modelo comercial y operativo listo para replicar como franquicia',
    ],
    photo: '/images/mg_card_multiunit_bar.jpg',
    photoAlt: 'Barra contemporánea de cadena gastronómica con lámparas cálidas',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero preparar mi marca para abrir nuevos locales o estructurar franquicias.',
  },
  {
    id: 'proyectos-acompanamiento',
    category: 'operacion',
    categoryLabel: 'Operación y margen',
    title: 'Proyectos nuevos y dirección 1 a 1',
    tagline: 'Acompañamiento directo en aperturas, relanzamientos y decisiones estratégicas.',
    whenYouNeedIt:
      'Cuando vas a lanzar un restaurante desde cero, reestructurar un grupo o necesitas criterio externo en tu directorio.',
    deliverables: [
      'Validación del concepto, inversión inicial y punto de equilibrio antes de abrir',
      'Seguimiento presencial y remoto durante el arranque o relanzamiento',
      'Sesiones periódicas de directorio con Juan Pablo Del Alcázar Ponce',
    ],
    photo: '/images/mg_scene_quito_dusk.jpg',
    photoAlt: 'Terraza ejecutiva con vista a Quito al anochecer',
    partnerBadge: 'Dirección ejecutiva',
    diagnosticPrompt:
      'Tengo un proyecto nuevo, relanzamiento o busco acompañamiento directivo 1 a 1.',
  },
];

export const PROJECT_TRACKS = [
  {
    type: 'Cadenas y franquicias internacionales',
    brands: "Krispy Kreme México · Crepes & Waffles · Applebee's · TGI Fridays",
    scope: 'Estándares de servicio, investigación de experiencia, analítica y marketing medible.',
  },
  {
    type: 'Restaurantes emblemáticos y grupos locales',
    brands: 'Segundo Muelle · Los Troncos · Cassave · Bhoga · Pícaro · CH Farina',
    scope: 'Ingeniería de carta, rentabilidad por local, control de costos y crecimiento comercial.',
  },
  {
    type: 'Hotelería, rooftops y marcas de alimentos',
    brands: 'Patio Andaluz · Hotel Carvallo · Vértigo Rooftop · Recetas Nestlé',
    scope: 'Rentabilidad de alimentos y bebidas, mystery shopping, investigación y estrategia digital.',
  },
];

export const FAQS = [
  {
    question: '¿En qué se diferencia Management Gourmet de un asesor de cocina o una agencia de publicidad?',
    answer:
      'Integramos en un mismo plan la parte financiera y operativa de cocina, la calidad del servicio en mesa, la analítica e IA con Mentinno y las campañas digitales con New Media. Así no tienes proveedores sueltos trabajando cada uno por su lado.',
  },
  {
    question: '¿Trabajan solo en Ecuador o también en otros países?',
    answer:
      'Nuestra oficina está en Quito (Cumbayá) y trabajamos con clientes en Ecuador, México y otros países de Latinoamérica, combinando visitas presenciales con seguimiento remoto sobre tus indicadores.',
  },
  {
    question: '¿Cómo empieza un proyecto y cuánto tiempo toma ver avances?',
    answer:
      'Empezamos con un diagnóstico de tu situación actual en ventas, costos y servicio. Con esa línea base definimos prioridades, probamos ajustes en un local o turno piloto y medimos resultados desde las primeras semanas.',
  },
  {
    question: '¿Puedo contratar solo un servicio puntual como mystery shopping, IA o marketing?',
    answer:
      'Sí. Puedes activar un solo frente según tu prioridad del momento. Cuando trabajamos marketing y pauta, revisamos primero que tu operación y tus horarios estén listos para atender bien a los nuevos clientes.',
  },
];
