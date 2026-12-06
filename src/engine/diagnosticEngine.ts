import {
  ACTIONS_CATALOG,
  DIMENSIONS,
  LAUNCH_PATHS,
  type DimensionCode,
  type LaunchPath,
  type PermacultureAction,
  type TerritoryTag,
  type UserScaleId
} from '../data/permacultureCatalog';

export const VERSION_MOTOR = 'v1.2-workbench';
export const PUNTAJE_BASE = 50;
export const LIMITE_FORTALEZA = 70;
export const LIMITE_RIESGO = 40;

export type DiagnosticAnswers = Record<string, string>;

export interface EngineRule {
  id: string;
  dimension: DimensionCode;
  delta: number;
  answerKey?: string;
  territoryTag?: TerritoryTag;
  condition: (value: string | undefined) => boolean;
  reason: string;
}

export const DIAGNOSTIC_RULES: EngineRule[] = [
  {
    id: 'agua_municipal',
    dimension: 'agua',
    delta: 40,
    answerKey: 'water_source',
    condition: (v) => v === 'red_municipal',
    reason: 'Acceso a red municipal: base hídrica disponible, el foco pasa a eficiencia y captación.'
  },
  {
    id: 'agua_lluvia',
    dimension: 'agua',
    delta: 20,
    answerKey: 'water_source',
    condition: (v) => v === 'lluvia_mixta',
    reason: 'Captación pluvial o fuente mixta activa: menor dependencia de una sola fuente.'
  },
  {
    id: 'riego_manguera',
    dimension: 'agua',
    delta: -10,
    answerKey: 'irrigation_method',
    condition: (v) => v === 'manguera_manual',
    reason: 'Riego manual con manguera o manto abierto: alto consumo y pérdida por evaporación.'
  },
  {
    id: 'riego_aspersion',
    dimension: 'agua',
    delta: -5,
    answerKey: 'irrigation_method',
    condition: (v) => v === 'aspersion',
    reason: 'Riego por aspersión: evapora agua en aire seco y puede salinizar superficie.'
  },
  {
    id: 'riego_goteo',
    dimension: 'agua',
    delta: 20,
    answerKey: 'irrigation_method',
    condition: (v) => v === 'goteo',
    reason: 'Riego por goteo: máxima eficiencia hídrica directa en zona radicular.'
  },
  {
    id: 'organicos_no_separados',
    dimension: 'residuos_circularidad',
    delta: -15,
    answerKey: 'organic_separation',
    condition: (v) => v === 'no',
    reason: 'No separás orgánicos: nutrientes valiosos salen del sistema hacia el vertedero.'
  },
  {
    id: 'organicos_separados',
    dimension: 'residuos_circularidad',
    delta: 15,
    answerKey: 'organic_separation',
    condition: (v) => v === 'si',
    reason: 'Separación de orgánicos activa: base directa para cerrar el ciclo de fertilidad.'
  },
  {
    id: 'compostera',
    dimension: 'suelo_alimentos',
    delta: 20,
    answerKey: 'compost',
    condition: (v) => v === 'si',
    reason: 'Compostera activa: producción local de materia orgánica viva.'
  },
  {
    id: 'suelo_degradado',
    dimension: 'suelo_alimentos',
    delta: -10,
    answerKey: 'soil_state',
    condition: (v) => v === 'degradado',
    reason: 'Suelo compacto o salino: requiere cobertura (mulching) y compost antes de exigir cosechas.'
  },
  {
    id: 'suelo_fertile',
    dimension: 'suelo_alimentos',
    delta: 10,
    answerKey: 'soil_state',
    condition: (v) => v === 'fertile',
    reason: 'Suelo vivo y suelto: capital biológico a proteger con cobertura continua.'
  },
  {
    id: 'huerta_activa',
    dimension: 'suelo_alimentos',
    delta: 10,
    answerKey: 'garden',
    condition: (v) => v === 'huerta',
    reason: 'Huerta o frutales activos: base productiva y diversidad inicial instalada.'
  },
  {
    id: 'sol_intenso',
    dimension: 'energia_clima',
    delta: 15,
    answerKey: 'sun_hours',
    condition: (v) => v === 'mas_6',
    reason: 'Más de 6 h de sol directo: alto potencial solar y necesidad de sombreado estratégico estival.'
  },
  {
    id: 'clima_pasivo',
    dimension: 'habitat_construccion',
    delta: 15,
    answerKey: 'heating_cooling',
    condition: (v) => v === 'pasivo',
    reason: 'Confort térmico pasivo: menor demanda energética del hábitat.'
  },
  {
    id: 'clima_acondicionado',
    dimension: 'energia_clima',
    delta: -10,
    answerKey: 'heating_cooling',
    condition: (v) => v === 'acondicionado',
    reason: 'Dependencia de climatización artificial: oportunidad de sombreado vegetal y ventilación cruzada.'
  },
  {
    id: 'participacion_frecuente',
    dimension: 'comunidad_gobernanza',
    delta: 20,
    answerKey: 'community_participation',
    condition: (v) => v === 'frecuente',
    reason: 'Participación comunitaria frecuente: tejido social listo para redes de semillas y proyectos.'
  },
  {
    id: 'participacion_a_veces',
    dimension: 'comunidad_gobernanza',
    delta: 10,
    answerKey: 'community_participation',
    condition: (v) => v === 'a_veces',
    reason: 'Participación ocasional: base colaborativa lista para consolidarse.'
  }
];

export const TERRITORIAL_ADJUSTMENTS: EngineRule[] = [
  {
    id: 'terr_arid',
    dimension: 'agua',
    delta: -15,
    territoryTag: 'arid',
    condition: () => true,
    reason: 'Territorio árido: cada litro cuenta; prioridad hídrica estructural.'
  },
  {
    id: 'terr_high_solar',
    dimension: 'energia_clima',
    delta: 10,
    territoryTag: 'high_solar_radiation',
    condition: () => true,
    reason: 'Alta radiación solar: potencial energético y necesidad de proteger cultivos del exceso térmico.'
  },
  {
    id: 'terr_irrigated_valley',
    dimension: 'agua',
    delta: -10,
    territoryTag: 'irrigated_valley',
    condition: () => true,
    reason: 'Oasis bajo riego: alta presión sobre turnos y cuenca hídrica.'
  },
  {
    id: 'terr_urban_heat',
    dimension: 'habitat_construccion',
    delta: -10,
    territoryTag: 'urban_heat',
    condition: () => true,
    reason: 'Isla de calor: el hábitat requiere vegetación de sombra y cobertura permeable.'
  },
  {
    id: 'terr_mountain',
    dimension: 'biodiversidad_territorio',
    delta: 5,
    territoryTag: 'mountain',
    condition: () => true,
    reason: 'Entorno de montaña/piedemonte: alto valor ecológico y potencial de restauración.'
  },
  {
    id: 'terr_strong_winds',
    dimension: 'biodiversidad_territorio',
    delta: -5,
    territoryTag: 'strong_winds',
    condition: () => true,
    reason: 'Vientos fuertes (ej. Zonda/Oeste): sin cortavientos filtrante se pierde humedad y biodiversidad.'
  },
  {
    id: 'terr_frost_risk',
    dimension: 'suelo_alimentos',
    delta: -5,
    territoryTag: 'frost_risk',
    condition: () => true,
    reason: 'Riesgo de heladas: exige selección de especies rústicas y microclimas protegidos.'
  },
  {
    id: 'terr_humid_excess',
    dimension: 'suelo_alimentos',
    delta: 5,
    territoryTag: 'humid_excess',
    condition: () => true,
    reason: 'Precipitaciones abundantes: buena base hídrica, foco en drenaje vivo y cobertura contra erosión.'
  }
];

export interface RecommendedRoute {
  path: LaunchPath;
  priority: 'alta' | 'media';
  reasons: string[];
  firstAction: PermacultureAction | undefined;
}

export interface DiagnosticResult {
  version: string;
  scores: Record<DimensionCode, number>;
  strengths: DimensionCode[];
  risks: DimensionCode[];
  opportunities: DimensionCode[];
  uncertainties: { key: string; suggestedActionId: string; note: string }[];
  triggeredReasons: string[];
  recommendedRoutes: RecommendedRoute[];
}

function clamp0to100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function calculateDiagnosticResult(
  answers: DiagnosticAnswers,
  territoryTags: TerritoryTag[] = [],
  userProfile: UserScaleId = 'hogar'
): DiagnosticResult {
  const rawScores = {} as Record<DimensionCode, number>;
  for (const dim of DIMENSIONS) {
    rawScores[dim.code] = PUNTAJE_BASE;
  }

  const triggeredReasons: string[] = [];

  for (const rule of DIAGNOSTIC_RULES) {
    if (!rule.answerKey) continue;
    const answerVal = answers[rule.answerKey];
    if (answerVal === 'no_se') continue;
    if (rule.condition(answerVal)) {
      rawScores[rule.dimension] += rule.delta;
      triggeredReasons.push(rule.reason);
    }
  }

  for (const adj of TERRITORIAL_ADJUSTMENTS) {
    if (adj.territoryTag && territoryTags.includes(adj.territoryTag)) {
      rawScores[adj.dimension] += adj.delta;
      triggeredReasons.push(adj.reason);
    }
  }

  const scores = {} as Record<DimensionCode, number>;
  const strengths: DimensionCode[] = [];
  const risks: DimensionCode[] = [];
  const opportunities: DimensionCode[] = [];

  for (const dim of DIMENSIONS) {
    const clamped = clamp0to100(rawScores[dim.code]);
    scores[dim.code] = clamped;
    if (clamped >= LIMITE_FORTALEZA) {
      strengths.push(dim.code);
    } else if (clamped < LIMITE_RIESGO) {
      risks.push(dim.code);
    } else {
      opportunities.push(dim.code);
    }
  }

  // Handle "no_se" answers constructively without penalizing score
  const uncertainties: { key: string; suggestedActionId: string; note: string }[] = [];
  if (answers.sun_hours === 'no_se') {
    uncertainties.push({
      key: 'sun_hours',
      suggestedActionId: 'act_mapa_sombras',
      note: 'Respondiste "No sé" en horas de sol: conviene iniciar con el Mapa de Sombras (20 min).'
    });
  }
  if (answers.garden === 'no_se') {
    uncertainties.push({
      key: 'garden',
      suggestedActionId: 'act_relevar_especies',
      note: 'Respondiste "No sé" en vegetación presente: el relevamiento DAFOR te da línea base sin saber botánica.'
    });
  }
  if (answers.water_source === 'no_se' || answers.irrigation_method === 'no_se') {
    uncertainties.push({
      key: 'water',
      suggestedActionId: 'act_medir_consumo',
      note: 'Incertidumbre hídrica detectada: medí consumo y revisá fuente de riego antes de invertir.'
    });
  }

  // Build explainable route recommendations (4 core signals + design signal v1.2 + profile boost)
  const routeReasons = new Map<string, { priority: 'alta' | 'media'; reasons: string[] }>();

  const addSignal = (slug: string, priority: 'alta' | 'media', reason: string) => {
    const existing = routeReasons.get(slug);
    if (!existing) {
      routeReasons.set(slug, { priority, reasons: [reason] });
    } else {
      if (priority === 'alta') existing.priority = 'alta';
      if (!existing.reasons.includes(reason)) existing.reasons.push(reason);
    }
  };

  if (
    (territoryTags.includes('arid') || territoryTags.includes('irrigated_valley')) &&
    answers.irrigation_method !== 'goteo'
  ) {
    addSignal(
      'agua-que-vuelve',
      'alta',
      'Territorio árido o de oasis sin riego por goteo consolidado: prioridad hídrica inmediata.'
    );
  }
  if (answers.primary_interest === 'agua' || scores.agua < 50) {
    addSignal('agua-que-vuelve', 'alta', 'Margen directo de ahorro hídrico y captación en tu predio.');
  }

  if (answers.organic_separation === 'no' || answers.compost === 'no' || answers.soil_state === 'degradado') {
    addSignal(
      'suelo-vivo',
      'alta',
      'Compostaje y mulching como puerta de entrada de bajo costo para regenerar fertilidad.'
    );
  }

  if (
    territoryTags.includes('strong_winds') ||
    uncertainties.length > 0 ||
    answers.primary_interest === 'diseno'
  ) {
    addSignal(
      'disena-tu-lugar',
      'alta',
      territoryTags.includes('strong_winds')
        ? 'Presencia de vientos fuertes: observar sectores y diseñar cortavientos filtrantes protege todo el sistema.'
        : 'Observación previa (sombras, sectores y DAFOR) evita errores costosos de ubicación.'
    );
  }

  if (
    (answers.sun_hours === 'mas_6' || territoryTags.includes('urban_heat')) &&
    (answers.heating_cooling === 'acondicionado' || answers.primary_interest === 'energia')
  ) {
    addSignal(
      'casa-fresca-y-solar',
      'media',
      'Alta radiación/isla de calor con oportunidad de reducir demanda térmica por diseño pasivo.'
    );
  }

  if (
    answers.community_participation === 'frecuente' ||
    userProfile === 'barrio' ||
    userProfile === 'escuela' ||
    userProfile === 'organizacion' ||
    answers.primary_interest === 'comunidad'
  ) {
    addSignal(
      'barrio-circular',
      'alta',
      'Perfil o participación grupal activa: multiplicar compostaje comunitario y banco de semillas.'
    );
  }

  if (userProfile === 'finca' || answers.space_type === 'chacra_finca' || answers.area_band === 'mas_1000') {
    addSignal(
      'territorio-resiliente',
      'alta',
      'Escala rural o superficie amplia: diseñar una parcela piloto integral antes de escalar.'
    );
  }

  const recommendedRoutes: RecommendedRoute[] = LAUNCH_PATHS.map((path) => {
    const signal = routeReasons.get(path.slug);
    const dimScore = scores[path.dimensionCode] ?? 50;
    const priority: 'alta' | 'media' = signal?.priority ?? (dimScore < 50 ? 'alta' : 'media');
    const reasons =
      signal?.reasons ??
      [`Puntaje en ${DIMENSIONS.find((d) => d.code === path.dimensionCode)?.name ?? path.dimensionCode}: ${dimScore}/100.`];
    const firstAction = ACTIONS_CATALOG.find((a) => a.pathSlug === path.slug);

    return {
      path,
      priority,
      reasons,
      firstAction
    };
  }).sort((a, b) => {
    const aExplicit = routeReasons.has(a.path.slug) ? 1 : 0;
    const bExplicit = routeReasons.has(b.path.slug) ? 1 : 0;
    if (aExplicit !== bExplicit) return bExplicit - aExplicit;
    if (a.priority !== b.priority) return a.priority === 'alta' ? -1 : 1;
    return (scores[a.path.dimensionCode] ?? 50) - (scores[b.path.dimensionCode] ?? 50);
  });

  return {
    version: VERSION_MOTOR,
    scores,
    strengths,
    risks,
    opportunities,
    uncertainties,
    triggeredReasons,
    recommendedRoutes
  };
}
