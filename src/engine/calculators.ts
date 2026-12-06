import { SPECIES_CATALOG, type SpeciesEntry, type TerritoryTag } from '../data/permacultureCatalog';

export interface RainwaterResult {
  theoreticalAnnualLiters: number;
  effectiveAnnualLiters: number;
  peakStormLiters: number;
  recommendedTankLiters: number;
  householdAutonomyDays: number;
}

export function calculateRainwaterHarvest(params: {
  roofAreaM2: number;
  annualRainfallMm: number;
  runoffCoefficient: number;
  stormConcentrationFactor: number;
  householdPeople: number;
  dailyWaterNeedLitersPerPerson: number;
}): RainwaterResult {
  const area = Math.max(0, params.roofAreaM2);
  const rain = Math.max(0, params.annualRainfallMm);
  const coeff = Math.max(0.1, Math.min(1, params.runoffCoefficient));
  const stormFactor = Math.max(0.05, Math.min(0.6, params.stormConcentrationFactor));
  const people = Math.max(1, params.householdPeople);
  const dailyNeed = Math.max(20, params.dailyWaterNeedLitersPerPerson);

  const theoreticalAnnualLiters = Math.round(area * rain);
  const effectiveAnnualLiters = Math.round(theoreticalAnnualLiters * coeff);
  const peakStormLiters = Math.round(effectiveAnnualLiters * stormFactor);

  // Recommend tank capable of capturing at least 1.5x peak storm event rounded to commercial 250L increments
  const rawTank = Math.max(250, peakStormLiters * 1.5);
  const recommendedTankLiters = Math.ceil(rawTank / 250) * 250;
  const householdAutonomyDays = Number((effectiveAnnualLiters / (people * dailyNeed)).toFixed(1));

  return {
    theoreticalAnnualLiters,
    effectiveAnnualLiters,
    peakStormLiters,
    recommendedTankLiters,
    householdAutonomyDays
  };
}

export interface CompostMixResult {
  totalKg: number;
  cnRatio: number;
  status: 'Equilibrado' | 'Falta carbono (seco)' | 'Exceso de carbono (lento)';
  recommendation: string;
  estimatedFinishedCompostKg: number;
}

/**
 * Computes weighted C:N ratio assuming standard permaculture baselines:
 * - Kitchen greens / fresh scraps: ~15:1 C:N
 * - Dry leaves / straw / cardboard browns: ~65:1 C:N
 * Optimal thermophilic / backyard target: 25:1 to 32:1
 */
export function calculateCompostMix(params: {
  greenKg: number;
  brownKg: number;
  greenCN?: number;
  brownCN?: number;
}): CompostMixResult {
  const green = Math.max(0, params.greenKg);
  const brown = Math.max(0, params.brownKg);
  const greenCN = params.greenCN ?? 15;
  const brownCN = params.brownCN ?? 65;

  const totalKg = Number((green + brown).toFixed(1));
  if (totalKg === 0) {
    return {
      totalKg: 0,
      cnRatio: 0,
      status: 'Equilibrado',
      recommendation: 'Ingresá kilos de aportes frescos y secos para calcular la relación C:N.',
      estimatedFinishedCompostKg: 0
    };
  }

  // Approximate nitrogen mass fraction inversely proportional to C:N
  // Assuming carbon ~ 45% dry basis equivalent weight for simple mixing math
  const cTotal = green * 0.45 + brown * 0.45;
  const nTotal = (green * 0.45) / greenCN + (brown * 0.45) / brownCN;
  const cnRatio = Number((cTotal / Math.max(0.0001, nTotal)).toFixed(1));

  let status: CompostMixResult['status'] = 'Equilibrado';
  let recommendation = 'Relación óptima (25:1 a 32:1). Mantené humedad de esponja escurrida y tapá con capa fina de secos.';

  if (cnRatio < 24) {
    status = 'Falta carbono (seco)';
    const neededBrown = Math.max(0.5, Number((green * 1.1 - brown).toFixed(1)));
    recommendation = `Riesgo de olor o compactación. Sumá aprox. ${neededBrown} kg de hojas secas, paja o cartón trozado.`;
  } else if (cnRatio > 34) {
    status = 'Exceso de carbono (lento)';
    const neededGreen = Math.max(0.5, Number((brown * 0.65 - green).toFixed(1)));
    recommendation = `Descomposición lenta. Incorporá aprox. ${neededGreen} kg de restos verdes de cocina o pasto fresco y humedecé.`;
  }

  // Typical volume/mass reduction ~45% remaining finished compost
  const estimatedFinishedCompostKg = Number((totalKg * 0.45).toFixed(1));

  return {
    totalKg,
    cnRatio,
    status,
    recommendation,
    estimatedFinishedCompostKg
  };
}

export interface WindbreakCalculation {
  barrierHeightM: number;
  strongProtectionMeters: number;
  extendedProtectionMeters: number;
  recommendedPorosityPct: number;
  stratumCount: number;
  note: string;
}

export function calculateWindbreakProtection(
  barrierHeightM: number,
  territoryTags: TerritoryTag[] = []
): WindbreakCalculation {
  const height = Math.max(1, barrierHeightM);
  const strongProtectionMeters = Number((height * 5).toFixed(1));
  const extendedProtectionMeters = Number((height * 10).toFixed(1));
  const hasStrongWinds = territoryTags.includes('strong_winds');

  return {
    barrierHeightM: height,
    strongProtectionMeters,
    extendedProtectionMeters,
    recommendedPorosityPct: hasStrongWinds ? 45 : 50,
    stratumCount: hasStrongWinds ? 3 : 2,
    note: hasStrongWinds
      ? 'Zona con vientos fuertes (Zonda/Oeste): barrera permeable (~45% porosidad) en 3 estratos al tresbolillo para filtrar sin crear turbulencia.'
      : 'Cortina de 2–3 estratos con ~50% de permeabilidad: protege cultivos entre 5× y 10× su altura a sotavento.'
  };
}

export interface GuildEvaluation {
  selectedSpecies: SpeciesEntry[];
  hasNitrogenFixer: boolean;
  hasPollinator: boolean;
  hasGroundcover: boolean;
  hasFoodOrCanopy: boolean;
  waterConflictInAridZone: boolean;
  strataCovered: string[];
  feedback: string[];
}

export function evaluateEndogenousGuild(
  speciesIds: string[],
  territoryTags: TerritoryTag[] = []
): GuildEvaluation {
  const selectedSpecies = SPECIES_CATALOG.filter((s) => speciesIds.includes(s.id));
  const hasNitrogenFixer = selectedSpecies.some((s) => s.functions.includes('Fijadora N'));
  const hasPollinator = selectedSpecies.some((s) => s.functions.includes('Polinizadores'));
  const hasGroundcover = selectedSpecies.some((s) => s.functions.includes('Cobertura / Mulch'));
  const hasFoodOrCanopy = selectedSpecies.some(
    (s) => s.functions.includes('Alimento') || s.stratum === 'Dosel'
  );
  const isArid = territoryTags.includes('arid');
  const mediumWaterCount = selectedSpecies.filter((s) => s.waterNeed === 'Media').length;
  const waterConflictInAridZone = isArid && mediumWaterCount > selectedSpecies.length / 2 && selectedSpecies.length >= 2;

  const strataCovered = Array.from(new Set(selectedSpecies.map((s) => s.stratum)));
  const feedback: string[] = [];

  if (selectedSpecies.length === 0) {
    feedback.push('Seleccioná al menos 2 especies para evaluar el gremio funcional.');
  } else {
    if (!hasNitrogenFixer) feedback.push('Falta fijadora de nitrógeno (ej. algarrobo, acacia visco, chañar o vicia).');
    if (!hasPollinator) feedback.push('Sumá una especie atractiva para polinizadores (ej. romero, jarilla o atamisqui).');
    if (!hasGroundcover) feedback.push('Falta cobertura viva/mulch (ej. vicia o menta contenida) para frenar evaporación.');
    if (waterConflictInAridZone) {
      feedback.push('En zona árida, más de la mitad del gremio demanda agua media: equilibrá con nativas de muy bajo consumo.');
    }
    if (feedback.length === 0) {
      feedback.push('Gremio balanceado: cubre múltiples estratos, fertilidad biológica, polinización y ahorro hídrico.');
    }
  }

  return {
    selectedSpecies,
    hasNitrogenFixer,
    hasPollinator,
    hasGroundcover,
    hasFoodOrCanopy,
    waterConflictInAridZone,
    strataCovered,
    feedback
  };
}

export interface GreywaterBiofilterResult {
  dailyGreywaterLiters: number;
  annualReusableLiters: number;
  bedAreaM2: number;
  bedLengthM: number;
  bedWidthM: number;
  recommendedMacrophytes: string[];
  safetyRules: string[];
}

/**
 * Computes subsurface horizontal flow wetland (biofilter) sizing for greywater
 * (shower + bathroom sink + laundry with biodegradable soap; excludes kitchen grease/blackwater).
 */
export function calculateGreywaterBiofilter(params: {
  peopleCount: number;
  includeLaundry: boolean;
  isColdOrMountain: boolean;
}): GreywaterBiofilterResult {
  const people = Math.max(1, params.peopleCount);
  const litersPerPerson = params.includeLaundry ? 85 : 55;
  const dailyGreywaterLiters = Math.round(people * litersPerPerson);
  const annualReusableLiters = dailyGreywaterLiters * 365;

  // Subsurface gravel bed ratio: ~1.0 m2 per 100 L/day in warm/temperate, ~1.35 m2 in cold/mountain
  const m2Per100L = params.isColdOrMountain ? 1.35 : 1.0;
  const bedAreaM2 = Number(Math.max(1.5, (dailyGreywaterLiters / 100) * m2Per100L).toFixed(1));
  const bedWidthM = Number(Math.max(1, Math.sqrt(bedAreaM2 / 2)).toFixed(1));
  const bedLengthM = Number((bedAreaM2 / bedWidthM).toFixed(1));

  return {
    dailyGreywaterLiters,
    annualReusableLiters,
    bedAreaM2,
    bedLengthM,
    bedWidthM,
    recommendedMacrophytes: ['Totora (Typha domingensis)', 'Junco (Schoenoplectus)', 'Achira (Canna indica)'],
    safetyRules: [
      'Instalar cámara desengrasadora y filtro de pelusas antes del lecho de grava.',
      'Usar jabones biodegradables bajos en sodio y fósforo para no salinizar el suelo.',
      'Reutilizar el efluente únicamente en riego subsuperficial de árboles, cortavientos o frutales altos; nunca en hortalizas de hoja o raíz de consumo crudo.'
    ]
  };
}

export interface BioconstructionSpec {
  technique: 'quincha_liviana' | 'btc' | 'fardo_paja' | 'superadobe';
  label: string;
  seismicRating: 'Muy alta (sismorresistente flexible)' | 'Alta (con encadenado)' | 'Media (requiere refuerzo)';
  thermalBehavior: string;
  recommendedEaveDepthCm: number;
  localMaterialMix: string;
  caution: string;
}

export function calculateBioconstructionSpec(params: {
  technique: BioconstructionSpec['technique'];
  bioregionTags: TerritoryTag[];
}): BioconstructionSpec {
  const isHighSolar = params.bioregionTags.includes('high_solar_radiation');
  const isHumid = params.bioregionTags.includes('humid_excess');
  const recommendedEaveDepthCm = isHighSolar ? 90 : isHumid ? 100 : 75;

  switch (params.technique) {
    case 'quincha_liviana':
      return {
        technique: 'quincha_liviana',
        label: 'Quincha liviana mejorada (estructura madera + trama + revoque barro)',
        seismicRating: 'Muy alta (sismorresistente flexible)',
        thermalBehavior:
          'Excelente equilibrio entre aislación (relleno liviano de paja/viruta) e inercia térmica interna del revoque.',
        recommendedEaveDepthCm,
        localMaterialMix: 'Postes de madera local tratada, caña/listones, tierra arcillosa + arena + paja picada.',
        caution: 'Elevar el sobrecimiento al menos 40 cm sobre el suelo natural con piedra u hormigón para aislar humedad capilar.'
      };
    case 'btc':
      return {
        technique: 'btc',
        label: 'BTC — Bloque de Tierra Comprimida',
        seismicRating: 'Alta (con encadenado)',
        thermalBehavior:
          'Alta masa térmica: amortigua picos de calor diurno del secano si se protege del sol directo de verano con aleros.',
        recommendedEaveDepthCm,
        localMaterialMix: 'Suelo tamizado (60–70% arena, 25–30% limo/arcilla) estabilizado con 6–8% cal o cemento.',
        caution: 'En Cuyo y zonas sísmicas exige columnas/encadenados y refuerzos normados según ordenanza municipal.'
      };
    case 'fardo_paja':
      return {
        technique: 'fardo_paja',
        label: 'Muros de fardos de paja con estructura de madera y revoque de tierra',
        seismicRating: 'Muy alta (sismorresistente flexible)',
        thermalBehavior:
          'Máxima aislación térmica para zonas frías de montaña (Patagonia / Pedemonte) y verano extremo.',
        recommendedEaveDepthCm,
        localMaterialMix: 'Fardos secos densos sin semillas, estructura independiente de madera y 3 capas de revoque transpirable cal/barro.',
        caution: 'Nunca sellar con revoques plásticos impermeables: los fardos deben respirar para evitar condensación interna.'
      };
    case 'superadobe':
      return {
        technique: 'superadobe',
        label: 'Superadobe (bolsas continuas compactadas con alambre de púas)',
        seismicRating: 'Alta (con encadenado)',
        thermalBehavior:
          'Muy alta inercia térmica en clima continental árido; ideal para bodegas frescas, cisternas semienterradas y cúpulas pequeñas.',
        recommendedEaveDepthCm,
        localMaterialMix: 'Suelo estabilizado compactado in situ en mangas continuas + alambre de púas entre hiladas.',
        caution: 'Cuidar drenaje perimetral e impermeabilización exterior transpirable en regiones húmedas.'
      };
  }
}

