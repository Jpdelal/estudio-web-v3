export const SITE = {
  name: 'Management Gourmet',
  tagline: 'Tu salón se llena cada noche. Tu ganancia debería notarlo.',
  description:
    'Consultoría cercana, números claros, investigación, mystery shopping, marketing e inteligencia artificial aplicada para restaurantes, hoteles, cadenas y franquicias en Ecuador y Latinoamérica. Respaldo de Mentinno y New Media desde 2005.',
  url: 'https://www.managementgourmet.com',
  email: 'ecuador@managementgourmet.com',
  phoneDisplay: '098 754 5519',
  phoneE164: '+593987545519',
  whatsappNumber: '593987545519',
  address: 'La Rioja 8, Cumbayá, Quito, Ecuador',
  director: 'Juan Pablo Del Alcázar Ponce',
  foundedYear: '2005',
};

export const NAV_LINKS = [
  { label: 'Tu negocio', href: '/#segmentos' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Dónde se va la plata', href: '/#calculadora' },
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
    categoryLabel: 'Operación y ganancia',
    title: 'Operaciones, carta y rentabilidad',
    tagline: 'Que cada plato que sale de cocina deje la utilidad que debería.',
    whenYouNeedIt:
      'Cuando tus mesas se llenan, el equipo trabaja al límite, pero al cerrar el mes la ganancia no cuadra.',
    deliverables: [
      'Costeo real por receta y pesaje en cocina',
      'Rediseño de carta para vender más de los platos que sí rinden',
      'Control sencillo de mermas, inventarios y compras a proveedores',
    ],
    photo: '/images/mg_pillar_operations.jpg',
    photoAlt: 'Dueño y chef revisando carta e ingredientes en cocina real',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero ordenar operaciones, costos de recetas, mermas y rentabilidad de mi carta.',
  },
  {
    id: 'ia-agentes-automatizacion',
    category: 'ia_datos',
    categoryLabel: 'IA e investigación',
    title: 'IA, agentes y automatización práctica',
    tagline: 'Que la tecnología haga lo repetitivo y tu equipo atienda personas.',
    whenYouNeedIt:
      'Cuando descubres los desvíos recién el día 5 del mes siguiente o pierdes horas cruzando hojas de Excel.',
    deliverables: [
      'Alertas automáticas cada mañana sobre alzas de insumos y mermas por local',
      'Agentes de IA para reservas, consultas repetitivas y reportes diarios',
      'Tableros claros en tu celular sin sistemas complicados',
    ],
    photo: '/images/mg_pillar_data_ai.jpg',
    photoAlt: 'Escritorio directivo con tablero en naranja brasa mirando el salón',
    partnerBadge: 'Respaldo Mentinno IA',
    diagnosticPrompt:
      'Me interesa implementar alertas automáticas, tableros claros o agentes de IA en mi negocio.',
  },
  {
    id: 'investigacion-clientes-mercado',
    category: 'ia_datos',
    categoryLabel: 'IA e investigación',
    title: 'Investigación de mercado y clientes',
    tagline: 'Saber quién sostiene tu negocio, qué valora y quién dejó de venir.',
    whenYouNeedIt:
      'Antes de cambiar precios, lanzar un nuevo plato, abrir en otra zona o entender por qué bajó la frecuencia.',
    deliverables: [
      'Estudios de mercado, competencia local y disposición real de pago',
      'Análisis de clientes frecuentes, ticket promedio y motivos de fuga',
      'Evaluación de demanda por zonas y horarios antes de invertir',
    ],
    photo: '/images/mg_card_kitchen_precision.jpg',
    photoAlt: 'Cobre, hierro fundido y piedra pizarra reflejando precisión',
    partnerBadge: 'Management Gourmet + Mentinno',
    diagnosticPrompt:
      'Necesito investigación de mercado, precios o análisis profundo de mis clientes.',
  },
  {
    id: 'mystery-shopping',
    category: 'experiencia',
    categoryLabel: 'Experiencia y hoteles',
    title: 'Mystery shopping y auditoría de servicio',
    tagline: 'Ver lo que vive tu cliente un martes por la noche cuando no estás presente.',
    whenYouNeedIt:
      'Cuando quieres cuidar la consistencia entre locales o elevar la experiencia real en restaurantes y hoteles.',
    deliverables: [
      'Visitas incógnitas planificadas a sala, barra, delivery y salones de hotel',
      'Medición objetiva de tiempos, presentación, sabor y venta sugerida',
      'Plan corto de entrenamiento para jefes de sala y meseros',
    ],
    photo: '/images/mg_scene_hotel_table.jpg',
    photoAlt: 'Comedor de hotel boutique preparado antes del servicio nocturno',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero implementar un programa de mystery shopping y evaluación real de servicio.',
  },
  {
    id: 'hoteles-catering',
    category: 'experiencia',
    categoryLabel: 'Experiencia y hoteles',
    title: 'Hoteles, alimentos y bebidas y catering',
    tagline: 'Que cada desayuno, bar y banquete aporte ganancia y prestigio.',
    whenYouNeedIt:
      'Cuando el área de comidas del hotel se percibe como gasto fijo o cada evento se cotiza a ojo.',
    deliverables: [
      'Números separados por punto de venta (desayunos, bar, restaurante, salones)',
      'Plantillas ágiles de cotización con personal, montaje y logística reales',
      'Estrategia para convertir clientes de eventos en convenios corporativos fijos',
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
    tagline: 'Llenar las mesas que te convienen en los horarios que te faltan.',
    whenYouNeedIt:
      'Cuando tu operación ya está ordenada y quieres atraer clientes rentables sin quemar presupuesto en anuncios vacíos.',
    deliverables: [
      'Campañas en Google y redes enfocadas en reservas y visitas reales',
      'Programas de clientes frecuentes y reactivación por WhatsApp y correo',
      'Contenido y comunicación que destacan tus platos con mayor margen',
    ],
    photo: '/images/mg_pillar_expansion.jpg',
    photoAlt: 'Comedor lleno y próspero durante el servicio nocturno',
    partnerBadge: 'New Media · Google Partner',
    diagnosticPrompt:
      'Quiero trabajar marketing gastronómico, CRM y campañas con foco en mesas rentables.',
  },
  {
    id: 'franquicias-expansion',
    category: 'crecimiento',
    categoryLabel: 'Marketing y expansión',
    title: 'Franquicias y expansión multilocal',
    tagline: 'Abrir más locales sin que se caiga la calidad ni la ganancia.',
    whenYouNeedIt:
      'Cuando tu primer o segundo local funciona bien y quieres crecer sin improvisar ni perder el control.',
    deliverables: [
      'Manuales claros de cocina, compras, servicio y control diario',
      'Modelo financiero y caso de inversión por cada nueva apertura',
      'Estructuración comercial y legal de franquicia lista para replicar',
    ],
    photo: '/images/mg_card_multiunit_bar.jpg',
    photoAlt: 'Barra contemporánea de cadena gastronómica con lámparas de cobre',
    partnerBadge: 'Management Gourmet',
    diagnosticPrompt:
      'Quiero preparar mi marca para abrir nuevos locales o estructurar franquicias.',
  },
  {
    id: 'proyectos-acompanamiento',
    category: 'operacion',
    categoryLabel: 'Operación y ganancia',
    title: 'Proyectos a medida y dirección 1 a 1',
    tagline: 'Acompañamiento directo para aperturas, relanzamientos y decisiones clave.',
    whenYouNeedIt:
      'Cuando vas a abrir un concepto desde cero, reestructurar un grupo o necesitas un socio de criterio en tu directorio.',
    deliverables: [
      'Concepto de negocio, viabilidad financiera y proyección realista antes de invertir',
      'Acompañamiento presencial y remoto durante el arranque o transformación',
      'Sesiones directivas periódicas con Juan Pablo Del Alcázar Ponce',
    ],
    photo: '/images/mg_scene_quito_dusk.jpg',
    photoAlt: 'Terraza ejecutiva con vista a Quito al anochecer',
    partnerBadge: 'Dirección ejecutiva',
    diagnosticPrompt:
      'Tengo un proyecto nuevo, relanzamiento o necesito acompañamiento directivo 1 a 1.',
  },
];

export const PROJECT_TRACKS = [
  {
    type: 'Cadenas y franquicias internacionales',
    brands: "Krispy Kreme México · Crepes & Waffles · Applebee's · TGI Fridays",
    scope: 'Estándares de servicio, investigación de experiencia, analítica y marketing de resultados.',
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
    question: '¿En qué se diferencia Management Gourmet de un chef asesor o una agencia normal?',
    answer:
      'Un chef mejora el plato y una agencia atrae tráfico. Nosotros conectamos cocina, atención en mesa, números claros, datos e IA de Mentinno y marketing de New Media bajo un solo equipo para que el resultado se note en tu cuenta bancaria.',
  },
  {
    question: '¿Trabajan solo en Ecuador o también en otros países?',
    answer:
      'Nuestra base está en Quito (Cumbayá) y acompañamos proyectos en Ecuador, México y otros países de Latinoamérica combinando visitas presenciales, trabajo sobre tus números y seguimiento continuo.',
  },
  {
    question: '¿Cómo empieza un proyecto y cuánto tiempo toma ver resultados?',
    answer:
      'Todo arranca con una conversación de diagnóstico y una foto real de tu situación actual. A partir de ahí definimos prioridades concretas, probamos en un local o área piloto y avanzamos con metas claras desde las primeras semanas.',
  },
  {
    question: '¿Puedo contratar solo un servicio puntual como mystery shopping, IA o marketing?',
    answer:
      'Sí. Cada servicio funciona por separado o como un plan completo. En el caso de marketing y pauta, siempre revisamos primero que tu cocina y tu equipo estén listos para atender bien la demanda que vamos a generar.',
  },
];
