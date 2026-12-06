import {
  Droplets,
  Sprout,
  Wind,
  Layers,
  Compass,
  Plus,
  Trash2,
  Filter,
  Building2,
  CheckCircle2,
  Circle,
  AlertTriangle
} from 'lucide-react';
import { useState } from 'react';
import { YEOMANS_SCALE_LAYERS } from '../data/libraryExtensions';
import {
  SPECIES_CATALOG,
  type BioregionProfile,
  type UserProfileSpec
} from '../data/permacultureCatalog';
import {
  calculateBioconstructionSpec,
  calculateCompostMix,
  calculateGreywaterBiofilter,
  calculateRainwaterHarvest,
  calculateWindbreakProtection,
  evaluateEndogenousGuild,
  type BioconstructionSpec
} from '../engine/calculators';

interface ZoneElement {
  id: string;
  label: string;
  zone: 0 | 1 | 2 | 3 | 4 | 5;
  functionLink: string;
}

interface ExperimentationLabProps {
  bioregion: BioregionProfile;
  userProfile: UserProfileSpec;
}

type LabToolId = 'agua' | 'biofiltro' | 'compost' | 'cortavientos' | 'gremios' | 'zonas' | 'yeomans';

const INITIAL_ZONE_ELEMENTS: ZoneElement[] = [
  { id: 'el_casa', label: 'Vivienda / Aula (Zona 0)', zone: 0, functionLink: 'Techo capta lluvia y genera aguas grises' },
  { id: 'el_espiral', label: 'Espiral de aromáticas', zone: 1, functionLink: 'Uso diario junto a cocina' },
  { id: 'el_compost', label: 'Compostera a la sombra', zone: 1, functionLink: 'Recibe orgánicos de cocina → nutre huerta' },
  { id: 'el_huerta', label: 'Canteros con mulching y goteo', zone: 2, functionLink: 'Recibe compost maduro y riego localizado' },
  { id: 'el_cortina', label: 'Cortavientos nativo permeable', zone: 3, functionLink: 'Filtra viento Zonda/Oeste y da leña/vainas' },
  { id: 'el_monte', label: 'Parche de flora nativa sin intervenir', zone: 5, functionLink: 'Refugio de polinizadores y línea base ecológica' }
];

const QUICK_ZONE_PRESETS: { label: string; defaultZone: 0 | 1 | 2 | 3 | 4 | 5; functionLink: string }[] = [
  { label: 'Tanque de captación pluvial', defaultZone: 1, functionLink: 'Almacena agua de techo Zona 0 para goteo' },
  { label: 'Gallinero tractor / aves', defaultZone: 2, functionLink: 'Controla plagas y aporta nitrógeno al compost' },
  { label: 'Zanja de infiltración (Swale)', defaultZone: 3, functionLink: 'Recarga humedad profunda en curva de nivel' },
  { label: 'Bosque comestible / Monte', defaultZone: 4, functionLink: 'Madera, sombra y biodiversidad plurianual' }
];

export function ExperimentationLab({ bioregion, userProfile }: ExperimentationLabProps) {
  const [activeTool, setActiveTool] = useState<LabToolId>('agua');

  // Tool 1: Rainwater
  const [roofArea, setRoofArea] = useState<number>(userProfile.defaultAreaM2);
  const [runoffCoeff, setRunoffCoeff] = useState<number>(0.85);
  const [peopleCount, setPeopleCount] = useState<number>(userProfile.defaultHouseholdPeople);

  // Tool 2: Compost C:N
  const [greenKg, setGreenKg] = useState<number>(12);
  const [brownKg, setBrownKg] = useState<number>(12);

  // Tool 3: Windbreak
  const [barrierHeight, setBarrierHeight] = useState<number>(5);

  // Tool 4: Guild Builder
  const [selectedSpeciesIds, setSelectedSpeciesIds] = useState<string[]>(
    bioregion.recommendedNativeSpeciesIds.slice(0, 3)
  );

  // Tool 5: Zones 0-5 & Sectors
  const [zoneElements, setZoneElements] = useState<ZoneElement[]>(INITIAL_ZONE_ELEMENTS);
  const [activeSectors, setActiveSectors] = useState<string[]>(['Sol de verano (Norte/Oeste)', 'Viento dominante']);

  // Tool 6: Greywater Biofilter
  const [greyPeople, setGreyPeople] = useState<number>(userProfile.defaultHouseholdPeople);
  const [includeLaundry, setIncludeLaundry] = useState<boolean>(true);
  const [isColdOrMountain, setIsColdOrMountain] = useState<boolean>(
    bioregion.id === 'patagonia_andina' || bioregion.id === 'cuyo_piedemonte'
  );

  // Tool 7: Yeomans & Bioconstruction
  const [checkedLayers, setCheckedLayers] = useState<number[]>([1, 2, 3]);
  const [bioTechnique, setBioTechnique] = useState<BioconstructionSpec['technique']>('quincha_liviana');

  const rainResult = calculateRainwaterHarvest({
    roofAreaM2: roofArea,
    annualRainfallMm: bioregion.rainfallMmPerYear,
    runoffCoefficient: runoffCoeff,
    stormConcentrationFactor: bioregion.stormConcentrationFactor,
    householdPeople: peopleCount,
    dailyWaterNeedLitersPerPerson: bioregion.dailyWaterNeedLitersPerPerson
  });

  const compostResult = calculateCompostMix({ greenKg, brownKg });
  const windbreakResult = calculateWindbreakProtection(barrierHeight, bioregion.tags);
  const guildResult = evaluateEndogenousGuild(selectedSpeciesIds, bioregion.tags);
  const greywaterResult = calculateGreywaterBiofilter({
    peopleCount: greyPeople,
    includeLaundry,
    isColdOrMountain
  });
  const bioSpec = calculateBioconstructionSpec({
    technique: bioTechnique,
    bioregionTags: bioregion.tags
  });

  const toggleSpecies = (id: string) => {
    setSelectedSpeciesIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSector = (sector: string) => {
    setActiveSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const addZoneElement = (preset: { label: string; defaultZone: 0 | 1 | 2 | 3 | 4 | 5; functionLink: string }) => {
    setZoneElements((prev) => [
      ...prev,
      {
        id: `el_${Date.now()}`,
        label: preset.label,
        zone: preset.defaultZone,
        functionLink: preset.functionLink
      }
    ]);
  };

  const moveElementZone = (id: string, nextZone: 0 | 1 | 2 | 3 | 4 | 5) => {
    setZoneElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, zone: nextZone } : el))
    );
  };

  const removeZoneElement = (id: string) => {
    setZoneElements((prev) => prev.filter((el) => el.id !== id));
  };

  const toggleLayer = (order: number) => {
    setCheckedLayers((prev) =>
      prev.includes(order) ? prev.filter((item) => item !== order) : [...prev, order]
    );
  };

  const tools: { id: LabToolId; label: string; icon: typeof Droplets }[] = [
    { id: 'agua', label: 'Captación Hídrica', icon: Droplets },
    { id: 'biofiltro', label: 'Biofiltro Aguas Grises', icon: Filter },
    { id: 'compost', label: 'Mezclador C:N', icon: Sprout },
    { id: 'cortavientos', label: 'Cortavientos 5H–10H', icon: Wind },
    { id: 'gremios', label: 'Gremios Endógenos', icon: Layers },
    { id: 'zonas', label: 'Zonas 0–5 y Sectores', icon: Compass },
    { id: 'yeomans', label: 'Yeomans y Bioconstrucción', icon: Building2 }
  ];

  return (
    <section aria-labelledby="lab-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#52584F]">
            Experimentación paramétrica · {bioregion.name} ({bioregion.rainfallMmPerYear} mm/año)
          </p>
          <h2 id="lab-heading" className="mt-1 font-display text-3xl font-semibold text-[#1C211C]">
            Laboratorio de Diseño Endógeno
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4A5148]">
            Simulá decisiones físicas reales antes de excavar, construir o plantar: agua de techo, balance de compost, cortina contra viento, asociaciones nativas y ubicación relativa por zonas.
          </p>
        </div>
      </div>

      {/* Tool Selector */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-[#E2DDD2] bg-[#ECE8DF] p-1.5">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                isActive
                  ? 'bg-[#FFFFFF] text-[#1F5C3F] shadow-xs'
                  : 'text-[#4A5148] hover:text-[#1C211C]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tool.label}
            </button>
          );
        })}
      </div>

      {/* TOOL 1: RAINWATER HARVESTING */}
      {activeTool === 'agua' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Balance de Captación Pluvial (Morrow)
              </h3>
              <span className="font-mono text-xs text-[#2A6F97]">
                Lluvia regional: {bioregion.rainfallMmPerYear} mm/año
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Captación efectiva anual</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#2A6F97]">
                  {rainResult.effectiveAnnualLiters.toLocaleString('es-AR')} L
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#61685E]">
                  Teórico: {rainResult.theoreticalAnnualLiters.toLocaleString('es-AR')} L
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Tanque mínimo sugerido</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1C211C]">
                  {rainResult.recommendedTankLiters.toLocaleString('es-AR')} L
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#61685E]">
                  Tormenta pico: {rainResult.peakStormLiters.toLocaleString('es-AR')} L
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Autonomía del grupo</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1F5C3F]">
                  {rainResult.householdAutonomyDays} días
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#61685E]">
                  {peopleCount} pers. · {bioregion.dailyWaterNeedLitersPerPerson} L/día
                </p>
              </div>
            </div>

            {/* Interactive SVG Hydrological Diagram */}
            <div className="mt-6 rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
              <svg
                viewBox="0 0 560 190"
                role="img"
                aria-label="Diagrama de captación pluvial techo, desvío de primeras aguas y cisterna"
                className="w-full h-auto"
              >
                {/* Sky rain lines */}
                <line x1="70" y1="15" x2="60" y2="38" stroke="#2A6F97" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="140" y1="12" x2="130" y2="35" stroke="#2A6F97" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="210" y1="18" x2="200" y2="41" stroke="#2A6F97" strokeWidth="1.5" strokeDasharray="3 3" />

                {/* House + Roof */}
                <polygon points="40,85 160,38 280,85" fill="#8C6A4F" fillOpacity="0.85" />
                <rect x="60" y="85" width="200" height="75" fill="#E8E2D5" stroke="#8C6A4F" strokeWidth="1.5" />
                <text x="160" y="120" textAnchor="middle" className="fill-[#1C211C] text-[11px] font-semibold">
                  Techo: {roofArea} m²
                </text>
                <text x="160" y="136" textAnchor="middle" className="fill-[#5A6056] text-[10px]">
                  Coeficiente escorrentía: {runoffCoeff}
                </text>

                {/* Gutter + First Flush */}
                <polyline points="280,85 335,85 335,135" fill="none" stroke="#2A6F97" strokeWidth="3" />
                <rect x="325" y="125" width="20" height="35" rx="3" fill="#D98B26" fillOpacity="0.3" stroke="#D98B26" strokeWidth="1.5" />
                <text x="335" y="174" textAnchor="middle" className="fill-[#7A5230] text-[9.5px]">
                  1ª lluvia
                </text>

                {/* Pipe to Cistern */}
                <line x1="335" y1="98" x2="410" y2="98" stroke="#2A6F97" strokeWidth="3" />

                {/* Cistern */}
                <rect x="410" y="75" width="110" height="85" rx="6" fill="#FFFFFF" stroke="#2A6F97" strokeWidth="2" />
                {(() => {
                  const fillRatio = Math.min(1, rainResult.effectiveAnnualLiters / Math.max(1000, rainResult.recommendedTankLiters * 2));
                  const waterHeight = Math.max(14, Math.round(75 * fillRatio));
                  return (
                    <rect
                      x="412"
                      y={158 - waterHeight}
                      width="106"
                      height={waterHeight}
                      rx="4"
                      fill="#2A6F97"
                      fillOpacity="0.28"
                    />
                  );
                })()}
                <text x="465" y="112" textAnchor="middle" className="fill-[#1C211C] text-[11px] font-semibold">
                  Cisterna
                </text>
                <text x="465" y="128" textAnchor="middle" className="fill-[#2A6F97] text-[11px] font-semibold">
                  {rainResult.recommendedTankLiters} L
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">Parámetros del predio</h3>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="roof-area-slider">Superficie de techo útil</label>
                <span className="font-mono tabular-nums">{roofArea} m²</span>
              </div>
              <input
                id="roof-area-slider"
                type="range"
                min={5}
                max={400}
                step={5}
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="mt-2 w-full accent-[#1F5C3F]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#353B34]">Material del techo (escorrentía)</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { label: 'Chapa (0.90)', val: 0.9 },
                  { label: 'Teja/Losa (0.85)', val: 0.85 },
                  { label: 'Tierra/Verde (0.45)', val: 0.45 }
                ].map((mat) => (
                  <button
                    key={mat.label}
                    type="button"
                    onClick={() => setRunoffCoeff(mat.val)}
                    className={`rounded-md border px-2 py-2 text-[11px] font-medium ${
                      runoffCoeff === mat.val
                        ? 'border-[#1F5C3F] bg-[#1F5C3F]/10 text-[#1F5C3F]'
                        : 'border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5148]'
                    }`}
                  >
                    {mat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="people-slider">Personas / usuarios del espacio</label>
                <span className="font-mono tabular-nums">{peopleCount}</span>
              </div>
              <input
                id="people-slider"
                type="range"
                min={1}
                max={80}
                step={1}
                value={peopleCount}
                onChange={(e) => setPeopleCount(Number(e.target.value))}
                className="mt-2 w-full accent-[#1F5C3F]"
              />
            </div>

            <div className="border-t border-[#ECE8DF] pt-4 text-xs leading-relaxed text-[#4A5148]">
              <p className="font-semibold text-[#1C211C]">Fórmula aplicada:</p>
              <p className="mt-1 font-mono text-[11px] text-[#5A6056]">
                Litros = Techo (m²) × Lluvia ({bioregion.rainfallMmPerYear} mm) × Escorrentía ({runoffCoeff})
              </p>
              <p className="mt-2">
                En bioregiones áridas como San Juan las lluvias son concentradas en pocos eventos: dimensionar por tormenta pico evita desbordes y desperdicio.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 2: COMPOST C:N MIXER */}
      {activeTool === 'compost' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Mezclador de Compostaje (Relación Carbono : Nitrógeno)
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Relación C:N estimada</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1C211C]">
                  {compostResult.cnRatio}:1
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#1F5C3F]">
                  {compostResult.status}
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Carga total inicial</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#7A5230]">
                  {compostResult.totalKg} kg
                </p>
                <p className="mt-1 text-[11px] text-[#61685E]">Húmedos + secos</p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Compost maduro esperado</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#3E7C4F]">
                  ~{compostResult.estimatedFinishedCompostKg} kg
                </p>
                <p className="mt-1 text-[11px] text-[#61685E]">Reducción ~55% en 90 días</p>
              </div>
            </div>

            {/* Balance Meter */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium text-[#5A6056]">
                <span>Exceso Nitrógeno (&lt;24:1)</span>
                <span className="font-semibold text-[#1F5C3F]">Óptimo (25:1 – 32:1)</span>
                <span>Exceso Carbono (&gt;34:1)</span>
              </div>
              <div className="relative mt-2 h-4 w-full overflow-hidden rounded-md bg-[#ECE8DF]">
                <div
                  className="absolute inset-y-0 left-[30%] w-[25%] bg-[#1F5C3F]/20"
                  aria-hidden="true"
                />
                <div
                  className="h-full bg-[#7A5230] transition-all duration-150"
                  style={{
                    width: `${Math.min(100, Math.max(4, (compostResult.cnRatio / 60) * 100))}%`
                  }}
                />
              </div>
              <p className="mt-3 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-3.5 text-sm text-[#353B34]">
                {compostResult.recommendation}
              </p>
            </div>
          </div>

          <div className="space-y-5 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">Aportes de la pila</h3>
            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="green-kg">Frescos / Nitrógeno (cocina, restos verdes)</label>
                <span className="font-mono tabular-nums">{greenKg} kg</span>
              </div>
              <input
                id="green-kg"
                type="range"
                min={0}
                max={60}
                step={1}
                value={greenKg}
                onChange={(e) => setGreenKg(Number(e.target.value))}
                className="mt-2 w-full accent-[#3E7C4F]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="brown-kg">Secos / Carbono (hojarasca, paja, cartón)</label>
                <span className="font-mono tabular-nums">{brownKg} kg</span>
              </div>
              <input
                id="brown-kg"
                type="range"
                min={0}
                max={60}
                step={1}
                value={brownKg}
                onChange={(e) => setBrownKg(Number(e.target.value))}
                className="mt-2 w-full accent-[#7A5230]"
              />
            </div>

            <p className="text-xs leading-relaxed text-[#5A6056]">
              En climas secos y ventosos, tapá la pila con arpillera o sombra para conservar la humedad de «esponja escurrida» (~50–60%) sin perder nitrógeno por volatilización.
            </p>
          </div>
        </div>
      )}

      {/* TOOL 3: WINDBREAK 5H-10H */}
      {activeTool === 'cortavientos' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Cortina Cortavientos Filtrante (Regla 5H–10H de Morrow)
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Zona de abrigo fuerte (5×H)</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1F5C3F]">
                  {windbreakResult.strongProtectionMeters} m
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Alcance extendido (10×H)</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1C211C]">
                  {windbreakResult.extendedProtectionMeters} m
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Porosidad óptima</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#2A6F97]">
                  ~{windbreakResult.recommendedPorosityPct}%
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
              <svg
                viewBox="0 0 560 175"
                role="img"
                aria-label="Perfil aerodinámico de cortavientos permeable multiestrato"
                className="w-full h-auto"
              >
                {/* Ground */}
                <line x1="20" y1="145" x2="540" y2="145" stroke="#7A5230" strokeWidth="2" />
                {/* Incoming wind */}
                <path d="M 25 55 L 110 55" stroke="#C75146" strokeWidth="2" strokeDasharray="5 3" />
                <path d="M 25 85 L 110 85" stroke="#C75146" strokeWidth="2" strokeDasharray="5 3" />
                <text x="25" y="42" className="fill-[#B6493E] text-[10px] font-semibold">
                  Viento Zonda / Oeste
                </text>

                {/* 3-stratum windbreak */}
                <ellipse cx="145" cy="70" rx="22" ry="48" fill="#1F5C3F" fillOpacity="0.8" />
                <ellipse cx="122" cy="105" rx="16" ry="26" fill="#3E7C4F" fillOpacity="0.85" />
                <ellipse cx="168" cy="118" rx="14" ry="18" fill="#6C8E4E" fillOpacity="0.85" />
                <text x="145" y="164" textAnchor="middle" className="fill-[#1C211C] text-[10px] font-semibold">
                  Altura H = {barrierHeight} m
                </text>

                {/* Deflected air curve */}
                <path d="M 110 55 Q 200 22 490 65" fill="none" stroke="#2A6F97" strokeWidth="2" />
                {/* Protected zone */}
                <rect x="180" y="102" width="160" height="43" fill="#1F5C3F" fillOpacity="0.12" />
                <rect x="340" y="114" width="160" height="31" fill="#7FB069" fillOpacity="0.12" />
                <text x="260" y="128" textAnchor="middle" className="fill-[#1F5C3F] text-[10px] font-semibold">
                  5×H ({windbreakResult.strongProtectionMeters} m)
                </text>
                <text x="420" y="133" textAnchor="middle" className="fill-[#4A5148] text-[10px]">
                  10×H ({windbreakResult.extendedProtectionMeters} m)
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">Configurar altura madura</h3>
            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="wb-height">Altura estimada de la cortina (H)</label>
                <span className="font-mono tabular-nums">{barrierHeight} m</span>
              </div>
              <input
                id="wb-height"
                type="range"
                min={2}
                max={14}
                step={0.5}
                value={barrierHeight}
                onChange={(e) => setBarrierHeight(Number(e.target.value))}
                className="mt-2 w-full accent-[#1F5C3F]"
              />
            </div>

            <p className="text-xs leading-relaxed text-[#4A5148]">{windbreakResult.note}</p>
            <div className="border-t border-[#ECE8DF] pt-3">
              <p className="text-xs font-semibold text-[#1C211C]">
                Especies endógenas sugeridas para {bioregion.provinceOrRegion}:
              </p>
              <ul className="mt-2 space-y-1 text-xs text-[#4A5148]">
                {SPECIES_CATALOG.filter((s) => bioregion.recommendedNativeSpeciesIds.includes(s.id)).map((s) => (
                  <li key={s.id}>
                    • <span className="font-medium text-[#1C211C]">{s.commonName}</span> ({s.stratum} · agua {s.waterNeed.toLowerCase()})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 4: ENDOGENOUS GUILD BUILDER */}
      {activeTool === 'gremios' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Armador de Gremios Vegetales Endógenos
            </h3>
            <p className="mt-1 text-xs text-[#5A6056]">
              Activá o desactivá especies para comprobar estratos, fijación de nitrógeno, polinizadores y compatibilidad hídrica en {bioregion.provinceOrRegion}.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SPECIES_CATALOG.map((species) => {
                const isSelected = selectedSpeciesIds.includes(species.id);
                const nativeToBioregion = species.bioregions.includes(bioregion.id);
                return (
                  <button
                    key={species.id}
                    type="button"
                    onClick={() => toggleSpecies(species.id)}
                    aria-pressed={isSelected}
                    className={`rounded-lg border p-3 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#1F5C3F] bg-[#1F5C3F]/8'
                        : 'border-[#E6E1D6] bg-[#FAF8F4] hover:border-[#BEB6A6]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1C211C]">{species.commonName}</span>
                      <span className="text-[11px] font-medium text-[#5A6056]">
                        {species.stratum}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#52584F]">
                      {species.origin} · Agua {species.waterNeed.toLowerCase()}
                      {nativeToBioregion ? ' · Apta bioregión' : ''}
                    </p>
                    <p className="mt-1 text-[11px] text-[#3E7C4F]">
                      {species.functions.join(' · ')}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">
              Evaluación funcional del gremio ({guildResult.selectedSpecies.length} especies)
            </h3>

            <dl className="divide-y divide-[#ECE8DF] text-xs">
              {[
                { label: 'Fijación biológica de Nitrógeno', ok: guildResult.hasNitrogenFixer },
                { label: 'Atracción de polinizadores', ok: guildResult.hasPollinator },
                { label: 'Cobertura viva / Mulching', ok: guildResult.hasGroundcover },
                { label: 'Producción / Dosel estructurante', ok: guildResult.hasFoodOrCanopy },
                { label: 'Compatibilidad hídrica regional', ok: !guildResult.waterConflictInAridZone }
              ].map((check) => (
                <div key={check.label} className="flex items-center justify-between py-2.5">
                  <dt className="text-[#4A5148]">{check.label}</dt>
                  <dd
                    className={`font-mono font-semibold ${
                      check.ok ? 'text-[#1F5C3F]' : 'text-[#B6493E]'
                    }`}
                  >
                    {check.ok ? 'CUBIERTO' : 'PENDIENTE'}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-3.5">
              <p className="text-xs font-semibold text-[#1C211C]">
                Estratos cubiertos ({guildResult.strataCovered.length}/5):
              </p>
              <p className="mt-1 text-xs text-[#4A5148]">
                {guildResult.strataCovered.length > 0 ? guildResult.strataCovered.join(' · ') : 'Ninguno aún'}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#353B34]">
                {guildResult.feedback.map((msg, i) => (
                  <li key={i}>• {msg}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 5: ZONES 0-5 & SECTORS MAPPER */}
      {activeTool === 'zonas' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Laboratorio de Zonas 0–5 y Sectores Externos
            </h3>
            <p className="mt-1 text-xs text-[#5A6056]">
              Experimentá la ubicación relativa: reasigná elementos entre zonas según frecuencia de visita y activá vectores energéticos externos.
            </p>

            {/* Concentric Zones Diagram */}
            <div className="mt-4 flex flex-col items-center rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
              <svg
                viewBox="0 0 420 260"
                role="img"
                aria-label="Diagrama concéntrico de Zonas permaculturales 0 a 5 y sectores"
                className="w-full max-w-[440px] h-auto"
              >
                {[5, 4, 3, 2, 1, 0].map((z) => {
                  const r = 22 + z * 19;
                  const colors = ['#1F5C3F', '#3E7C4F', '#6C8E4E', '#97AD73', '#C4C8A4', '#DFD9C8'];
                  const countInZone = zoneElements.filter((el) => el.zone === z).length;
                  return (
                    <g key={z}>
                      <circle
                        cx={210}
                        cy={130}
                        r={r}
                        fill={colors[z]}
                        fillOpacity={z === 0 ? 0.9 : 0.25}
                        stroke="#8C8678"
                        strokeWidth="1"
                      />
                      <text
                        x={210}
                        y={130 - r + 11}
                        textAnchor="middle"
                        className={`text-[9px] font-semibold ${z === 0 ? 'fill-[#F7F5F0]' : 'fill-[#1C211C]'}`}
                      >
                        Z{z} ({countInZone})
                      </text>
                    </g>
                  );
                })}
                {activeSectors.includes('Viento dominante') && (
                  <g>
                    <line x1="20" y1="35" x2="95" y2="80" stroke="#B6493E" strokeWidth="2.5" strokeDasharray="4 3" />
                    <text x="18" y="26" className="fill-[#B6493E] text-[9.5px] font-semibold">
                      Viento Zonda / Oeste
                    </text>
                  </g>
                )}
                {activeSectors.includes('Sol de verano (Norte/Oeste)') && (
                  <g>
                    <line x1="395" y1="35" x2="315" y2="80" stroke="#D98B26" strokeWidth="2.5" />
                    <text x="320" y="26" className="fill-[#9C6D1E] text-[9.5px] font-semibold">
                      Sol intenso
                    </text>
                  </g>
                )}
                {activeSectors.includes('Escorrentía / Pendiente') && (
                  <g>
                    <line x1="30" y1="225" x2="115" y2="185" stroke="#2A6F97" strokeWidth="2.5" />
                    <text x="20" y="242" className="fill-[#2A6F97] text-[9.5px] font-semibold">
                      Escorrentía agua
                    </text>
                  </g>
                )}
              </svg>

              <div className="mt-3 flex flex-wrap gap-2">
                {['Sol de verano (Norte/Oeste)', 'Viento dominante', 'Escorrentía / Pendiente'].map((sec) => {
                  const active = activeSectors.includes(sec);
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => toggleSector(sec)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                        active
                          ? 'border-[#1F5C3F] bg-[#1F5C3F] text-[#F7F5F0]'
                          : 'border-[#D8D2C5] bg-[#FFFFFF] text-[#4A5148]'
                      }`}
                    >
                      {active ? `Sector activo: ${sec}` : `+ ${sec}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">
              Elementos por zona de uso
            </h3>

            <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
              {zoneElements.map((el) => (
                <div
                  key={el.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#1C211C]">{el.label}</p>
                    <p className="truncate text-[11px] text-[#5A6056]">{el.functionLink}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <select
                      aria-label={`Zona de ${el.label}`}
                      value={el.zone}
                      onChange={(e) => moveElementZone(el.id, Number(e.target.value) as 0 | 1 | 2 | 3 | 4 | 5)}
                      className="rounded border border-[#D8D2C5] bg-[#FFFFFF] px-2 py-1 font-mono text-xs"
                    >
                      {[0, 1, 2, 3, 4, 5].map((z) => (
                        <option key={z} value={z}>
                          Z{z}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeZoneElement(el.id)}
                      aria-label={`Quitar ${el.label}`}
                      className="rounded p-1 text-[#61685E] hover:text-[#B6493E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#ECE8DF] pt-3">
              <p className="text-xs font-medium text-[#52584F]">Agregar componente para probar ubicación:</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_ZONE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => addZoneElement(preset)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#D8D2C5] bg-[#FFFFFF] px-2.5 py-1.5 text-[11px] font-medium text-[#353B34] hover:border-[#1F5C3F]"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 6: GREYWATER BIOFILTER */}
      {activeTool === 'biofiltro' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Humedal Subsuperficial para Aguas Grises
              </h3>
              <span className="font-mono text-xs text-[#2A6F97]">
                Flujo horizontal en grava · Sin agua expuesta
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Caudal gris diario</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#2A6F97]">
                  {greywaterResult.dailyGreywaterLiters.toLocaleString('es-AR')} L/día
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#61685E]">
                  {greyPeople} pers. · {includeLaundry ? 'Ducha + lavarropas' : 'Solo ducha y lavabo'}
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Superficie de biofiltro</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1F5C3F]">
                  {greywaterResult.bedAreaM2} m²
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#61685E]">
                  L × A: {greywaterResult.bedLengthM} m × {greywaterResult.bedWidthM} m
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
                <p className="text-xs text-[#5A6056]">Agua recuperable anual</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1C211C]">
                  {greywaterResult.annualReusableLiters.toLocaleString('es-AR')} L
                </p>
                <p className="mt-1 text-[11px] text-[#61685E]">Para forestación y cortavientos</p>
              </div>
            </div>

            {/* Subsurface Biofilter Cross-section SVG */}
            <div className="mt-6 rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4">
              <svg
                viewBox="0 0 560 190"
                role="img"
                aria-label="Corte transversal de biofiltro de aguas grises con trampa de grasas, lecho de grava con totoras y riego subsuperficial a árboles"
                className="w-full h-auto"
              >
                {/* Inlet from shower/laundry */}
                <line x1="15" y1="62" x2="72" y2="62" stroke="#2A6F97" strokeWidth="4" />
                <text x="15" y="48" className="fill-[#353B34] text-[9.5px] font-semibold">
                  Ducha / Lavadero
                </text>

                {/* Grease trap */}
                <rect x="72" y="48" width="66" height="58" rx="4" fill="#FFFFFF" stroke="#8C6A4F" strokeWidth="2" />
                <line x1="105" y1="50" x2="105" y2="85" stroke="#8C6A4F" strokeWidth="1.5" />
                <text x="105" y="122" textAnchor="middle" className="fill-[#7A5230] text-[9.5px] font-semibold">
                  Trampa grasas
                </text>

                {/* Pipe into gravel bed */}
                <line x1="138" y1="84" x2="175" y2="84" stroke="#2A6F97" strokeWidth="3.5" />

                {/* Subsurface gravel bed */}
                <rect x="175" y="65" width="230" height="72" rx="4" fill="#E3DDD0" stroke="#5A6056" strokeWidth="2" />
                {/* Water level below gravel top (5cm dry cover) */}
                <rect x="177" y="83" width="226" height="52" fill="#2A6F97" fillOpacity="0.22" />
                <text x="290" y="77" textAnchor="middle" className="fill-[#4A5148] text-[9px] font-medium">
                  5 cm grava seca superior (sin mosquitos)
                </text>
                <text x="290" y="154" textAnchor="middle" className="fill-[#1F5C3F] text-[10px] font-semibold">
                  Lecho grava {greywaterResult.bedLengthM} m × {greywaterResult.bedWidthM} m ({greywaterResult.bedAreaM2} m²)
                </text>

                {/* Macrophytes (Totora / Junco / Achira) */}
                {[215, 265, 315, 365].map((xPos, idx) => (
                  <g key={xPos}>
                    <line x1={xPos} y1="65" x2={xPos - 4} y2="22" stroke="#1F5C3F" strokeWidth="2.5" />
                    <line x1={xPos} y1="65" x2={xPos + 5} y2="27" stroke="#3E7C4F" strokeWidth="2" />
                    {idx % 2 === 0 && <rect x={xPos - 5.5} y="24" width="3.5" height="10" rx="1.5" fill="#7A5230" />}
                  </g>
                ))}

                {/* Outlet pipe to tree root zone */}
                <polyline points="405,112 455,112 455,132 515,132" fill="none" stroke="#1F5C3F" strokeWidth="3" />
                <circle cx="515" cy="76" r="24" fill="#3E7C4F" fillOpacity="0.8" />
                <line x1="515" y1="95" x2="515" y2="136" stroke="#7A5230" strokeWidth="4" />
                <text x="515" y="154" textAnchor="middle" className="fill-[#1C211C] text-[9.5px] font-semibold">
                  Árboles / Cortina
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">Dimensionamiento y seguridad</h3>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#353B34]">
                <label htmlFor="grey-people">Personas en el espacio</label>
                <span className="font-mono tabular-nums">{greyPeople}</span>
              </div>
              <input
                id="grey-people"
                type="range"
                min={1}
                max={40}
                step={1}
                value={greyPeople}
                onChange={(e) => setGreyPeople(Number(e.target.value))}
                className="mt-2 w-full accent-[#2A6F97]"
              />
            </div>

            <div className="space-y-2.5 border-t border-[#ECE8DF] pt-3">
              <label className="flex items-start gap-2.5 text-xs text-[#353B34] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLaundry}
                  onChange={(e) => setIncludeLaundry(e.target.checked)}
                  className="mt-0.5 accent-[#1F5C3F]"
                />
                <span>Incluir lavarropas (con filtro de pelusas y jabón biodegradable bajo en sodio)</span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[#353B34] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isColdOrMountain}
                  onChange={(e) => setIsColdOrMountain(e.target.checked)}
                  className="mt-0.5 accent-[#1F5C3F]"
                />
                <span>Clima frío o montaña (+35% de superficie para actividad microbiana invernal)</span>
              </label>
            </div>

            <div className="border-t border-[#ECE8DF] pt-3">
              <p className="text-xs font-semibold text-[#1C211C]">Macrófitas recomendadas:</p>
              <p className="mt-1 text-xs text-[#4A5148]">
                {greywaterResult.recommendedMacrophytes.join(' · ')}
              </p>
            </div>

            <div className="rounded-lg border border-[#E5C9C4] bg-[#FDF6F5] p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9C3B31]">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Reglas sanitarias obligatorias
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#6B2B24]">
                {greywaterResult.safetyRules.map((rule, idx) => (
                  <li key={idx}>• {rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 7: YEOMANS SCALE OF PERMANENCE & BIOCONSTRUCTION */}
      {activeTool === 'yeomans' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Escala de Permanencia de Yeomans (Orden Keyline)
              </h3>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#1F5C3F]">
                {checkedLayers.length}/{YEOMANS_SCALE_LAYERS.length} capas relevadas
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5A6056]">
              Diseñá de lo más permanente a lo más modificable: nunca traces caminos ni construyas Zona 0 antes de leer el relieve y el flujo del agua.
            </p>

            <div className="mt-4 space-y-2">
              {YEOMANS_SCALE_LAYERS.map((item) => {
                const checked = checkedLayers.includes(item.order);
                return (
                  <button
                    key={item.order}
                    type="button"
                    onClick={() => toggleLayer(item.order)}
                    aria-pressed={checked}
                    className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors duration-150 ${
                      checked
                        ? 'border-[#1F5C3F] bg-[#1F5C3F]/8'
                        : 'border-[#E6E1D6] bg-[#FAF8F4] hover:border-[#BEB6A6]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C3F]" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C8678]" aria-hidden="true" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1C211C]">
                          <span className="font-mono text-xs text-[#1F5C3F]">0{item.order}.</span> {item.layer}
                        </span>
                        <span className="text-[11px] font-medium text-[#5A6056]">{item.permanence}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#4A5148]">{item.practicalQuestion}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">
              Bioconstrucción Endógena (Capa 6)
            </h3>
            <p className="text-xs text-[#5A6056]">
              Compará técnicas constructivas según sismicidad, amplitud térmica y aleros recomendados para {bioregion.name}.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'quincha_liviana' as const, label: 'Quincha liviana' },
                { id: 'btc' as const, label: 'BTC (Bloque)' },
                { id: 'fardo_paja' as const, label: 'Fardo de paja' },
                { id: 'superadobe' as const, label: 'Superadobe' }
              ].map((tech) => {
                const active = bioTechnique === tech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setBioTechnique(tech.id)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#1F5C3F] bg-[#1F5C3F] text-[#F7F5F0]'
                        : 'border-[#D8D2C5] bg-[#FAF8F4] text-[#353B34] hover:border-[#1F5C3F]'
                    }`}
                  >
                    {tech.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-4 space-y-3 text-xs">
              <div>
                <p className="text-[11px] text-[#5A6056]">Sistema seleccionado</p>
                <p className="mt-0.5 text-sm font-semibold text-[#1C211C]">{bioSpec.label}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[#E2DDD2] pt-3">
                <div>
                  <p className="text-[11px] text-[#5A6056]">Desempeño sísmico</p>
                  <p className="mt-0.5 font-semibold text-[#1F5C3F]">{bioSpec.seismicRating}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#5A6056]">Alero mínimo sugerido</p>
                  <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#7A5230]">
                    {bioSpec.recommendedEaveDepthCm} cm
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E2DDD2] pt-3">
                <p className="font-semibold text-[#1C211C]">Comportamiento térmico</p>
                <p className="mt-0.5 leading-relaxed text-[#4A5148]">{bioSpec.thermalBehavior}</p>
              </div>

              <div className="border-t border-[#E2DDD2] pt-3">
                <p className="font-semibold text-[#1C211C]">Materiales locales</p>
                <p className="mt-0.5 leading-relaxed text-[#4A5148]">{bioSpec.localMaterialMix}</p>
              </div>
            </div>

            <div className="rounded-lg border border-[#E2D6B8] bg-[#FBF7EC] p-3.5 text-xs text-[#59441A]">
              <p className="font-semibold text-[#855A10]">Cuidado constructivo clave</p>
              <p className="mt-1 leading-relaxed">{bioSpec.caution}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
