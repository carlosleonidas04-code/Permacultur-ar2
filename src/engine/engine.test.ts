import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiagnosticResult, VERSION_MOTOR } from './diagnosticEngine';
import {
  calculateRainwaterHarvest,
  calculateCompostMix,
  calculateWindbreakProtection,
  evaluateEndogenousGuild,
  calculateGreywaterBiofilter,
  calculateBioconstructionSpec
} from './calculators';

test('diagnostic engine applies San Juan arid + Zonda rules and handles no_se safely', () => {
  const result = calculateDiagnosticResult(
    {
      water_source: 'red_municipal',
      irrigation_method: 'manguera_manual',
      organic_separation: 'no',
      compost: 'no',
      sun_hours: 'no_se',
      soil_state: 'degradado',
      garden: 'no_se',
      heating_cooling: 'acondicionado',
      community_participation: 'no',
      primary_interest: 'agua'
    },
    ['arid', 'high_solar_radiation', 'irrigated_valley', 'urban_heat', 'strong_winds'],
    'hogar'
  );

  assert.equal(result.version, VERSION_MOTOR);
  // agua: 50 + 40 (municipal) - 10 (manguera) - 15 (arid) - 10 (valley) = 55
  assert.equal(result.scores.agua, 55);
  // residuos_circularidad: 50 - 15 = 35 -> risk (< 40)
  assert.equal(result.scores.residuos_circularidad, 35);
  assert.ok(result.risks.includes('residuos_circularidad'));
  // biodiversidad_territorio: 50 - 5 (strong_winds) = 45
  assert.equal(result.scores.biodiversidad_territorio, 45);
  // Two "no_se" answers should generate 2 constructive uncertainties
  assert.equal(result.uncertainties.length, 2);
  // Top recommended routes should include agua-que-vuelve, suelo-vivo, disena-tu-lugar with alta priority
  const topSlugs = result.recommendedRoutes.slice(0, 3).map((r) => r.path.slug);
  assert.ok(topSlugs.includes('agua-que-vuelve'));
  assert.ok(topSlugs.includes('suelo-vivo'));
  assert.ok(topSlugs.includes('disena-tu-lugar'));
});

test('rainwater calculator matches Morrow 10m2 * 94mm baseline', () => {
  const rain = calculateRainwaterHarvest({
    roofAreaM2: 10,
    annualRainfallMm: 94,
    runoffCoefficient: 0.85,
    stormConcentrationFactor: 0.28,
    householdPeople: 3,
    dailyWaterNeedLitersPerPerson: 140
  });

  assert.equal(rain.theoreticalAnnualLiters, 940);
  assert.equal(rain.effectiveAnnualLiters, 799);
  assert.ok(rain.recommendedTankLiters >= 250);
  assert.ok(rain.householdAutonomyDays > 1);
});

test('compost C:N mixer distinguishes balanced, carbon-poor, and carbon-heavy piles', () => {
  const balanced = calculateCompostMix({ greenKg: 10, brownKg: 10 });
  assert.equal(balanced.status, 'Equilibrado');
  assert.ok(balanced.cnRatio >= 24 && balanced.cnRatio <= 34);

  const tooWet = calculateCompostMix({ greenKg: 20, brownKg: 2 });
  assert.equal(tooWet.status, 'Falta carbono (seco)');

  const tooDry = calculateCompostMix({ greenKg: 1, brownKg: 25 });
  assert.equal(tooDry.status, 'Exceso de carbono (lento)');
});

test('windbreak calculator computes 5H-10H protection and Zonda porosity', () => {
  const wb = calculateWindbreakProtection(6, ['arid', 'strong_winds']);
  assert.equal(wb.strongProtectionMeters, 30);
  assert.equal(wb.extendedProtectionMeters, 60);
  assert.equal(wb.recommendedPorosityPct, 45);
  assert.equal(wb.stratumCount, 3);
});

test('endogenous guild evaluator detects balanced native arid guild vs water conflict', () => {
  const balanced = evaluateEndogenousGuild(['algarrobo', 'jarilla', 'vicia'], ['arid']);
  assert.equal(balanced.hasNitrogenFixer, true);
  assert.equal(balanced.hasPollinator, true);
  assert.equal(balanced.hasGroundcover, true);
  assert.equal(balanced.waterConflictInAridZone, false);

  const thirsty = evaluateEndogenousGuild(['acelga', 'pimiento', 'menta'], ['arid']);
  assert.equal(thirsty.waterConflictInAridZone, true);
});

test('greywater biofilter sizing computes bed area, dimensions, and safety rules', () => {
  const bio = calculateGreywaterBiofilter({
    peopleCount: 4,
    includeLaundry: true,
    isColdOrMountain: false
  });
  assert.equal(bio.dailyGreywaterLiters, 340);
  assert.equal(bio.bedAreaM2, 3.4);
  assert.ok(bio.recommendedMacrophytes.length >= 3);
  assert.ok(bio.safetyRules.length >= 3);
});

test('bioconstruction spec prioritizes seismic flexibility for quincha and 90cm eaves under high solar radiation', () => {
  const spec = calculateBioconstructionSpec({
    technique: 'quincha_liviana',
    bioregionTags: ['arid', 'high_solar_radiation', 'strong_winds']
  });
  assert.equal(spec.seismicRating, 'Muy alta (sismorresistente flexible)');
  assert.equal(spec.recommendedEaveDepthCm, 90);
});
