import {
  BookOpen,
  Calendar,
  Compass,
  FlaskConical,
  Leaf,
  Search,
  Sprout,
  AlertTriangle
} from 'lucide-react';
import { useState } from 'react';
import {
  BIOINPUT_RECIPES,
  HOLMGREN_PRINCIPLES,
  PLANT_ASSOCIATIONS,
  PROHUERTA_CALENDAR
} from '../data/libraryExtensions';
import {
  BIOREGIONS,
  DESIGN_METHODS,
  DIMENSIONS,
  SEASONAL_CALENDAR,
  SPECIES_CATALOG,
  type BioregionProfile,
  type ValidationLevel
} from '../data/permacultureCatalog';

interface LivingLibraryViewProps {
  bioregion: BioregionProfile;
}

type LibraryTab =
  | 'metodos'
  | 'principios'
  | 'huerta'
  | 'bioinsumos'
  | 'especies'
  | 'calendario';

const VALIDATION_LABEL: Record<ValidationLevel, string> = {
  community: 'Validación comunitaria',
  practitioner: 'Validación de facilitador',
  technical: 'Validación técnica',
  official: 'Respaldo institucional'
};

export function LivingLibraryView({ bioregion }: LivingLibraryViewProps) {
  const [libTab, setLibTab] = useState<LibraryTab>('metodos');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyBioregion, setOnlyBioregion] = useState<boolean>(true);
  const [stratumFilter, setStratumFilter] = useState<string>('all');
  const [bioPurposeFilter, setBioPurposeFilter] = useState<string>('all');

  const q = searchTerm.trim().toLowerCase();

  const filteredMethods = DESIGN_METHODS.filter(
    (m) =>
      q === '' ||
      m.name.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q) ||
      m.origin.toLowerCase().includes(q)
  );

  const filteredPrinciples = HOLMGREN_PRINCIPLES.filter(
    (p) =>
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.proverb.toLowerCase().includes(q) ||
      p.endogenousExample.toLowerCase().includes(q)
  );

  const filteredAssociations = PLANT_ASSOCIATIONS.filter(
    (a) =>
      q === '' ||
      a.pairName.toLowerCase().includes(q) ||
      a.mechanism.toLowerCase().includes(q) ||
      a.season.toLowerCase().includes(q)
  );

  const filteredBioinputs = BIOINPUT_RECIPES.filter((b) => {
    const matchesPurpose = bioPurposeFilter === 'all' ? true : b.purpose === bioPurposeFilter;
    const matchesQuery =
      q === '' ||
      b.name.toLowerCase().includes(q) ||
      b.preparation.toLowerCase().includes(q) ||
      b.ingredients.some((i) => i.toLowerCase().includes(q));
    return matchesPurpose && matchesQuery;
  });

  const filteredSpecies = SPECIES_CATALOG.filter((sp) => {
    const matchesBio = onlyBioregion ? sp.bioregions.includes(bioregion.id) : true;
    const matchesStratum = stratumFilter === 'all' ? true : sp.stratum === stratumFilter;
    const matchesQuery =
      q === '' ||
      sp.commonName.toLowerCase().includes(q) ||
      sp.scientificName.toLowerCase().includes(q) ||
      sp.functions.some((f) => f.toLowerCase().includes(q));
    return matchesBio && matchesStratum && matchesQuery;
  });

  const tabs: { id: LibraryTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'metodos', label: 'Metodologías', icon: BookOpen },
    { id: 'principios', label: '12 Principios', icon: Compass },
    { id: 'huerta', label: 'Huerta ProHuerta', icon: Sprout },
    { id: 'bioinsumos', label: 'Bioinsumos', icon: FlaskConical },
    { id: 'especies', label: 'Especies endógenas', icon: Leaf },
    { id: 'calendario', label: 'Calendario', icon: Calendar }
  ];

  return (
    <section aria-labelledby="lib-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5">
        <div>
          <p className="text-xs font-medium text-[#52584F]">
            Bagaje documental permacultural · Morrow, Holmgren, Yeomans, Mollison, INTA ProHuerta
          </p>
          <h2 id="lib-heading" className="mt-1 font-display text-3xl font-semibold text-[#1C211C]">
            Biblioteca Viva y Metodologías Endógenas
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-[#4A5148]">
            Marcos de diseño, los 12 principios de Holmgren, asociaciones y calendario ProHuerta para hemisferio sur, bioinsumos con resguardo sanitario y especies adaptadas por bioregión.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#ECE8DF] p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = libTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLibTab(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    active ? 'bg-[#FFFFFF] text-[#1F5C3F] shadow-xs' : 'text-[#52584F] hover:text-[#1C211C]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#61685E]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Buscar en la biblioteca permacultural"
              placeholder="Buscar principio, cultivo, biopreparado..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-[#D8D2C5] bg-[#FFFFFF] py-2 pl-9 pr-3 text-xs focus:border-[#1F5C3F] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* TAB 1: DESIGN METHODS */}
      {libTab === 'metodos' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredMethods.map((method) => (
            <article
              key={method.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#5A6056]">
                  Fase: {method.phase} · {method.origin}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#1C211C]">
                  {method.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5148]">{method.summary}</p>
                <p className="mt-3 text-xs font-medium text-[#1F5C3F]">
                  Cuándo aplicarlo: {method.whenToUse}
                </p>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-[#ECE8DF] pt-4 text-xs text-[#353B34]">
                {method.keySteps.map((step, i) => (
                  <li key={i}>• {step}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: HOLMGREN'S 12 PRINCIPLES */}
      {libTab === 'principios' && (
        <div className="space-y-4">
          <p className="text-xs text-[#5A6056]">
            Los 12 principios de diseño de David Holmgren traducidos a decisiones concretas para {bioregion.name}.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrinciples.map((pr) => {
              const dim = DIMENSIONS.find((d) => d.code === pr.linkedDimension);
              return (
                <article key={pr.number} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#5A6056]">
                    <span className="font-mono font-semibold text-[#1F5C3F]">
                      Principio {String(pr.number).padStart(2, '0')}
                    </span>
                    <span>{dim?.shortLabel ?? pr.linkedDimension}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#1C211C]">
                    {pr.title}
                  </h3>
                  <p className="mt-1 text-xs italic text-[#61685E]">«{pr.proverb}»</p>
                  <p className="mt-3 border-t border-[#ECE8DF] pt-3 text-xs leading-relaxed text-[#353B34]">
                    <span className="font-semibold text-[#1C211C]">En territorio:</span> {pr.endogenousExample}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: INTA PROHUERTA HUERTA */}
      {libTab === 'huerta' && (
        <div className="space-y-8">
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Asociaciones favorables de cultivos (ProHuerta)
              </h3>
              <p className="mt-1 text-xs text-[#5A6056]">
                Combinar hortalizas, aromáticas y flores reduce plagas sin insumos de síntesis y aprovecha mejor el agua y la sombra.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredAssociations.map((assoc) => (
                <article key={assoc.id} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#5A6056]">
                    <span>{assoc.season}</span>
                    <span>{assoc.source}</span>
                  </div>
                  <h4 className="mt-1 font-display text-lg font-semibold text-[#1F5C3F]">
                    {assoc.pairName}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#353B34]">{assoc.mechanism}</p>
                  <p className="mt-2.5 border-t border-[#ECE8DF] pt-2.5 text-xs text-[#5A6056]">
                    <span className="font-semibold text-[#1C211C]">Disposición:</span> {assoc.spacingNote}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-[#E2DDD2] pt-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Calendario de siembra — Hemisferio Sur (INTA ProHuerta)
              </h3>
              <p className="mt-1 text-xs text-[#5A6056]">
                Ventanas orientativas para Argentina; ajustá 15 días según heladas tardías de {bioregion.provinceOrRegion}.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PROHUERTA_CALENDAR.map((group) => (
                <article key={group.cycle} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
                  <h4 className="font-display text-lg font-semibold text-[#1C211C]">{group.cycle}</h4>
                  <p className="mt-0.5 text-xs font-medium text-[#1F5C3F]">{group.sowingWindow}</p>

                  <div className="mt-4 divide-y divide-[#ECE8DF] text-xs">
                    {group.crops.map((crop) => (
                      <div key={crop.name} className="py-2 first:pt-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-[#1C211C]">{crop.name}</span>
                          <span className="font-mono text-[11px] tabular-nums text-[#5A6056]">
                            {crop.daysToHarvest}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5A6056]">{crop.method}</p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 rounded-lg bg-[#FAF8F4] p-3 text-[11px] leading-relaxed text-[#4A5148]">
                    {group.regionalNote}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: BIOINPUTS */}
      {libTab === 'bioinsumos' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#5A6056]">
              Biopreparados caseros con diluciones exactas y advertencias sanitarias explícitas.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['all', 'Fertilizante foliar / suelo', 'Preventivo hongos', 'Repelente insectos'].map((purp) => (
                <button
                  key={purp}
                  type="button"
                  onClick={() => setBioPurposeFilter(purp)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    bioPurposeFilter === purp
                      ? 'bg-[#1F5C3F] text-[#F7F5F0]'
                      : 'bg-[#ECE8DF] text-[#4A5148] hover:text-[#1C211C]'
                  }`}
                >
                  {purp === 'all' ? 'Todos' : purp}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredBioinputs.map((bio) => (
              <article key={bio.id} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5A6056]">
                  <span>{bio.purpose}</span>
                  <span className="font-medium text-[#1F5C3F]">{VALIDATION_LABEL[bio.validationLevel]}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1C211C]">{bio.name}</h3>

                <div>
                  <h4 className="text-xs font-semibold text-[#1C211C]">Ingredientes</h4>
                  <ul className="mt-1 space-y-1 text-xs text-[#4A5148]">
                    {bio.ingredients.map((ing, i) => (
                      <li key={i}>• {ing}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#1C211C]">Preparación</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5148]">{bio.preparation}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#1C211C]">Dilución y aplicación</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#353B34]">{bio.dilution}</p>
                </div>

                <div className="rounded-lg border border-[#E5C9C4] bg-[#FDF6F5] p-3 text-xs text-[#6B2B24]">
                  <div className="flex items-center gap-1.5 font-semibold text-[#9C3B31]">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    Resguardo sanitario
                  </div>
                  <p className="mt-1">{bio.safetyWarning}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ENDOGENOUS SPECIES */}
      {libTab === 'especies' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4">
            <p className="text-xs font-medium text-[#52584F]">
              Mostrando <span className="font-mono tabular-nums">{filteredSpecies.length}</span> especies
              {onlyBioregion ? ` adaptadas a ${bioregion.provinceOrRegion}` : ' de todo el catálogo'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filtrar por estrato"
                value={stratumFilter}
                onChange={(e) => setStratumFilter(e.target.value)}
                className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-medium"
              >
                <option value="all">Todos los estratos</option>
                <option value="Dosel">Dosel</option>
                <option value="Subdosel">Subdosel</option>
                <option value="Arbustivo">Arbustivo</option>
                <option value="Herbáceo">Herbáceo</option>
                <option value="Rastrero">Rastrero</option>
              </select>

              <button
                type="button"
                onClick={() => setOnlyBioregion((v) => !v)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap ${
                  onlyBioregion
                    ? 'border-[#1F5C3F] bg-[#1F5C3F]/10 text-[#1F5C3F]'
                    : 'border-[#D8D2C5] bg-[#FAF8F4] text-[#4A5148]'
                }`}
              >
                {onlyBioregion ? `Solo ${bioregion.provinceOrRegion}` : 'Todas las bioregiones'}
              </button>
            </div>
          </div>

          {filteredSpecies.length === 0 ? (
            <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-8 text-center">
              <p className="text-sm text-[#4A5148]">
                No se encontraron especies con ese filtro. Probá ampliando a todas las bioregiones.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyBioregion(false);
                  setSearchTerm('');
                  setStratumFilter('all');
                }}
                className="mt-3 rounded-lg bg-[#1F5C3F] px-4 py-2 text-xs font-medium text-[#F7F5F0]"
              >
                Ver catálogo completo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredSpecies.map((sp) => (
                <article key={sp.id} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#1C211C]">
                      {sp.commonName}
                    </h3>
                    <span className="text-xs font-medium text-[#5A6056]">
                      {sp.origin} · {sp.stratum} · Agua {sp.waterNeed.toLowerCase()}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-[#61685E]">{sp.scientificName}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#353B34]">{sp.notes}</p>
                  <p className="mt-3 text-xs font-medium text-[#1F5C3F]">
                    Funciones: {sp.functions.join(' · ')}
                  </p>
                  <p className="mt-1 text-[11px] text-[#61685E]">
                    Bioregiones:{' '}
                    {sp.bioregions
                      .map((id) => BIOREGIONS.find((b) => b.id === id)?.provinceOrRegion ?? id)
                      .join(' / ')}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: SEASONAL DESIGN CALENDAR */}
      {libTab === 'calendario' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SEASONAL_CALENDAR.map((block) => (
            <article key={block.season} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#1C211C]">{block.season}</h3>
                <span className="font-mono text-xs text-[#5A6056]">{block.months}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#1F5C3F]">{block.focus}</p>
              <ul className="mt-3 space-y-2 text-sm text-[#4A5148]">
                {block.tasks.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

