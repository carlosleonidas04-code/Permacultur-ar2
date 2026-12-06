import { ArrowRight, Clock, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DiagnosticWorkbench } from './components/DiagnosticWorkbench';
import { ExperimentationLab } from './components/ExperimentationLab';
import { LivingLibraryView } from './components/LivingLibraryView';
import { Navbar, type WorkbenchTab } from './components/Navbar';
import { RoutesAndImpactView, type ImpactLogEntry } from './components/RoutesAndImpactView';
import { TerritorialNetworkView } from './components/TerritorialNetworkView';
import { INITIAL_COMMUNITY_EVENTS, type CommunityEvent } from './data/libraryExtensions';
import {
  ACTIONS_CATALOG,
  BIOREGIONS,
  INITIAL_SEED_LOTS,
  INITIAL_TERRITORIAL_NODES,
  USER_PROFILES,
  type SeedLot,
  type TerritorialNode,
  type UserScaleId
} from './data/permacultureCatalog';
import { calculateDiagnosticResult, type DiagnosticAnswers } from './engine/diagnosticEngine';

interface SpaceProject {
  id: string;
  name: string;
  profileId: UserScaleId;
  bioregionId: string;
  answers: DiagnosticAnswers;
}

const DEFAULT_SPACES: SpaceProject[] = [
  {
    id: 'space_patio_sj',
    name: 'Patio Rivadavia (San Juan)',
    profileId: 'hogar',
    bioregionId: 'san_juan_oasis',
    answers: {
      space_type: 'patio_urbano',
      area_band: '20_a_150',
      water_source: 'red_municipal',
      irrigation_method: 'manguera_manual',
      sun_hours: 'mas_6',
      soil_state: 'degradado',
      organic_separation: 'no',
      compost: 'no',
      garden: 'ornamentales',
      heating_cooling: 'acondicionado',
      community_participation: 'a_veces',
      primary_interest: 'agua'
    }
  },
  {
    id: 'space_escuela_sj',
    name: 'Escuela Aula Viva (Santa Lucía)',
    profileId: 'escuela',
    bioregionId: 'san_juan_oasis',
    answers: {
      space_type: 'espacio_comunitario',
      area_band: '150_a_1000',
      water_source: 'red_municipal',
      irrigation_method: 'goteo',
      sun_hours: 'mas_6',
      soil_state: 'intermedio',
      organic_separation: 'si',
      compost: 'si',
      garden: 'huerta',
      heating_cooling: 'mixto',
      community_participation: 'frecuente',
      primary_interest: 'suelo'
    }
  },
  {
    id: 'space_finca_zonda',
    name: 'Finca Piedemonte (Zonda)',
    profileId: 'finca',
    bioregionId: 'cuyo_piedemonte',
    answers: {
      space_type: 'chacra_finca',
      area_band: 'mas_1000',
      water_source: 'acequia_riego',
      irrigation_method: 'aspersion',
      sun_hours: 'mas_6',
      soil_state: 'degradado',
      organic_separation: 'si',
      compost: 'no',
      garden: 'huerta',
      heating_cooling: 'pasivo',
      community_participation: 'frecuente',
      primary_interest: 'diseno'
    }
  }
];

const INITIAL_LOGS: ImpactLogEntry[] = [
  {
    id: 'log_seed_1',
    actionId: 'act_mulching_huerta',
    actionTitle: 'Aplicá mulching protector sobre canteros o árboles',
    spaceName: 'Patio Rivadavia (San Juan)',
    metricCode: 'soil_improved_area',
    metricLabel: 'Suelo cubierto',
    metricUnit: 'm²',
    amount: 8,
    confidence: 'estimated',
    method: 'Superficie cubierta con 6 cm de chip de poda',
    note: 'Cantero norte protegido antes de ola de calor',
    recordedAt: '2026-12-01'
  },
  {
    id: 'log_seed_2',
    actionId: 'act_medir_consumo',
    actionTitle: 'Medí consumo y detectá fugas en 20 minutos',
    spaceName: 'Patio Rivadavia (San Juan)',
    metricCode: 'water_saved',
    metricLabel: 'Agua ahorrada',
    metricUnit: 'litros',
    amount: 120,
    confidence: 'self_reported',
    method: 'Lectura nocturna de medidor y cambio de cuerito en canilla de patio',
    note: 'Fuga mínima reparada en canilla exterior',
    recordedAt: '2026-12-03'
  }
];

const STORAGE_KEY = 'permaculturar_workbench_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('laboratorio');
  const [spaces, setSpaces] = useState<SpaceProject[]>(DEFAULT_SPACES);
  const [activeSpaceId, setActiveSpaceId] = useState<string>(DEFAULT_SPACES[0].id);
  const [selectedPathSlug, setSelectedPathSlug] = useState<string>('agua-que-vuelve');
  const [preferredActionId, setPreferredActionId] = useState<string | undefined>(undefined);
  const [impactLogs, setImpactLogs] = useState<ImpactLogEntry[]>(INITIAL_LOGS);
  const [nodes, setNodes] = useState<TerritorialNode[]>(INITIAL_TERRITORIAL_NODES);
  const [seedLots, setSeedLots] = useState<SeedLot[]>(INITIAL_SEED_LOTS);
  const [events, setEvents] = useState<CommunityEvent[]>(INITIAL_COMMUNITY_EVENTS);
  const [hydrated, setHydrated] = useState(false);

  // Modal state for "Nuevo espacio"
  const [modalOpen, setModalOpen] = useState(false);
  const [newSpaceName, setNewSpaceName] = useState('');
  const [newSpaceProfile, setNewSpaceProfile] = useState<UserScaleId>('hogar');
  const [newSpaceBioregion, setNewSpaceBioregion] = useState<string>('san_juan_oasis');
  const [newSpaceError, setNewSpaceError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.spaces) && parsed.spaces.length > 0) {
          setSpaces(parsed.spaces);
          setActiveSpaceId(parsed.activeSpaceId || parsed.spaces[0].id);
        }
        if (Array.isArray(parsed.impactLogs)) setImpactLogs(parsed.impactLogs);
        if (Array.isArray(parsed.nodes)) setNodes(parsed.nodes);
        if (Array.isArray(parsed.seedLots)) setSeedLots(parsed.seedLots);
        if (Array.isArray(parsed.events) && parsed.events.length > 0) setEvents(parsed.events);
      }
    } catch {
      // Ignore corrupt localStorage and continue with deterministic seeds
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ spaces, activeSpaceId, impactLogs, nodes, seedLots, events })
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, spaces, activeSpaceId, impactLogs, nodes, seedLots, events]);

  const activeSpace = spaces.find((s) => s.id === activeSpaceId) ?? spaces[0];
  const activeProfile =
    USER_PROFILES.find((p) => p.id === activeSpace.profileId) ?? USER_PROFILES[0];
  const activeBioregion =
    BIOREGIONS.find((b) => b.id === activeSpace.bioregionId) ?? BIOREGIONS[0];

  const diagnosticResult = useMemo(
    () =>
      calculateDiagnosticResult(
        activeSpace.answers,
        activeBioregion.tags,
        activeSpace.profileId
      ),
    [activeSpace.answers, activeBioregion.tags, activeSpace.profileId]
  );

  const updateActiveSpace = (updater: (space: SpaceProject) => SpaceProject) => {
    setSpaces((prev) =>
      prev.map((sp) => (sp.id === activeSpace.id ? updater(sp) : sp))
    );
  };

  const handleCreateSpace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpaceName.trim()) {
      setNewSpaceError('Escribí un nombre para identificar tu espacio o territorio.');
      return;
    }
    const created: SpaceProject = {
      id: `space_${Date.now()}`,
      name: newSpaceName.trim(),
      profileId: newSpaceProfile,
      bioregionId: newSpaceBioregion,
      answers: {
        space_type: newSpaceProfile === 'finca' ? 'chacra_finca' : newSpaceProfile === 'barrio' || newSpaceProfile === 'escuela' ? 'espacio_comunitario' : 'patio_urbano',
        area_band: newSpaceProfile === 'finca' ? 'mas_1000' : '20_a_150',
        water_source: 'red_municipal',
        irrigation_method: 'manguera_manual',
        sun_hours: 'mas_6',
        soil_state: 'intermedio',
        organic_separation: 'no',
        compost: 'no',
        garden: 'ninguna',
        heating_cooling: 'mixto',
        community_participation: newSpaceProfile === 'barrio' ? 'frecuente' : 'a_veces',
        primary_interest: 'diseno'
      }
    };
    setSpaces((prev) => [created, ...prev]);
    setActiveSpaceId(created.id);
    setNewSpaceName('');
    setNewSpaceError(null);
    setModalOpen(false);
    setActiveTab('diagnostico');
  };

  const handleOpenPathFromDiagnostic = (slug: string) => {
    setPreferredActionId(undefined);
    setSelectedPathSlug(slug);
    setActiveTab('rutas');
  };

  const handleToggleEventRsvp = (eventId: string) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== eventId) return ev;
        if (ev.rsvped) {
          return { ...ev, rsvped: false, seatsRemaining: ev.seatsRemaining + 1 };
        }
        if (ev.seatsRemaining <= 0) return ev;
        return { ...ev, rsvped: true, seatsRemaining: ev.seatsRemaining - 1 };
      })
    );
  };

  const handleAddEvent = (newEvt: Omit<CommunityEvent, 'id' | 'rsvped'>) => {
    setEvents((prev) => [
      { ...newEvt, id: `evt_${Date.now()}`, rsvped: false },
      ...prev
    ]);
  };

  const topRoute = diagnosticResult.recommendedRoutes[0];
  const quickStartAction = useMemo(() => {
    const routeActions = ACTIONS_CATALOG.filter((a) => a.pathSlug === topRoute?.path.slug);
    const pool = routeActions.length > 0 ? routeActions : ACTIONS_CATALOG;
    return [...pool].sort((a, b) => a.estimatedMinutes - b.estimatedMinutes)[0];
  }, [topRoute]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1C211C]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenNewSpace={() => setModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 py-8 space-y-10">
        {/* Hero Split on Laboratorio, Compact Context Bar on other tabs */}
        {activeTab === 'laboratorio' ? (
          <section aria-label="Contexto del espacio y adaptación territorial" className="space-y-5">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between rounded-2xl border border-[#E2DDD2] bg-[#FFFFFF] p-7 lg:col-span-7">
                <div>
                  <p className="text-xs font-medium text-[#52584F]">
                    Plataforma integral de diseño permacultural · Enfoque endógeno
                  </p>
                  <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#1C211C] sm:text-4xl text-balance">
                    Diseñá regeneración desde tu hogar hasta tu territorio
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4A5148]">
                    Laboratorio de experimentación, diagnóstico contextual en 9 dimensiones, rutas prácticas menores a 30 minutos y red comunitaria adaptada a las particularidades climáticas y culturales de cada bioregión.
                  </p>
                </div>

                {/* Adaptive Space + Profile + Bioregion Controls */}
                <div className="mt-6 space-y-4 border-t border-[#ECE8DF] pt-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label htmlFor="active-space-select" className="block text-[11px] font-semibold text-[#52584F]">
                        Espacio de trabajo activo
                      </label>
                      <select
                        id="active-space-select"
                        value={activeSpace.id}
                        onChange={(e) => setActiveSpaceId(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
                      >
                        {spaces.map((sp) => (
                          <option key={sp.id} value={sp.id}>
                            {sp.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-3">
                      <label htmlFor="active-profile-select" className="block text-[11px] font-semibold text-[#52584F]">
                        Perfil de usuario
                      </label>
                      <select
                        id="active-profile-select"
                        value={activeSpace.profileId}
                        onChange={(e) =>
                          updateActiveSpace((sp) => ({
                            ...sp,
                            profileId: e.target.value as UserScaleId
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
                      >
                        {USER_PROFILES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-5">
                      <label htmlFor="active-bioregion-select" className="block text-[11px] font-semibold text-[#52584F]">
                        Bioregión endógena
                      </label>
                      <select
                        id="active-bioregion-select"
                        value={activeSpace.bioregionId}
                        onChange={(e) =>
                          updateActiveSpace((sp) => ({
                            ...sp,
                            bioregionId: e.target.value
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
                      >
                        {BIOREGIONS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#4A5148]">{activeBioregion.endogenousSummary}</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('diagnostico')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F5C3F] whitespace-nowrap hover:underline"
                    >
                      Ir al diagnóstico del espacio
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#E2DDD2] bg-[#E5E0D5] min-h-[260px] lg:col-span-5">
                <img
                  src="/src/assets/images/hero_permaculture_san_juan_1796510695699.jpg"
                  alt="Predio permacultural en oasis árido de San Juan con mulching, pérgola de sombra y cortavientos nativo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 text-[#F7F5F0]">
                  <p className="text-[11px] font-medium text-[#E2DDD2]">
                    {activeBioregion.provinceOrRegion} · {activeProfile.typicalScale}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">
                    Prioridades locales: {activeBioregion.priorityRisks.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* 4-column Endogenous Context Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#5A6056]">Lluvia anual de diseño</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#2A6F97]">
                  {activeBioregion.rainfallMmPerYear} mm/año
                </p>
                <p className="mt-0.5 text-[11px] text-[#61685E]">{activeBioregion.climate}</p>
              </div>
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#5A6056]">Foco del perfil activo</p>
                <p className="mt-1 text-sm font-semibold text-[#1C211C]">{activeProfile.label}</p>
                <p className="mt-0.5 text-[11px] text-[#61685E] line-clamp-2">
                  {activeProfile.priorityFocus}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#5A6056]">Ruta prioritaria sugerida</p>
                <p className="mt-1 text-sm font-semibold text-[#1F5C3F]">
                  {topRoute?.path.title ?? 'Agua que vuelve'}
                </p>
                <p className="mt-0.5 text-[11px] text-[#61685E]">
                  Prioridad {topRoute?.priority ?? 'alta'} · Reglas territoriales activas
                </p>
              </div>
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#5A6056]">Impacto registrado en red</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#1C211C]">
                  {impactLogs.length} acciones
                </p>
                <p className="mt-0.5 text-[11px] text-[#61685E]">
                  {nodes.length} nodos · {seedLots.length} lotes · {events.length} encuentros
                </p>
              </div>
            </div>

            {/* Accessible Quick-Start Strip (< 20 min) */}
            {quickStartAction && (
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#1F5C3F]/30 bg-[#FFFFFF] px-5 py-4 sm:flex-row sm:items-center">
                <div className="space-y-0.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F5C3F]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Tu próximo paso accesible · {quickStartAction.estimatedMinutes} min · Costo {quickStartAction.costLevel.toLowerCase()}
                  </p>
                  <p className="text-sm font-semibold text-[#1C211C]">{quickStartAction.title}</p>
                  <p className="text-xs text-[#5A6056]">{quickStartAction.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPathSlug(quickStartAction.pathSlug);
                    setPreferredActionId(quickStartAction.id);
                    setActiveTab('rutas');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F5C3F] px-4 py-2 text-xs font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 hover:bg-[#174630]"
                >
                  Empezar ahora
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        ) : (
          <section
            aria-label="Selector rápido de espacio y bioregión"
            className="grid grid-cols-1 gap-3 rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-4 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-4">
              <label htmlFor="compact-space-select" className="block text-[11px] font-semibold text-[#52584F]">
                Espacio activo
              </label>
              <select
                id="compact-space-select"
                value={activeSpace.id}
                onChange={(e) => setActiveSpaceId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
              >
                {spaces.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="compact-profile-select" className="block text-[11px] font-semibold text-[#52584F]">
                Perfil
              </label>
              <select
                id="compact-profile-select"
                value={activeSpace.profileId}
                onChange={(e) =>
                  updateActiveSpace((sp) => ({
                    ...sp,
                    profileId: e.target.value as UserScaleId
                  }))
                }
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
              >
                {USER_PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="compact-bioregion-select" className="block text-[11px] font-semibold text-[#52584F]">
                Bioregión endógena
              </label>
              <select
                id="compact-bioregion-select"
                value={activeSpace.bioregionId}
                onChange={(e) =>
                  updateActiveSpace((sp) => ({
                    ...sp,
                    bioregionId: e.target.value
                  }))
                }
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1C211C]"
              >
                {BIOREGIONS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#FAF8F4] px-3 py-2 sm:col-span-2">
              <span className="text-[11px] text-[#5A6056]">Lluvia anual</span>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#2A6F97]">
                {activeBioregion.rainfallMmPerYear} mm
              </span>
            </div>
          </section>
        )}

        {/* Active Workbench View */}
        {activeTab === 'laboratorio' && (
          <ExperimentationLab bioregion={activeBioregion} userProfile={activeProfile} />
        )}

        {activeTab === 'diagnostico' && (
          <DiagnosticWorkbench
            spaceName={activeSpace.name}
            userProfile={activeProfile}
            bioregion={activeBioregion}
            answers={activeSpace.answers}
            result={diagnosticResult}
            impactLogs={impactLogs}
            onUpdateAnswer={(key, value) =>
              updateActiveSpace((sp) => ({
                ...sp,
                answers: { ...sp.answers, [key]: value }
              }))
            }
            onResetAnswers={() =>
              updateActiveSpace((sp) => ({
                ...sp,
                answers: {}
              }))
            }
            onSelectPath={handleOpenPathFromDiagnostic}
          />
        )}

        {activeTab === 'rutas' && (
          <RoutesAndImpactView
            spaceName={activeSpace.name}
            selectedPathSlug={selectedPathSlug}
            defaultActionId={preferredActionId}
            diagnosticResult={diagnosticResult}
            impactLogs={impactLogs}
            onSelectPathSlug={(slug) => {
              setPreferredActionId(undefined);
              setSelectedPathSlug(slug);
            }}
            onLogImpact={(entry) =>
              setImpactLogs((prev) => [
                {
                  ...entry,
                  id: `log_${Date.now()}`,
                  recordedAt: new Date().toISOString().slice(0, 10)
                },
                ...prev
              ])
            }
            onDeleteImpact={(id) =>
              setImpactLogs((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}

        {activeTab === 'biblioteca' && <LivingLibraryView bioregion={activeBioregion} />}

        {activeTab === 'red' && (
          <TerritorialNetworkView
            bioregion={activeBioregion}
            nodes={nodes}
            seedLots={seedLots}
            events={events}
            onAddNode={(node) =>
              setNodes((prev) => [{ ...node, id: `node_${Date.now()}` }, ...prev])
            }
            onRequestSeedPacket={(seedId) =>
              setSeedLots((prev) =>
                prev.map((lot) =>
                  lot.id === seedId && lot.availablePackets > 0
                    ? { ...lot, availablePackets: lot.availablePackets - 1 }
                    : lot
                )
              )
            }
            onAddSeedLot={(lot) =>
              setSeedLots((prev) => [{ ...lot, id: `seed_${Date.now()}` }, ...prev])
            }
            onToggleEventRsvp={handleToggleEventRsvp}
            onAddEvent={handleAddEvent}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-12 border-t border-[#E2DDD2] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 px-6 py-6 text-xs text-[#5A6056] sm:flex-row sm:items-center">
          <p>
            Permacultur-ar · Plataforma abierta de diseño regenerativo y articulación territorial.
          </p>
          <p>
            Cuidar la Tierra · Cuidar las Personas · Reparto Justo · Datos privados por defecto
          </p>
        </div>
      </footer>

      {/* Modal: Create New Space */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-new-space-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between">
              <h2 id="modal-new-space-title" className="font-display text-xl font-semibold text-[#1C211C]">
                Crear nuevo espacio de diseño
              </h2>
              <button
                type="button"
                aria-label="Cerrar diálogo"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#5A6056] hover:bg-[#F2EFE8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSpace} className="mt-4 space-y-4">
              <div>
                <label htmlFor="new-space-name" className="block text-xs font-medium text-[#353B34]">
                  Nombre del lugar o proyecto
                </label>
                <input
                  id="new-space-name"
                  type="text"
                  value={newSpaceName}
                  onChange={(e) => setNewSpaceName(e.target.value)}
                  placeholder="Ej. Huerta Barrio Universitario"
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="new-space-profile" className="block text-xs font-medium text-[#353B34]">
                  Perfil de usuario / escala
                </label>
                <select
                  id="new-space-profile"
                  value={newSpaceProfile}
                  onChange={(e) => setNewSpaceProfile(e.target.value as UserScaleId)}
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                >
                  {USER_PROFILES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="new-space-bio" className="block text-xs font-medium text-[#353B34]">
                  Bioregión territorial
                </label>
                <select
                  id="new-space-bio"
                  value={newSpaceBioregion}
                  onChange={(e) => setNewSpaceBioregion(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                >
                  {BIOREGIONS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {newSpaceError && (
                <p className="text-xs font-medium text-[#B6493E]" role="alert">
                  {newSpaceError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#D8D2C5] px-4 py-2 text-xs font-medium text-[#353B34]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1F5C3F] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#174630]"
                >
                  Crear y diagnosticar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
