export type DimensionCode =
  | 'agua'
  | 'suelo_alimentos'
  | 'biodiversidad_territorio'
  | 'energia_clima'
  | 'habitat_construccion'
  | 'residuos_circularidad'
  | 'economia_produccion'
  | 'comunidad_gobernanza'
  | 'salud_cultura_bienestar';

export type UserScaleId =
  | 'hogar'
  | 'barrio'
  | 'escuela'
  | 'finca'
  | 'organizacion'
  | 'facilitador';

export type TerritoryTag =
  | 'arid'
  | 'high_solar_radiation'
  | 'irrigated_valley'
  | 'urban_heat'
  | 'mountain'
  | 'strong_winds'
  | 'frost_risk'
  | 'humid_excess';

export type ValidationLevel = 'community' | 'practitioner' | 'technical' | 'official';

export interface DimensionInfo {
  code: DimensionCode;
  name: string;
  question: string;
  color: string;
  shortLabel: string;
}

export const DIMENSIONS: DimensionInfo[] = [
  {
    code: 'agua',
    name: 'Agua',
    shortLabel: 'Agua',
    question: '¿Cómo cuidamos, captamos, usamos y devolvemos el agua?',
    color: '#2A6F97'
  },
  {
    code: 'suelo_alimentos',
    name: 'Suelo y alimentos',
    shortLabel: 'Suelo',
    question: '¿Cómo regeneramos el suelo y producimos alimentos sanos?',
    color: '#7A5230'
  },
  {
    code: 'biodiversidad_territorio',
    name: 'Biodiversidad y territorio',
    shortLabel: 'Biodiversidad',
    question: '¿Cómo restauramos y protegemos la vida del lugar?',
    color: '#3E7C4F'
  },
  {
    code: 'energia_clima',
    name: 'Energía y clima',
    shortLabel: 'Energía',
    question: '¿Cómo reducimos demanda y generamos energía limpia?',
    color: '#D98B26'
  },
  {
    code: 'habitat_construccion',
    name: 'Hábitat y construcción',
    shortLabel: 'Hábitat',
    question: '¿Cómo habitamos con menor impacto y mayor confort térmico?',
    color: '#8C6A4F'
  },
  {
    code: 'residuos_circularidad',
    name: 'Residuos y circularidad',
    shortLabel: 'Circularidad',
    question: '¿Cómo cerramos ciclos de materiales y nutrientes?',
    color: '#6C8E4E'
  },
  {
    code: 'economia_produccion',
    name: 'Economía y producción',
    shortLabel: 'Economía',
    question: '¿Cómo sostenemos medios de vida justos y resilientes?',
    color: '#9C6D1E'
  },
  {
    code: 'comunidad_gobernanza',
    name: 'Comunidad y gobernanza',
    shortLabel: 'Comunidad',
    question: '¿Cómo decidimos, cuidamos y organizamos colectivamente?',
    color: '#4C6FA5'
  },
  {
    code: 'salud_cultura_bienestar',
    name: 'Salud, cultura y bienestar',
    shortLabel: 'Bienestar',
    question: '¿Cómo cuidamos cuerpo, mente, vínculos y sentido?',
    color: '#9C5C8A'
  }
];

export interface MaturityLevel {
  id: 'inicio' | 'en_desarrollo' | 'consolidado';
  label: string;
  color: string;
  description: string;
}

export function getMaturityLevel(score: number): MaturityLevel {
  if (score >= 70) {
    return {
      id: 'consolidado',
      label: 'Consolidado',
      color: '#1F5C3F',
      description: 'Base sólida lista para profundizar o compartir en comunidad.'
    };
  }
  if (score >= 40) {
    return {
      id: 'en_desarrollo',
      label: 'En desarrollo',
      color: '#B57B1C',
      description: 'Prácticas en marcha que pueden potenciarse con diseño incremental.'
    };
  }
  return {
    id: 'inicio',
    label: 'Inicio',
    color: '#B6493E',
    description: 'Oportunidad inmediata para una primera acción viable menor a 30 min.'
  };
}

export interface UserProfileSpec {
  id: UserScaleId;
  label: string;
  roleSummary: string;
  typicalScale: string;
  priorityFocus: string;
  recommendedInitialPath: string;
  defaultAreaM2: number;
  defaultHouseholdPeople: number;
  constraintsNote: string;
}

export const USER_PROFILES: UserProfileSpec[] = [
  {
    id: 'hogar',
    label: 'Hogar / Persona',
    roleSummary: 'Patio, balcón, terraza o vivienda urbana y periurbana.',
    typicalScale: '10 a 400 m² · Zonas 0–2',
    priorityFocus: 'Acciones < 30 min, ahorro de agua, compostera doméstica y confort térmico.',
    recommendedInitialPath: 'agua-que-vuelve',
    defaultAreaM2: 65,
    defaultHouseholdPeople: 3,
    constraintsNote: 'Bajo presupuesto y poco tiempo semanal disponible.'
  },
  {
    id: 'barrio',
    label: 'Barrio / Comunidad',
    roleSummary: 'Vecinos, plazas, centros barriales o composteras comunitarias.',
    typicalScale: 'Escala vecinal · Zonas 1–4',
    priorityFocus: 'Puntos circulares, bancos de semillas, mapeo colectivo y mingas.',
    recommendedInitialPath: 'barrio-circular',
    defaultAreaM2: 450,
    defaultHouseholdPeople: 25,
    constraintsNote: 'Requiere acuerdos de convivencia, roles claros y mantenimiento compartido.'
  },
  {
    id: 'escuela',
    label: 'Escuela / Institución',
    roleSummary: 'Patio escolar, huerta pedagógica y participación de familias.',
    typicalScale: '150 a 2.000 m² · Aula viva',
    priorityFocus: 'Continuidad en vacaciones, seguridad infantil y aprendizaje medible.',
    recommendedInitialPath: 'suelo-vivo',
    defaultAreaM2: 180,
    defaultHouseholdPeople: 40,
    constraintsNote: 'Necesita permisos institucionales y riego automatizado en receso escolar.'
  },
  {
    id: 'finca',
    label: 'Finca / Productor rural',
    roleSummary: 'Producción agroecológica, monte, chacra o establecimiento bajo riego.',
    typicalScale: '1 a 50+ ha · Zonas 1–5',
    priorityFocus: 'Eficiencia hídrica por parcela, cortavientos, regeneración de suelo y diversidad.',
    recommendedInitialPath: 'territorio-resiliente',
    defaultAreaM2: 320,
    defaultHouseholdPeople: 6,
    constraintsNote: 'Prioriza viabilidad económica, pendiente, salinidad y trabajo offline en campo.'
  },
  {
    id: 'organizacion',
    label: 'Organización / Municipio',
    roleSummary: 'ONG, cooperativas, consorcios de regantes o gobiernos locales.',
    typicalScale: 'Cuenca / Departamento · Red multi-proyecto',
    priorityFocus: 'Datos agregados anonimizados, convocatorias, curaduría y metas territoriales.',
    recommendedInitialPath: 'barrio-circular',
    defaultAreaM2: 600,
    defaultHouseholdPeople: 80,
    constraintsNote: 'Requiere trazabilidad metodológica, privacidad Ley 25.326 y reportes claros.'
  },
  {
    id: 'facilitador',
    label: 'Facilitador / Técnico',
    roleSummary: 'Diseñador, docente o extensionista que acompaña procesos locales.',
    typicalScale: 'Multi-predio · Validación y diseño',
    priorityFocus: 'Metodologías SADIMET/Yeomans, revisión técnica de fichas y acompañamiento.',
    recommendedInitialPath: 'disena-tu-lugar',
    defaultAreaM2: 120,
    defaultHouseholdPeople: 4,
    constraintsNote: 'Articula saberes locales con rigor técnico y niveles de validación.'
  }
];

export interface BioregionProfile {
  id: string;
  name: string;
  provinceOrRegion: string;
  climate: string;
  rainfallMmPerYear: number;
  stormConcentrationFactor: number;
  dailyWaterNeedLitersPerPerson: number;
  tags: TerritoryTag[];
  endogenousSummary: string;
  priorityRisks: string[];
  recommendedNativeSpeciesIds: string[];
}

export const BIOREGIONS: BioregionProfile[] = [
  {
    id: 'san_juan_oasis',
    name: 'San Juan — Oasis y Monte Árido',
    provinceOrRegion: 'San Juan · Cuyo Norte',
    climate: 'Árido continental de montaña, oasis bajo riego',
    rainfallMmPerYear: 94,
    stormConcentrationFactor: 0.28,
    dailyWaterNeedLitersPerPerson: 140,
    tags: ['arid', 'high_solar_radiation', 'irrigated_valley', 'urban_heat', 'strong_winds'],
    endogenousSummary:
      'Escasez hídrica estructural (94 mm/año concentrados en eventos estivales), alta heliofanía, suelos salinos y viento Zonda. Prioriza infiltración, mulching grueso, cortavientos filtrantes y sombra pasiva.',
    priorityRisks: ['Estrés hídrico severo', 'Viento Zonda', 'Isla de calor urbana', 'Salinización superficial'],
    recommendedNativeSpeciesIds: ['algarrobo', 'acacia_visco', 'jarilla', 'atamisqui', 'chanar']
  },
  {
    id: 'cuyo_piedemonte',
    name: 'Mendoza y San Luis — Piedemonte y Valles',
    provinceOrRegion: 'Región Cuyo',
    climate: 'Semiárido a árido con amplitud térmica marcada',
    rainfallMmPerYear: 230,
    stormConcentrationFactor: 0.24,
    dailyWaterNeedLitersPerPerson: 135,
    tags: ['arid', 'high_solar_radiation', 'mountain', 'strong_winds', 'frost_risk'],
    endogenousSummary:
      'Dependencia de deshielo y acequias, heladas tardías primaverales y vientos secos descendentes. Exige retención en curvas de nivel (Keyline), reparos térmicos y cultivos rústicos.',
    priorityRisks: ['Heladas tardías', 'Aluviones de verano', 'Viento Zonda'],
    recommendedNativeSpeciesIds: ['algarrobo', 'chanar', 'jarilla', 'romero', 'vicia']
  },
  {
    id: 'pampa_humeda',
    name: 'Pampa Húmeda y Periurbano Central',
    provinceOrRegion: 'Buenos Aires · Córdoba Este · Santa Fe',
    climate: 'Templado pampeano subhúmedo a húmedo',
    rainfallMmPerYear: 980,
    stormConcentrationFactor: 0.14,
    dailyWaterNeedLitersPerPerson: 120,
    tags: ['urban_heat', 'humid_excess', 'frost_risk'],
    endogenousSummary:
      'Buena pluviometría anual con eventos intensos y compactación urbana/agrícola. Prioriza drenaje infiltrante, manejo de excesos pluviales, cobertura viva todo el año y huertas biointensivas.',
    priorityRisks: ['Anegamiento puntual', 'Pérdida de materia orgánica', 'Isla de calor'],
    recommendedNativeSpeciesIds: ['vicia', 'acelga', 'menta', 'rucula', 'romero']
  },
  {
    id: 'patagonia_andina',
    name: 'Patagonia Andina y Estepa Fría',
    provinceOrRegion: 'Río Negro · Neuquén · Chubut',
    climate: 'Frío seco a subhúmedo de montaña con vientos del oeste',
    rainfallMmPerYear: 420,
    stormConcentrationFactor: 0.16,
    dailyWaterNeedLitersPerPerson: 115,
    tags: ['mountain', 'strong_winds', 'frost_risk'],
    endogenousSummary:
      'Estación de crecimiento corta, vientos persistentes del oeste y heladas frecuentes. Exige cortavientos multiestrato, invernaderos pasivos adosados, captura invernal de agua y masa térmica.',
    priorityRisks: ['Heladas prolongadas', 'Viento constante', 'Sequía estival'],
    recommendedNativeSpeciesIds: ['romero', 'menta', 'acelga', 'vicia']
  },
  {
    id: 'yungas_subtropical',
    name: 'NOA / Yungas y Valles Subtropicales',
    provinceOrRegion: 'Tucumán · Salta · Jujuy',
    climate: 'Subtropical serrano con estación seca invernal',
    rainfallMmPerYear: 1150,
    stormConcentrationFactor: 0.22,
    dailyWaterNeedLitersPerPerson: 125,
    tags: ['mountain', 'humid_excess', 'high_solar_radiation'],
    endogenousSummary:
      'Lluvias estivales intensas en ladera y período seco marcado en invierno. Prioriza agroforestería sintrópica estratificada, zanjas de desvío e infiltración y bancos de almacenamiento seco.',
    priorityRisks: ['Erosión hídrica en pendiente', 'Seca invernal', 'Lavado de nutrientes'],
    recommendedNativeSpeciesIds: ['acacia_visco', 'pimiento', 'acelga', 'vicia']
  }
];

export interface DiagnosticOption {
  value: string;
  label: string;
  hint?: string;
}

export interface DiagnosticQuestion {
  key: string;
  stepGroup: 'contexto' | 'agua' | 'suelo' | 'energia_comunidad';
  prompt: string;
  helpText: string;
  options: DiagnosticOption[];
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    key: 'space_type',
    stepGroup: 'contexto',
    prompt: '¿Qué tipo de espacio vas a diseñar?',
    helpText: 'Define las soluciones viables según escala y tenencia.',
    options: [
      { value: 'balcon_terraza', label: 'Balcón o terraza' },
      { value: 'patio_urbano', label: 'Patio o fondo urbano' },
      { value: 'espacio_comunitario', label: 'Espacio barrial o escolar' },
      { value: 'chacra_finca', label: 'Chacra o finca productiva' },
      { value: 'no_se', label: 'No sé / todavía estoy definiéndolo' }
    ]
  },
  {
    key: 'area_band',
    stepGroup: 'contexto',
    prompt: '¿Cuánta superficie aproximada tiene el sector a trabajar?',
    helpText: 'No necesitás medida exacta para empezar.',
    options: [
      { value: 'menos_20', label: 'Menos de 20 m²' },
      { value: '20_a_150', label: 'Entre 20 y 150 m²' },
      { value: '150_a_1000', label: 'Entre 150 y 1.000 m²' },
      { value: 'mas_1000', label: 'Más de 1.000 m²' },
      { value: 'no_se', label: 'No sé' }
    ]
  },
  {
    key: 'water_source',
    stepGroup: 'agua',
    prompt: '¿Cuál es tu fuente principal de agua para riego o uso del lugar?',
    helpText: 'Permite detectar dependencias críticas antes de plantar.',
    options: [
      { value: 'red_municipal', label: 'Red municipal / agua potable' },
      { value: 'acequia_riego', label: 'Acequia, turno de riego o canal' },
      { value: 'pozo_perforacion', label: 'Pozo o perforación' },
      { value: 'lluvia_mixta', label: 'Captación de lluvia o mixta' },
      { value: 'no_se', label: 'No sé con certeza' }
    ]
  },
  {
    key: 'irrigation_method',
    stepGroup: 'agua',
    prompt: '¿Cómo regás hoy?',
    helpText: 'En zonas áridas o ventosas el método de riego define hasta 60% de pérdida por evaporación.',
    options: [
      { value: 'goteo', label: 'Riego por goteo o localizado' },
      { value: 'regadera_balde', label: 'Regadera o balde puntual' },
      { value: 'aspersion', label: 'Aspersión' },
      { value: 'manguera_manual', label: 'Manguera manual o manto abierto' },
      { value: 'sin_riego', label: 'Todavía no riego' },
      { value: 'no_se', label: 'No sé' }
    ]
  },
  {
    key: 'sun_hours',
    stepGroup: 'energia_comunidad',
    prompt: '¿Cuántas horas de sol directo recibe el sector principal en verano?',
    helpText: 'Guía tanto la ubicación de huerta como el confort térmico.',
    options: [
      { value: 'mas_6', label: 'Más de 6 horas de sol directo' },
      { value: '3_a_6', label: 'Entre 3 y 6 horas (parcial)' },
      { value: 'menos_3', label: 'Menos de 3 horas (sombra)' },
      { value: 'no_se', label: 'No sé — necesito mapear sombras' }
    ]
  },
  {
    key: 'soil_state',
    stepGroup: 'suelo',
    prompt: '¿Cómo describirías el estado actual del suelo?',
    helpText: 'Podés responder por observación simple: color, dureza o presencia de costra.',
    options: [
      { value: 'fertile', label: 'Suelto, oscuro, con vida visible' },
      { value: 'intermedio', label: 'Medio: algo duro o pobre en materia orgánica' },
      { value: 'degradado', label: 'Compactado, desnudo, arenoso o con halo salino' },
      { value: 'macetas', label: 'Solo trabajo en macetas o cajones' },
      { value: 'no_se', label: 'No sé — quiero evaluarlo' }
    ]
  },
  {
    key: 'organic_separation',
    stepGroup: 'suelo',
    prompt: '¿Separan actualmente los residuos orgánicos de cocina o poda?',
    helpText: 'Puerta de entrada de menor costo para regenerar fertilidad.',
    options: [
      { value: 'si', label: 'Sí, los separamos regularmente' },
      { value: 'a_veces', label: 'A veces' },
      { value: 'no', label: 'No, van con la basura común' },
      { value: 'no_se', label: 'No sé' }
    ]
  },
  {
    key: 'compost',
    stepGroup: 'suelo',
    prompt: '¿Tenés compostera activa o zona de compostaje?',
    helpText: 'Cierra el ciclo local de nutrientes.',
    options: [
      { value: 'si', label: 'Sí, en funcionamiento' },
      { value: 'no', label: 'No todavía' },
      { value: 'no_se', label: 'No sé si cuenta lo que hacemos' }
    ]
  },
  {
    key: 'garden',
    stepGroup: 'suelo',
    prompt: '¿Qué vegetación productiva o nativa ya está presente?',
    helpText: 'Identifica el punto de partida biológico del lugar.',
    options: [
      { value: 'huerta', label: 'Huerta activa o frutales + nativas' },
      { value: 'ornamentales', label: 'Plantas ornamentales o césped' },
      { value: 'ninguna', label: 'Poca o ninguna vegetación' },
      { value: 'no_se', label: 'No sé qué especies tengo (DAFOR pendiente)' }
    ]
  },
  {
    key: 'heating_cooling',
    stepGroup: 'energia_comunidad',
    prompt: '¿Cómo regulan principalmente el calor o frío del espacio habitado?',
    helpText: 'Conecta la Zona 0 con el consumo energético y sombreado.',
    options: [
      { value: 'pasivo', label: 'Sombra vegetal, ventilación cruzada y diseño pasivo' },
      { value: 'mixto', label: 'Mixto (ventiladores, estufa y algo de sombra)' },
      { value: 'acondicionado', label: 'Aire acondicionado o calefacción intensa' },
      { value: 'no_se', label: 'No sé / no aplica al predio' }
    ]
  },
  {
    key: 'community_participation',
    stepGroup: 'energia_comunidad',
    prompt: '¿Participás con vecinos, escuela, cooperativa o red local en temas del territorio?',
    helpText: 'Permite activar rutas colectivas o empezar en escala doméstica.',
    options: [
      { value: 'frecuente', label: 'Sí, participo con frecuencia' },
      { value: 'a_veces', label: 'Ocasionalmente o en jornadas puntuales' },
      { value: 'no', label: 'Por ahora trabajo de forma individual' },
      { value: 'no_se', label: 'No sé qué grupos existen cerca' }
    ]
  },
  {
    key: 'primary_interest',
    stepGroup: 'energia_comunidad',
    prompt: '¿Cuál es tu prioridad principal para los próximos 30 días?',
    helpText: 'Tu respuesta orienta la recomendación sin bloquearte otras rutas.',
    options: [
      { value: 'agua', label: 'Ahorrar y captar agua' },
      { value: 'suelo', label: 'Hacer compost y regenerar suelo / huerta' },
      { value: 'diseno', label: 'Observar y armar el plano integral de mi lugar' },
      { value: 'energia', label: 'Bajar el calor de la casa y evaluar solar' },
      { value: 'comunidad', label: 'Conectar con vecinos, semillas y proyectos' }
    ]
  }
];

export interface ActionStepDetail {
  order: number;
  instruction: string;
}

export interface PermacultureAction {
  id: string;
  pathSlug: string;
  stageTitle: string;
  title: string;
  description: string;
  dimensionCode: DimensionCode;
  estimatedMinutes: number;
  costLevel: 'Sin costo' | 'Bajo' | 'Medio';
  difficulty: 'Fácil' | 'Medio' | 'Avanzado';
  validationLevel: ValidationLevel;
  ethicsTag: 'Cuidar la Tierra' | 'Cuidar las personas' | 'Reparto justo';
  metricCode: string;
  metricUnit: string;
  metricLabel: string;
  defaultAmount: number;
  calculationMethod: string;
  requirements: string[];
  steps: ActionStepDetail[];
  warnings: string[];
  sourceAttribution: string;
}

export interface LaunchPath {
  slug: string;
  title: string;
  subtitle: string;
  dimensionCode: DimensionCode;
  audiences: UserScaleId[];
  expectedOutcome: string;
  stages: string[];
}

export const LAUNCH_PATHS: LaunchPath[] = [
  {
    slug: 'agua-que-vuelve',
    title: 'Agua que vuelve',
    subtitle: 'Eficiencia hídrica, detección de pérdidas, riego localizado y captación.',
    dimensionCode: 'agua',
    audiences: ['hogar', 'barrio', 'escuela', 'finca'],
    expectedOutcome: 'Menos pérdidas por evaporación, suelo húmedo protegido y cálculo real de captación.',
    stages: ['Medí y detectá pérdidas', 'Mejorá el riego', 'Captá y almacená', 'Reutilizá con criterio']
  },
  {
    slug: 'suelo-vivo',
    title: 'Suelo vivo',
    subtitle: 'Compostaje equilibrado, cobertura permanente y producción adaptada.',
    dimensionCode: 'suelo_alimentos',
    audiences: ['hogar', 'escuela', 'barrio', 'finca'],
    expectedOutcome: 'Cierre de ciclo orgánico, aumento de materia orgánica y menor evaporación.',
    stages: ['Separá y observá', 'Iniciá compostaje', 'Protegé con mulching', 'Cultivá adaptado']
  },
  {
    slug: 'disena-tu-lugar',
    title: 'Diseñá tu lugar',
    subtitle: 'Ciclo de diseño endógeno (observar, analizar, diseñar, implementar, evaluar).',
    dimensionCode: 'biodiversidad_territorio',
    audiences: ['hogar', 'escuela', 'finca', 'facilitador'],
    expectedOutcome: 'Croquis de sectores, sombras, relevamiento DAFOR y defensas contra viento Zonda o heladas.',
    stages: ['Observá', 'Analizá', 'Diseñá', 'Implementá', 'Evaluá']
  },
  {
    slug: 'barrio-circular',
    title: 'Barrio circular',
    subtitle: 'Puntos comunitarios de compostaje, trueque, semillas y mingas locales.',
    dimensionCode: 'comunidad_gobernanza',
    audiences: ['barrio', 'escuela', 'organizacion', 'facilitador'],
    expectedOutcome: 'Red vecinal activa con protocolos claros y banco local de semillas.',
    stages: ['Mapeá recursos locales', 'Creá punto circular', 'Activá banco de semillas']
  },
  {
    slug: 'casa-fresca-y-solar',
    title: 'Casa fresca y solar',
    subtitle: 'Confort térmico pasivo en Zona 0 antes de dimensionar generación solar.',
    dimensionCode: 'energia_clima',
    audiences: ['hogar', 'escuela', 'organizacion'],
    expectedOutcome: 'Reducción de carga térmica estival mediante sombra caduca, ventilación cruzada y masa térmica.',
    stages: ['Mapeá sol y confort', 'Reducí demanda térmica', 'Evaluá solar']
  },
  {
    slug: 'territorio-resiliente',
    title: 'Territorio resiliente',
    subtitle: 'Manejo de escala predial: curvas, riego por parcela, cortavientos y bordes nativos.',
    dimensionCode: 'biodiversidad_territorio',
    audiences: ['finca', 'organizacion', 'facilitador'],
    expectedOutcome: 'Parcela piloto regenerativa medida antes de escalar al resto del campo.',
    stages: ['Mapeá predio y sectores', 'Parcela piloto hídrica', 'Diversificá con nativas']
  }
];

export const ACTIONS_CATALOG: PermacultureAction[] = [
  {
    id: 'act_medir_consumo',
    pathSlug: 'agua-que-vuelve',
    stageTitle: 'Medí y detectá pérdidas',
    title: 'Medí consumo y detectá fugas en 20 minutos',
    description: 'Lectura nocturna de medidor o aforo de caudal y revisión rápida de canillas, flotantes y mangueras.',
    dimensionCode: 'agua',
    estimatedMinutes: 20,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'technical',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'water_saved',
    metricUnit: 'litros',
    metricLabel: 'Agua ahorrada',
    defaultAmount: 120,
    calculationMethod: 'Diferencia estimada de goteo/fuga corregida × días del mes.',
    requirements: ['Cuaderno o celular', 'Acceso al medidor o balde de 10 L con cronómetro'],
    steps: [
      { order: 1, instruction: 'Cerrá todas las canillas y anotá el número exacto del medidor antes de dormir.' },
      { order: 2, instruction: 'Al despertar, antes de abrir ningún grifo, volvé a leer el medidor.' },
      { order: 3, instruction: 'Si avanzó, revisá primero el flotante del tanque y depósitos de inodoro.' }
    ],
    warnings: ['No manipules llaves maestras oxidadas sin herramienta adecuada; si hay fuga estructural, avisá a un plomero matriculado.'],
    sourceAttribution: 'Permacultur-ar San Juan · Ficha Agua v1'
  },
  {
    id: 'act_calculo_captacion',
    pathSlug: 'agua-que-vuelve',
    stageTitle: 'Captá y almacená',
    title: 'Calculá y prepará tu primera captación de lluvia',
    description: 'Dimensioná potencial real según tu techo (m²) y lluvia anual de tu bioregión, priorizando primera descarga.',
    dimensionCode: 'agua',
    estimatedMinutes: 20,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'technical',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'water_harvested',
    metricUnit: 'litros',
    metricLabel: 'Agua captada',
    defaultAmount: 500,
    calculationMethod: 'Superficie de techo (m²) × lluvia anual (mm) × coeficiente de escorrentía.',
    requirements: ['Cinta métrica', 'Calculadora de captación del Laboratorio'],
    steps: [
      { order: 1, instruction: 'Medí largo y ancho del techo que desagua a una canaleta o bajada accesible.' },
      { order: 2, instruction: 'Cargá los m² en la Calculadora Hídrica del Laboratorio para tu bioregión.' },
      { order: 3, instruction: 'Prevé un desvío de primeras aguas (first flush) antes del tanque cerrado.' }
    ],
    warnings: ['No almacenes agua en recipientes abiertos para evitar proliferación de mosquitos.', 'El agua de techo sin potabilizar se destina a riego o limpieza, no a consumo directo.'],
    sourceAttribution: 'Rosemary Morrow, Guía de Permacultura (cap. 7) + Ficha 1'
  },
  {
    id: 'act_mulching_huerta',
    pathSlug: 'suelo-vivo',
    stageTitle: 'Protegé con mulching',
    title: 'Aplicá mulching protector sobre canteros o árboles',
    description: 'Cubrí el suelo desnudo con 5 a 10 cm de paja, chip de poda o hojarasca seca para frenar evaporación y costra salina.',
    dimensionCode: 'suelo_alimentos',
    estimatedMinutes: 30,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'practitioner',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'soil_improved_area',
    metricUnit: 'm²',
    metricLabel: 'Suelo cubierto',
    defaultAmount: 6,
    calculationMethod: 'Superficie medida de canteros o cazuelas cubiertas con mínimo 5 cm de acolchado.',
    requirements: ['Paja seca, hojas secas, restos de poda chipeados o cartón sin tinta brillante', 'Riego previo'],
    steps: [
      { order: 1, instruction: 'Regá bien el suelo antes de cubrirlo para atrapar humedad profunda.' },
      { order: 2, instruction: 'Distribuí 5–8 cm de materia orgánica seca dejando 3 cm libres alrededor del tallo o tronco.' },
      { order: 3, instruction: 'En zonas de viento Zonda, afirmá la cobertura con ramas finas o riego superficial.' }
    ],
    warnings: ['Evitá usar pasto con semillas maduras o aserrín de maderas tratadas con químicos.'],
    sourceAttribution: 'Morrow (cap. 6) + Ficha 2 San Juan'
  },
  {
    id: 'act_iniciar_compostera',
    pathSlug: 'suelo-vivo',
    stageTitle: 'Iniciá compostaje',
    title: 'Armá tu compostera equilibrada (C:N 30:1)',
    description: 'Cerrá el ciclo de residuos orgánicos mezclando 2–3 partes de secos (carbono) por cada 1 de frescos (nitrógeno).',
    dimensionCode: 'residuos_circularidad',
    estimatedMinutes: 45,
    costLevel: 'Bajo',
    difficulty: 'Fácil',
    validationLevel: 'technical',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'organic_waste_composted',
    metricUnit: 'kg',
    metricLabel: 'Orgánicos compostados',
    defaultAmount: 12,
    calculationMethod: 'Peso estimado de orgánicos húmedos + secos incorporados en la pila inicial.',
    requirements: ['Residuos de cocina crudos', 'Hojas secas / cartón / paja seca', 'Cajón ventilado o pozo protegido de sol y viento'],
    steps: [
      { order: 1, instruction: 'Ubicá la compostera a la sombra parcial, protegida del sol directo y del viento seco.' },
      { order: 2, instruction: 'Armá una cama base de 10 cm de ramas y hojas secas para drenaje y aireación.' },
      { order: 3, instruction: 'Verificá la mezcla en el Mezclador C:N del Laboratorio y cubrí siempre cada aporte fresco con material seco.' }
    ],
    warnings: ['No incorpores carnes, lácteos, aceites ni heces de mascotas carnívoras en compostaje doméstico básico.', 'Si huele agrio, agregá material seco y aireá.'],
    sourceAttribution: 'Manual de Suelo Vivo · San Juan'
  },
  {
    id: 'act_mapa_sombras',
    pathSlug: 'disena-tu-lugar',
    stageTitle: 'Observá',
    title: 'Mapeá sombras y trayectorias solares (3 pasadas)',
    description: 'Registrá mañana, mediodía y tarde dónde hay pleno sol (>6 h), parcial (3–6 h) y sombra (<3 h).',
    dimensionCode: 'habitat_construccion',
    estimatedMinutes: 20,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'practitioner',
    ethicsTag: 'Cuidar las personas',
    metricCode: 'energy_saved',
    metricUnit: 'kWh',
    metricLabel: 'Ahorro térmico estimado',
    defaultAmount: 15,
    calculationMethod: 'Estimación base por reubicación de sombra/cultivos según mapa solar.',
    requirements: ['Hoja o mapa interactivo del Laboratorio', '3 momentos del día despejado (9:00, 13:00, 17:00)'],
    steps: [
      { order: 1, instruction: 'Dibujá el contorno básico de tu casa/patio y marcá el Norte.' },
      { order: 2, instruction: 'Anotá las zonas de sombra proyectadas por muros y árboles a las 9:00, 13:00 y 17:00.' },
      { order: 3, instruction: 'Destiná pleno sol a huerta estival y reservá la sombra de verano para compostera, tanque de agua y descanso.' }
    ],
    warnings: ['Recordá que en el hemisferio sur el sol de invierno viaja más bajo por el Norte; evitá perennes altos justo al Norte de ventanas que necesiten sol invernal.'],
    sourceAttribution: 'Mayi Lekuona / Maïa Permaculture + Ficha 5'
  },
  {
    id: 'act_relevar_especies',
    pathSlug: 'disena-tu-lugar',
    stageTitle: 'Observá',
    title: 'Relevá flora y fauna presente con escala DAFOR',
    description: 'Observá qué ya vive en tu predio clasificándolo en Dominante, Abundante, Frecuente, Ocasional o Rara.',
    dimensionCode: 'biodiversidad_territorio',
    estimatedMinutes: 25,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'community',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'native_plants_planted',
    metricUnit: 'registros',
    metricLabel: 'Especies relevadas',
    defaultAmount: 8,
    calculationMethod: 'Conteo de especies observadas e inventariadas en ficha estacional.',
    requirements: ['15 minutos de observación tranquila', 'Lupa o cámara opcional'],
    steps: [
      { order: 1, instruction: 'Recorré los bordes, canteros y zonas sin tocar del lugar.' },
      { order: 2, instruction: 'Anotá cada planta, ave o insecto polinizador y asignale su letra D-A-F-O-R.' },
      { order: 3, instruction: 'Repetí el relevamiento al cambiar de estación para detectar tendencias reales.' }
    ],
    warnings: ['No arranques plantas espontáneas sin identificarlas primero: muchas indican compactación, salinidad o sirven de refugio a benéficos.'],
    sourceAttribution: 'Manual de Metodologías y Herramientas en Permacultura 1 (Maïa)'
  },
  {
    id: 'act_cortavientos_vegetal',
    pathSlug: 'disena-tu-lugar',
    stageTitle: 'Implementá',
    title: 'Diseñá y plantá un cortavientos filtrante de 2–3 estratos',
    description: 'Barrera permeable contra vientos dominantes (como el Zonda) que filtra el aire en vez de bloquearlo como un muro.',
    dimensionCode: 'biodiversidad_territorio',
    estimatedMinutes: 60,
    costLevel: 'Bajo',
    difficulty: 'Medio',
    validationLevel: 'technical',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'native_plants_planted',
    metricUnit: 'unidades',
    metricLabel: 'Nativas implantadas',
    defaultAmount: 5,
    calculationMethod: 'Cantidad de ejemplares nativos implantados en cortina multiestrato.',
    requirements: ['Plantines nativos adaptados (ej. algarrobo, acacia visco, atamisqui, jarilla)', 'Estacas y mulch'],
    steps: [
      { order: 1, instruction: 'Identificá de dónde sopla el viento dañino en el Mapa de Sectores.' },
      { order: 2, instruction: 'Calculá la distancia protegida (5× a 10× altura madura) usando la calculadora de cortavientos.' },
      { order: 3, instruction: 'Plantá al tresbolillo alternando estrato alto, medio y arbustivo manteniendo ~45% de permeabilidad.' }
    ],
    warnings: ['Un muro ciego genera turbulencia violenta del lado protegido; el cortavientos debe ser permeable.', 'Evitá especies exóticas invasoras o de altísimo consumo hídrico.'],
    sourceAttribution: 'Rosemary Morrow (cap. 9) + Ficha 3 San Juan'
  },
  {
    id: 'act_espiral_hierbas',
    pathSlug: 'disena-tu-lugar',
    stageTitle: 'Diseñá',
    title: 'Construí una espiral de aromáticas de 1 m²',
    description: 'Apilá múltiples microclimas en 1 m²: seco y soleado arriba (romero, tomillo) y fresco/húmedo abajo (menta, perejil).',
    dimensionCode: 'suelo_alimentos',
    estimatedMinutes: 45,
    costLevel: 'Bajo',
    difficulty: 'Medio',
    validationLevel: 'practitioner',
    ethicsTag: 'Cuidar la Tierra',
    metricCode: 'food_produced',
    metricUnit: 'kg',
    metricLabel: 'Aromáticas y alimento',
    defaultAmount: 3,
    calculationMethod: 'Cosecha anual estimada de aromáticas frescas en 1 m².',
    requirements: ['Piedras o ladrillos recuperados', 'Sustrato con compost maduro', '5 a 7 plantines aromáticos'],
    steps: [
      { order: 1, instruction: 'Trazá un círculo de 1,1 a 1,4 m de diámetro cerca de la cocina (Zona 1).' },
      { order: 2, instruction: 'Levantá la espiral en sentido ascendente hasta ~80 cm de altura en el centro con drenaje grueso en la base.' },
      { order: 3, instruction: 'Plantá mediterráneas resistentes arriba y especies de humedad abajo con riego superior por goteo.' }
    ],
    warnings: ['Si usás menta en la base húmeda, contenela con borde físico para que no invada todo el sector.'],
    sourceAttribution: 'Rosemary Morrow (cap. 12) + Ficha 4'
  },
  {
    id: 'act_banco_semillas',
    pathSlug: 'barrio-circular',
    stageTitle: 'Activá banco de semillas',
    title: 'Organizá un lote de intercambio de semillas adaptadas',
    description: 'Limpiá, secá, rotulá con fecha/lugar y compartí semillas adaptadas al clima de tu bioregión.',
    dimensionCode: 'comunidad_gobernanza',
    estimatedMinutes: 40,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'community',
    ethicsTag: 'Reparto justo',
    metricCode: 'seeds_exchanged',
    metricUnit: 'sobres',
    metricLabel: 'Semillas intercambiadas',
    defaultAmount: 10,
    calculationMethod: 'Cantidad de sobres o lotes rotulados puestos en circulación comunitaria.',
    requirements: ['Frascos herméticos limpios o sobres de papel', 'Etiquetas con especie, variedad, año y origen'],
    steps: [
      { order: 1, instruction: 'Seleccioná semillas de tus plantas más sanas y adaptadas al lugar.' },
      { order: 2, instruction: 'Secalas a la sombra bien ventilada y guardalas en papel o vidrio rotulado.' },
      { order: 3, instruction: 'Cargá el lote en el Banco de Semillas de Red Territorial para intercambiar.' }
    ],
    warnings: ['No intercambies semillas híbridas F1 creyendo que mantendrán fidelidad genética, ni lotes con humedad residual (generan hongos).'],
    sourceAttribution: 'Red de Semillas Criollas y Nativas · Permacultur-ar'
  },
  {
    id: 'act_plan_catastrofes',
    pathSlug: 'territorio-resiliente',
    stageTitle: 'Mapeá predio y sectores',
    title: 'Armá el plan de resiliencia ante sequía, corte o sismo',
    description: 'Respaldo redundante de funciones críticas: agua para 72 h, punto de encuentro y protocolo de riego mínimo.',
    dimensionCode: 'salud_cultura_bienestar',
    estimatedMinutes: 35,
    costLevel: 'Sin costo',
    difficulty: 'Fácil',
    validationLevel: 'official',
    ethicsTag: 'Cuidar las personas',
    metricCode: 'community_participants',
    metricUnit: 'personas',
    metricLabel: 'Personas cubiertas',
    defaultAmount: 4,
    calculationMethod: 'Integrantes del hogar o grupo que conocen el protocolo y reservas.',
    requirements: ['Bidones limpios rotulados (4 L/persona/día × 3 días)', 'Lista de contactos externos'],
    steps: [
      { order: 1, instruction: 'Calculá la reserva mínima de agua potable (12 L por persona) con rotación cada 6 meses.' },
      { order: 2, instruction: 'Definí llaves de corte de gas/agua/electricidad y un punto de encuentro seguro lejos de muros altos.' },
      { order: 3, instruction: 'Anotá qué cultivos prioritarios reciben riego de rescate si se corta el suministro.' }
    ],
    warnings: ['En zonas sísmicas como Cuyo, asegurá estanterías y tanques elevados con anclaje estructural certificado.'],
    sourceAttribution: 'Rosemary Morrow (cap. 20) + Ficha 6 San Juan'
  }
];

export interface SpeciesEntry {
  id: string;
  commonName: string;
  scientificName: string;
  stratum: 'Dosel' | 'Subdosel' | 'Arbustivo' | 'Herbáceo' | 'Rastrero';
  origin: 'Nativa' | 'Naturalizada / Adaptada';
  waterNeed: 'Muy baja' | 'Baja' | 'Media';
  bioregions: string[];
  functions: ('Fijadora N' | 'Cortavientos' | 'Alimento' | 'Polinizadores' | 'Cobertura / Mulch' | 'Sombra pasiva')[];
  notes: string;
}

export const SPECIES_CATALOG: SpeciesEntry[] = [
  {
    id: 'algarrobo',
    commonName: 'Algarrobo dulce / blanco',
    scientificName: 'Neltuma flexuosa / alba',
    stratum: 'Dosel',
    origin: 'Nativa',
    waterNeed: 'Muy baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte'],
    functions: ['Fijadora N', 'Cortavientos', 'Alimento', 'Sombra pasiva'],
    notes: 'Árbol clave del Monte árido; raíces profundas, harina de algarroba y sombra filtrada que mejora microclima sin sofocar el sotobosque.'
  },
  {
    id: 'acacia_visco',
    commonName: 'Visco / Arca',
    scientificName: 'Parasemion / Acacia visco',
    stratum: 'Dosel',
    origin: 'Nativa',
    waterNeed: 'Baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte', 'yungas_subtropical'],
    functions: ['Fijadora N', 'Sombra pasiva', 'Cortavientos'],
    notes: 'Excelente fijadora de nitrógeno y sombra urbana de hoja liviana sin raíces invasoras agresivas.'
  },
  {
    id: 'chanar',
    commonName: 'Chañar',
    scientificName: 'Geoffroea decorticans',
    stratum: 'Subdosel',
    origin: 'Nativa',
    waterNeed: 'Muy baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte'],
    functions: ['Fijadora N', 'Alimento', 'Cortavientos', 'Polinizadores'],
    notes: 'Fruto comestible de alto valor cultural (arrope), muy resistente a sequía, heladas y suelos pobres.'
  },
  {
    id: 'jarilla',
    commonName: 'Jarilla hembra',
    scientificName: 'Larrea divaricata',
    stratum: 'Arbustivo',
    origin: 'Nativa',
    waterNeed: 'Muy baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte'],
    functions: ['Cortavientos', 'Polinizadores', 'Cobertura / Mulch'],
    notes: 'Arbusto estructurante contra viento Zonda; frena erosión eólica y alberga insectos benéficos.'
  },
  {
    id: 'atamisqui',
    commonName: 'Atamisqui',
    scientificName: 'Atamisquea emarginata',
    stratum: 'Arbustivo',
    origin: 'Nativa',
    waterNeed: 'Muy baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte'],
    functions: ['Cortavientos', 'Polinizadores'],
    notes: 'Soporta suelos salinos y aridez extrema; esencial en bordes de cortavientos.'
  },
  {
    id: 'romero',
    commonName: 'Romero',
    scientificName: 'Salvia rosmarinus',
    stratum: 'Arbustivo',
    origin: 'Naturalizada / Adaptada',
    waterNeed: 'Baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte', 'pampa_humeda', 'patagonia_andina'],
    functions: ['Polinizadores', 'Alimento'],
    notes: 'Ideal para parte alta y seca de espirales de hierbas o bordes soleados de huerta.'
  },
  {
    id: 'vicia',
    commonName: 'Vicia villosa (abono verde)',
    scientificName: 'Vicia villosa',
    stratum: 'Rastrero',
    origin: 'Naturalizada / Adaptada',
    waterNeed: 'Baja',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte', 'pampa_humeda', 'patagonia_andina', 'yungas_subtropical'],
    functions: ['Fijadora N', 'Cobertura / Mulch', 'Polinizadores'],
    notes: 'Leguminosa invernal que cubre suelo desnudo, fija nitrógeno y se corta antes de semillar para dejar mulch vivo.'
  },
  {
    id: 'acelga',
    commonName: 'Acelga criolla',
    scientificName: 'Beta vulgaris',
    stratum: 'Herbáceo',
    origin: 'Naturalizada / Adaptada',
    waterNeed: 'Media',
    bioregions: ['san_juan_oasis', 'cuyo_piedemonte', 'pampa_humeda', 'patagonia_andina', 'yungas_subtropical'],
    functions: ['Alimento'],
    notes: 'Alta tolerancia relativa a suelos levemente salinos; rinde hojas todo el año con mulch y goteo.'
  },
  {
    id: 'pimiento',
    commonName: 'Pimiento / Ají criollo',
    scientificName: 'Capsicum annuum',
    stratum: 'Herbáceo',
    origin: 'Nativa',
    waterNeed: 'Media',
    bioregions: ['san_juan_oasis', 'yungas_subtropical', 'pampa_humeda'],
    functions: ['Alimento', 'Polinizadores'],
    notes: 'Requiere sol pero agradece sombra filtrada en picos de >38 °C para evitar escaldadura del fruto.'
  },
  {
    id: 'menta',
    commonName: 'Menta / Hierbabuena',
    scientificName: 'Mentha spicata',
    stratum: 'Rastrero',
    origin: 'Naturalizada / Adaptada',
    waterNeed: 'Media',
    bioregions: ['san_juan_oasis', 'pampa_humeda', 'patagonia_andina'],
    functions: ['Alimento', 'Polinizadores', 'Cobertura / Mulch'],
    notes: 'Ubicar en la zona baja/húmeda de espirales o cerca de salida controlada de humedad, siempre contenida.'
  }
];

export interface DesignMethodDoc {
  id: string;
  name: string;
  phase: 'Observación' | 'Análisis' | 'Diseño' | 'Implementación' | 'Evaluación';
  origin: string;
  summary: string;
  whenToUse: string;
  keySteps: string[];
}

export const DESIGN_METHODS: DesignMethodDoc[] = [
  {
    id: 'sadimet',
    name: 'Ciclo SADIMET / OBREDIM',
    phase: 'Diseño',
    origin: 'Mollison / Morrow / Maïa Permaculture',
    summary: 'Marco estructurado: Sondeo, Análisis, Diseño, Implementación, Mantenimiento, Evaluación y Ajuste.',
    whenToUse: 'Base metodológica de cualquier predio desde un balcón hasta una finca.',
    keySteps: [
      'Observar antes de mover tierra o gastar recursos (mínimo 1 ciclo climático si es escala rural).',
      'Analizar sectores externos, zonas de uso y flujo de entradas/salidas entre elementos.',
      'Implementar en fases pequeñas de mayor a menor permanencia.'
    ]
  },
  {
    id: 'yeomans',
    name: 'Escala de Permanencia de Yeomans',
    phase: 'Implementación',
    origin: 'P. A. Yeomans (Keyline Design)',
    summary: 'Ordena las decisiones de diseño desde lo más costoso/difícil de cambiar hasta lo más flexible: Clima → Geografía → Agua → Acceso → Árboles → Construcciones → Cercos → Suelo.',
    whenToUse: 'Evita errores caros como plantar frutales antes de resolver acceso y curvas de agua.',
    keySteps: [
      '1. Clima y 2. Relieve/Pendiente son datos base que se observan.',
      '3. Agua y 4. Caminos se trazan juntos aprovechando curvas de nivel y líneas clave.',
      '5. Cortavientos y árboles estructuran microclimas antes de construir o subdividir.'
    ]
  },
  {
    id: 'dafor_paste',
    name: 'Relevamiento DAFOR y PASTE',
    phase: 'Observación',
    origin: 'Manual Maïa Permaculture',
    summary: 'DAFOR clasifica abundancia biológica (Dominante, Abundante, Frecuente, Ocasional, Rara); PASTE inventaría Plantas, Animales, Estructuras, Herramientas y Eventos.',
    whenToUse: 'Primer día en un lugar nuevo sin necesidad de conocimientos académicos de botánica.',
    keySteps: [
      'Recorrer los sectores anotando presencia real, no ideal.',
      'Identificar recursos locales disponibles antes de comprar insumos externos (enfoque endógeno).',
      'Comparar el inventario DAFOR estación contra estación.'
    ]
  },
  {
    id: 'sectores_zonas',
    name: 'Zonas 0–5 y Sectores Energéticos',
    phase: 'Análisis',
    origin: 'Bill Mollison · Permaculture Designers Manual',
    summary: 'Zonas ordenan elementos según frecuencia de visita humana (0 casa → 5 reserva silvestre); Sectores mapean energías externas (sol, Zonda, heladas, fuego, agua).',
    whenToUse: 'Para decidir la ubicación relativa óptima de cada componente.',
    keySteps: [
      'Colocar lo que visitás todos los días (hierbas, compostera, huerta intensiva) en Zona 1.',
      'Interceptar o desviar energías externas (cortavientos al sector de viento dominante; alero al sol de verano).',
      'Conectar salidas de un elemento como entradas del vecino (ej. gallinero junto a compost y huerta).'
    ]
  }
];

export interface TerritorialNode {
  id: string;
  name: string;
  type: 'Barrio piloto' | 'Escuela' | 'Finca' | 'Vivero nativo' | 'Facilitador';
  bioregionId: string;
  locality: string;
  focusDimensions: DimensionCode[];
  validationLevel: ValidationLevel;
  description: string;
  activeParticipants: number;
  openNeed: string;
}

export const INITIAL_TERRITORIAL_NODES: TerritorialNode[] = [
  {
    id: 'node_trinidad_compost',
    name: 'Red Vecinal Trinidad Circular',
    type: 'Barrio piloto',
    bioregionId: 'san_juan_oasis',
    locality: 'Capital, Gran San Juan',
    focusDimensions: ['residuos_circularidad', 'comunidad_gobernanza'],
    validationLevel: 'community',
    description: 'Punto barrial de compostaje termofílico, intercambio de chipeado de poda municipal y taller mensual de mulching.',
    activeParticipants: 38,
    openNeed: 'Recipientes cerrados para recolección de restos de café y verdulería.'
  },
  {
    id: 'node_escuela_sarmiento',
    name: 'Huerta Aula Viva — Escuela Agroindustrial',
    type: 'Escuela',
    bioregionId: 'san_juan_oasis',
    locality: 'Santa Lucía, San Juan',
    focusDimensions: ['suelo_alimentos', 'agua'],
    validationLevel: 'official',
    description: 'Canteros con riego por goteo solar y espiral de aromáticas mantenidos por estudiantes y familias con turno de riego en verano.',
    activeParticipants: 64,
    openNeed: 'Tutores para multiplicación de pimiento y acelga adaptada.'
  },
  {
    id: 'node_finca_zonda',
    name: 'Finca Piedemonte — Ensayo Keyline y Cortavientos',
    type: 'Finca',
    bioregionId: 'san_juan_oasis',
    locality: 'Zonda, San Juan',
    focusDimensions: ['agua', 'biodiversidad_territorio'],
    validationLevel: 'technical',
    description: 'Parcela piloto de 2 ha con cortina triple de algarrobo, visco y jarilla, reduciendo evapotranspiración del valle.',
    activeParticipants: 11,
    openNeed: 'Plantines de atamisqui y registro comparativo de humedad de suelo.'
  },
  {
    id: 'node_vivero_monte',
    name: 'Vivero Endógeno del Monte',
    type: 'Vivero nativo',
    bioregionId: 'cuyo_piedemonte',
    locality: 'Luján / Piedemonte Cuyano',
    focusDimensions: ['biodiversidad_territorio', 'economia_produccion'],
    validationLevel: 'practitioner',
    description: 'Multiplicación de flora nativa xerófila con inoculación micorrícica local y asesoramiento en cortavientos.',
    activeParticipants: 19,
    openNeed: 'Vainas maduras de algarrobo y chañar trazadas por localidad.'
  },
  {
    id: 'node_fac_cuyo',
    name: 'Colectivo de Diseño Territorial Cuyo',
    type: 'Facilitador',
    bioregionId: 'pampa_humeda',
    locality: 'Red Interprovincial (Cuyo / Centro)',
    focusDimensions: ['habitat_construccion', 'energia_clima'],
    validationLevel: 'technical',
    description: 'Equipo interdisciplinario de bioconstrucción, diseño hidrológico y curaduría abierta de fichas técnicas.',
    activeParticipants: 14,
    openNeed: 'Documentar 5 nuevos casos longitudinales de viviendas pasivas.'
  }
];

export interface SeedLot {
  id: string;
  speciesName: string;
  variety: string;
  bioregionId: string;
  originLocality: string;
  harvestYear: number;
  germinationPct: number;
  availablePackets: number;
  stewardName: string;
  adaptationNote: string;
}

export const INITIAL_SEED_LOTS: SeedLot[] = [
  {
    id: 'seed_algarrobo_sj',
    speciesName: 'Algarrobo dulce',
    variety: 'Ecotipo Valle de Zonda',
    bioregionId: 'san_juan_oasis',
    originLocality: 'Zonda, San Juan',
    harvestYear: 2026,
    germinationPct: 86,
    availablePackets: 18,
    stewardName: 'Finca Piedemonte',
    adaptationNote: 'Escarificar suavemente antes de sembrar; altísima tolerancia a sequía.'
  },
  {
    id: 'seed_aji_criollo',
    speciesName: 'Ají / Pimiento criollo',
    variety: 'Secado al sol cuyano',
    bioregionId: 'san_juan_oasis',
    originLocality: 'Pocito, San Juan',
    harvestYear: 2026,
    germinationPct: 91,
    availablePackets: 24,
    stewardName: 'Huerta Aula Viva',
    adaptationNote: 'Seleccionada durante 4 ciclos bajo alta radiación solar.'
  },
  {
    id: 'seed_vicia_pampa',
    speciesName: 'Vicia villosa',
    variety: 'Cobertura invernal rústica',
    bioregionId: 'pampa_humeda',
    originLocality: 'Marcos Juárez / Red Centro',
    harvestYear: 2026,
    germinationPct: 88,
    availablePackets: 30,
    stewardName: 'Nodo Agroecológico Centro',
    adaptationNote: 'Excelente cobertura invernal fijadora de nitrógeno.'
  }
];

export interface SeasonalTaskBlock {
  season: 'Primavera' | 'Verano' | 'Otoño' | 'Invierno';
  months: string;
  focus: string;
  tasks: string[];
}

export const SEASONAL_CALENDAR: SeasonalTaskBlock[] = [
  {
    season: 'Primavera',
    months: 'Sep · Oct · Nov',
    focus: 'Implantación y multiplicación biológica',
    tasks: [
      'Preparar canteros con compost maduro y asegurar goteo antes de los primeros calores.',
      'Sembrar cultivos de estación cálida y multiplicar aromáticas en espiral.',
      'Activar sombra temporal sobre almácigos sensibles en zonas de alta radiación.'
    ]
  },
  {
    season: 'Verano',
    months: 'Dic · Ene · Feb',
    focus: 'Protección hídrica y manejo térmico',
    tasks: [
      'Reforzar mulching (8 cm) para cortar evaporación y proteger raíces.',
      'Regar únicamente al amanecer o atardecer por goteo o riego dirigido.',
      'Cosechar semillas estivales sanas, observar vientos y ajustar sombreado pasivo.'
    ]
  },
  {
    season: 'Otoño',
    months: 'Mar · Abr · May',
    focus: 'Recolección orgánica y siembra de cobertura',
    tasks: [
      'Aprovechar hojarasca y poda otoñal como fuente de carbono para compost y mulch.',
      'Sembrar abonos verdes invernales (vicia/habas) y hortalizas de hoja.',
      'Plantar árboles y arbustos nativos para que enraícen antes del calor.'
    ]
  },
  {
    season: 'Invierno',
    months: 'Jun · Jul · Ago',
    focus: 'Diseño, infraestructura y evaluación anual',
    tasks: [
      'Revisar y reparar mangueras, tanques de captación y canaletas.',
      'Relevar sectores solares bajos (Norte) y actualizar croquis del predio.',
      'Evaluar qué funcionó del año y definir 1–2 mejoras estructurales para primavera.'
    ]
  }
];
