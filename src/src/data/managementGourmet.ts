export const SITE = {
  name: 'Management Gourmet',
  tagline: 'Inteligencia y rentabilidad para cadenas, restaurantes y hoteles',
  description:
    'Consultoría estratégica, analítica de negocios e inteligencia artificial aplicada para cadenas, restaurantes, hoteles, franquicias y conglomerados HORECA. Respaldo de Mentinno y New Media desde 2005.',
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
  { label: 'Segmentos', href: '/#segmentos' },
  { label: 'Pilares', href: '/#pilares' },
  { label: 'Metodología', href: '/#metodologia' },
  { label: 'Autoridad', href: '/#autoridad' },
  { label: 'Conocimiento', href: '/#conocimiento' },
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

export interface HorecaSegment {
  id: string;
  label: string;
  shortLabel: string;
  frictionTitle: string;
  friction: string;
  interventionTitle: string;
  intervention: string;
  outcomeTitle: string;
  outcome: string;
  kpiFocus: string;
}

export const HORECA_SEGMENTS: HorecaSegment[] = [
  {
    id: 'cadenas',
    label: 'Cadenas y franquicias',
    shortLabel: 'Cadenas y franquicias',
    frictionTitle: 'Cada local vende, compra y gasta distinto',
    friction:
      'Sin visibilidad estandarizada, la desviación de margen y merma aparece recién al cierre de mes, cuando ya no se puede corregir.',
    interventionTitle: 'Una sola forma de operar con datos',
    intervention:
      'Estándares operativos, tablero comparativo por local, auditoría de experiencia y agentes de IA que alertan desvíos antes del cierre.',
    outcomeTitle: 'Crecer sin diluir el margen',
    outcome:
      'Escalas nuevas aperturas y franquicias con un modelo probado y su retorno de inversión calculado.',
    kpiFocus: 'Margen EBITDA por local y consistencia operativa',
  },
  {
    id: 'restaurantes',
    label: 'Restaurantes y comida rápida (QSR)',
    shortLabel: 'Restaurantes y QSR',
    frictionTitle: 'La sala se llena y la utilidad no aparece',
    friction:
      'Aumentan las ventas en salón y delivery, pero el equipo trabaja más cada mes y el resultado neto sigue estancado.',
    interventionTitle: 'Carta, recetas y costos bajo control',
    intervention:
      'Ingeniería de menú, costeo real por plato, control de mermas y automatización de reportes diarios de cocina y caja.',
    outcomeTitle: 'Un negocio que no depende solo de ti',
    outcome:
      'Sabes qué platos sostienen el negocio y recuperas tiempo para dirigir, innovar o abrir el siguiente concepto.',
    kpiFocus: 'Costo de alimentos (Food Cost) y utilidad neta',
  },
  {
    id: 'hoteles',
    label: 'Hoteles y alimentos y bebidas (A&B)',
    shortLabel: 'Hoteles y A&B',
    frictionTitle: 'Alimentos y bebidas se percibe como un costo',
    friction:
      'Desayunos, bar, restaurante y banquetes comparten gastos y dirección no ve el resultado financiero real de cada punto de venta.',
    interventionTitle: 'Estado de resultados por punto de venta',
    intervention:
      'Rentabilidad separada por centro de consumo, evaluación de servicio con mystery shopping y formación directiva del equipo.',
    outcomeTitle: 'Una mesa que aporta margen y prestigio',
    outcome:
      'La operación gastronómica genera utilidad propia y se convierte en una razón clave para elegir el hotel.',
    kpiFocus: 'Rentabilidad por centro de consumo y satisfacción huésped',
  },
  {
    id: 'conglomerados',
    label: 'Conglomerados de alimentos y catering',
    shortLabel: 'Catering y conglomerados',
    frictionTitle: 'Cada evento o contrato se cotiza desde cero',
    friction:
      'Sin modelos reales de personal, montaje y logística, el contrato de mayor volumen suele terminar siendo el que menos margen deja.',
    interventionTitle: 'Costeo ágil y analítica de portafolio',
    intervention:
      'Plantillas estandarizadas de costeo integral, reglas de aprobación comercial y análisis de rentabilidad por cuenta y línea.',
    outcomeTitle: 'Elegir los contratos que sí convienen',
    outcome:
      'Proteges el margen en cada propuesta y conviertes clientes corporativos en convenios recurrentes.',
    kpiFocus: 'Margen por evento y recurrencia corporativa',
  },
];

export const ADVANTAGES = [
  {
    code: '01',
    title: 'Dirección de nivel gerencial',
    description:
      'Trabajamos junto a dueños, gerentes generales y directorios sobre las decisiones financieras y operativas que mueven el negocio.',
  },
  {
    code: '02',
    title: 'Analítica e IA que tu equipo sí usa',
    description:
      'Herramientas prácticas de datos, alertas y automatización diseñadas para cocina, sala y administración, sin complejidad innecesaria.',
  },
  {
    code: '03',
    title: 'Ecosistema integrado bajo una sola dirección',
    description:
      'Consultoría sectorial de Management Gourmet, analítica e IA de Mentinno y performance de New Media con un único responsable.',
  },
  {
    code: '04',
    title: 'Capacidad instalada permanente',
    description:
      'Transferimos metodología, tableros y criterio para que tu equipo opere el modelo con autonomía y sostenga los resultados.',
  },
];

export interface Pillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  specialties: string[];
  diagnosticPrompt: string;
}

export const PILLARS: Pillar[] = [
  {
    id: 'rentabilidad',
    number: 'Pilar 01',
    title: 'Operaciones, rentabilidad y control multilocal',
    summary:
      'Convertimos el volumen de ventas en utilidad predecible mediante estándares replicables, ingeniería de menú y control financiero por punto de venta.',
    deliverables: [
      'Ingeniería de carta y costeo exacto por receta',
      'Tableros comparativos de margen por local y turno',
      'Evaluación de experiencia con mystery shopping basado en evidencia',
    ],
    specialties: ['Operaciones y rentabilidad', 'Hoteles y catering', 'Mystery Shopping'],
    diagnosticPrompt:
      'Interés en Pilar 01 (Operaciones, rentabilidad y control multilocal): busco mejorar margen, costos y estandarización.',
  },
  {
    id: 'inteligencia-ia',
    number: 'Pilar 02',
    title: 'Inteligencia de mercado, analítica e IA aplicada',
    summary:
      'Aplicamos la arquitectura de datos e inteligencia artificial de Mentinno a problemas concretos de cocina, inventarios, sala y comportamiento de clientes.',
    deliverables: [
      'Agentes de IA que alertan desvíos de merma y costo antes del cierre',
      'Analítica de frecuencia, ticket promedio y fuga de clientes',
      'Automatización de reportes operativos y pronósticos de demanda',
    ],
    specialties: ['IA, agentes y automatización', 'Inteligencia de clientes y mercado'],
    diagnosticPrompt:
      'Interés en Pilar 02 (Analítica, inteligencia de clientes e IA aplicada): busco automatizar alertas y decisiones con datos.',
  },
  {
    id: 'expansion',
    number: 'Pilar 03',
    title: 'Expansión, franquicias y demanda rentable',
    summary:
      'Preparamos modelos listos para abrir nuevos puntos de venta sin perder estándar ni utilidad, activando marketing y CRM cuando la operación está lista.',
    deliverables: [
      'Estructuración financiera y manuales operativos de franquicia',
      'Modelos de evaluación de ubicaciones y caso de inversión por apertura',
      'Estrategia de CRM y adquisición rentable junto a New Media',
    ],
    specialties: ['Franquicias y expansión', 'Marketing y comunicación'],
    diagnosticPrompt:
      'Interés en Pilar 03 (Franquicias, expansión y demanda rentable): busco estructurar crecimiento o captar demanda con margen.',
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Línea base',
    description:
      'Medimos tu punto de partida real en margen, costo de alimentos, ticket promedio, mermas, rotación y consistencia de servicio.',
  },
  {
    step: '02',
    title: 'Caso de inversión',
    description:
      'Comparamos inversión requerida, beneficio esperado y riesgo en escenarios prudentes antes de comprometer recursos.',
  },
  {
    step: '03',
    title: 'Piloto controlado',
    description:
      'Validamos procesos, tableros o agentes de IA en un local, turno o línea específica antes de desplegar a toda la red.',
  },
  {
    step: '04',
    title: 'Escala y seguimiento',
    description:
      'Ampliamos lo que demostró retorno medible y auditamos periódicamente que el resultado se sostenga en tu operación.',
  },
];

export const BRIEFINGS = [
  {
    category: 'IA y automatización HORECA',
    readTime: 'Lectura ejecutiva · 5 min',
    title: 'Dónde generan ahorro real los agentes de IA en cadenas de restaurantes',
    summary:
      'Cómo pasar de reportes tardíos en hojas de cálculo a alertas diarias sobre mermas, desviaciones de receta y compras por local.',
    href: '/#diagnostico',
    cta: 'Solicitar sesión sobre IA en HORECA',
    prompt:
      'Quisiera conversar sobre cómo aplicar agentes de IA y alertas de merma/costos en mi operación HORECA.',
  },
  {
    category: 'Finanzas y carta',
    readTime: 'Lectura ejecutiva · 4 min',
    title: 'Ingeniería de menú: platos populares que erosionan tu utilidad neta',
    summary:
      'Metodología práctica para cruzar popularidad, margen de contribución y complejidad de cocina sin sacrificar percepción de valor.',
    href: '/#diagnostico',
    cta: 'Evaluar rentabilidad de mi carta',
    prompt:
      'Quisiera evaluar la ingeniería de menú y rentabilidad real de los platos de mi operación.',
  },
  {
    category: 'Franquicias y escala',
    readTime: 'Lectura ejecutiva · 6 min',
    title: 'Cinco estándares obligatorios antes de abrir tu siguiente local o franquicia',
    summary:
      'Qué indicadores financieros, operativos y de control de experiencia deben estar resueltos para multiplicar ventas sin multiplicar caos.',
    href: '/#diagnostico',
    cta: 'Revisar preparación para expandir',
    prompt:
      'Quisiera revisar la preparación financiera y operativa de mi marca para expandir locales o franquiciar.',
  },
];

export const FAQS = [
  {
    question: '¿Qué hace diferente a Management Gourmet frente a una consultora gastronómica tradicional?',
    answer:
      'Unimos criterio operativo de cocina y sala con finanzas, analítica de datos e inteligencia artificial aplicada de Mentinno. No entregamos informes teóricos: acompañamos la implementación con indicadores medibles en tu estado de resultados.',
  },
  {
    question: '¿Trabajan únicamente en Ecuador?',
    answer:
      'Nuestra sede está en Quito (Cumbayá) y atendemos proyectos en distintos países de Latinoamérica combinando diagnóstico en sitio, arquitectura de datos y seguimiento remoto estructurado.',
  },
  {
    question: '¿Cómo empieza un proyecto de consultoría?',
    answer:
      'Con una primera conversación de diagnóstico ejecutivo y una revisión inicial de tus datos y operación. A partir de ahí presentamos prioridades concretas, alcance, cronograma e inversión estimada.',
  },
  {
    question: '¿El marketing digital está incluido desde el inicio?',
    answer:
      'Es un complemento estratégico. A través de New Media (Google Partner) activamos campañas y CRM cuando la operación está preparada para atender con consistencia y margen la demanda adicional.',
  },
];
