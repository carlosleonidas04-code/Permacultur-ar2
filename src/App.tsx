import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navbar, type WorkbenchTab } from './components/Navbar';
import { DiagnosticWorkbench } from './components/DiagnosticWorkbench';
import { ExperimentationLab } from './components/ExperimentationLab';
import { LivingLibraryView } from './components/LivingLibraryView';
import { RoutesAndImpactView, type ImpactLogEntry } from './components/RoutesAndImpactView';
import { TerritorialNetworkView } from './components/TerritorialNetworkView';
import {
  BIOREGIONS,
  INITIAL_SEED_LOTS,
  INITIAL_TERRITORIAL_NODES,
  USER_PROFILES,
  type BioregionProfile,
  type SeedLot,
  type TerritorialNode,
  type UserProfileSpec
} from './data/permacultureCatalog';
import { INITIAL_COMMUNITY_EVENTS, type CommunityEvent } from './data/libraryExtensions';
import { calculateDiagnosticResult, type DiagnosticAnswers } from './engine/diagnosticEngine';

const STORAGE_KEY = 'permacultur-ar-workbench-v1';

interface PersistedState {
  spaceName: string;
  bioregionId: string;
  userProfileId: string;
  answers: DiagnosticAnswers;
  selectedPathSlug: string;
  impactLogs: ImpactLogEntry[];
  nodes: TerritorialNode[];
  seedLots: SeedLot[];
  events: CommunityEvent[];
}

function loadPersisted(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<PersistedState>) : {};
  } catch {
    return {};
  }
}

function NewSpaceModal({
  spaceName,
  userProfileId,
  bioregionId,
  onClose,
  onSave
}: {
  spaceName: string;
  userProfileId: string;
  bioregionId: string;
  onClose: () => void;
  onSave: (patch: { spaceName: string; userProfileId: string; bioregionId: string; resetAnswers: boolean }) => void;
}) {
  const [name, setName] = useState(spaceName);
  const [profileId, setProfileId] = useState(userProfileId);
  const [regionId, setRegionId] = useState(bioregionId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C211C]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nuevo espacio de trabajo"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#E2DDD2] bg-[#F7F5F0] p-6 shadow-xl">
        <h2 className="font-display text-xl font-semibold text-[#1C211C]">
          Nuevo espacio de trabajo
        </h2>
        <p className="mt-1 text-sm text-[#52584F]">
          Elegí el nombre, la escala de quien disena y la bioregion endogena.
        </p>

        <div className="mt-5 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#1C211C]">
            Nombre del espacio
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-[#D8D2C5] bg-white px-3 py-2 text-sm text-[#1C211C] focus:border-[#1F5C3F] focus:outline-none"
              placeholder="Ej: Casa del barrio Rawson"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#1C211C]">
            Perfil de usuario
            <select
              value={profileId}
              onChange={(e) => setProfileId(e.target.value)}
              className="rounded-lg border border-[#D8D2C5] bg-white px-3 py-2 text-sm text-[#1C211C] focus:border-[#1F5C3F] focus:outline-none"
            >
              {USER_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} — {p.typicalScale}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#1C211C]">
            Bioregion
            <select
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
              className="rounded-lg border border-[#D8D2C5] bg-white px-3 py-2 text-sm text-[#1C211C] focus:border-[#1F5C3F] focus:outline-none"
            >
              {BIOREGIONS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} — {b.provinceOrRegion}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#D8D2C5] px-4 py-2 text-sm font-medium text-[#353B34] hover:bg-[#F2EFE8]"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() =>
              onSave({
                spaceName: name.trim() || spaceName,
                userProfileId: profileId,
                bioregionId: regionId,
                resetAnswers: profileId !== userProfileId || regionId !== bioregionId
              })
            }
            className="rounded-lg bg-[#1F5C3F] px-4 py-2 text-sm font-medium text-[#F7F5F0] hover:bg-[#174630]"
          >
            Crear espacio
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const persisted = useMemo(loadPersisted, []);

  const [activeTab, setActiveTab] = useState<WorkbenchTab>('laboratorio');
  const [modalOpen, setModalOpen] = useState(false);
  const [spaceName, setSpaceName] = useState(persisted.spaceName ?? 'Mi espacio San Juan');
  const [bioregion, setBioregion] = useState<BioregionProfile>(
    BIOREGIONS.find((b) => b.id === persisted.bioregionId) ?? BIOREGIONS[0]
  );
  const [userProfile, setUserProfile] = useState<UserProfileSpec>(
    USER_PROFILES.find((p) => p.id === persisted.userProfileId) ?? USER_PROFILES[0]
  );
  const [answers, setAnswers] = useState<DiagnosticAnswers>(persisted.answers ?? {});
  const [selectedPathSlug, setSelectedPathSlug] = useState(
    persisted.selectedPathSlug ?? ''
  );
  const [defaultActionId, setDefaultActionId] = useState<string | undefined>(undefined);
  const [impactLogs, setImpactLogs] = useState<ImpactLogEntry[]>(persisted.impactLogs ?? []);
  const [nodes, setNodes] = useState<TerritorialNode[]>(persisted.nodes ?? INITIAL_TERRITORIAL_NODES);
  const [seedLots, setSeedLots] = useState<SeedLot[]>(persisted.seedLots ?? INITIAL_SEED_LOTS);
  const [events, setEvents] = useState<CommunityEvent[]>(
    persisted.events ?? INITIAL_COMMUNITY_EVENTS
  );

  const diagnosticResult = useMemo(
    () => calculateDiagnosticResult(answers, bioregion.tags, userProfile.id),
    [answers, bioregion.tags, userProfile.id]
  );

  useEffect(() => {
    const state: PersistedState = {
      spaceName,
      bioregionId: bioregion.id,
      userProfileId: userProfile.id,
      answers,
      selectedPathSlug,
      impactLogs,
      nodes,
      seedLots,
      events
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // almacenamiento lleno o restringido: seguimos en memoria
    }
  }, [spaceName, bioregion, userProfile, answers, selectedPathSlug, impactLogs, nodes, seedLots, events]);

  const handleSelectPath = useCallback((slug: string) => {
    setSelectedPathSlug(slug);
    setDefaultActionId(undefined);
    setActiveTab('rutas');
  }, []);

  if (!bioregion || !userProfile) return null;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1C211C]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenNewSpace={() => setModalOpen(true)}
      />

      <main id="top" className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 md:py-8">
        {activeTab === 'laboratorio' && (
          <ExperimentationLab bioregion={bioregion} userProfile={userProfile} />
        )}

        {activeTab === 'diagnostico' && (
          <DiagnosticWorkbench
            spaceName={spaceName}
            userProfile={userProfile}
            bioregion={bioregion}
            answers={answers}
            result={diagnosticResult}
            impactLogs={impactLogs}
            onUpdateAnswer={(key, value) =>
              setAnswers((prev) => ({ ...prev, [key]: value }))
            }
            onResetAnswers={() => setAnswers({})}
            onSelectPath={handleSelectPath}
          />
        )}

        {activeTab === 'rutas' && (
          <RoutesAndImpactView
            spaceName={spaceName}
            selectedPathSlug={selectedPathSlug}
            defaultActionId={defaultActionId}
            diagnosticResult={diagnosticResult}
            impactLogs={impactLogs}
            onSelectPathSlug={(slug) => {
              setSelectedPathSlug(slug);
              setDefaultActionId(undefined);
            }}
            onLogImpact={(entry) =>
              setImpactLogs((prev) => [
                { ...entry, id: `impact_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, recordedAt: new Date().toISOString() },
                ...prev
              ])
            }
            onDeleteImpact={(id) =>
              setImpactLogs((prev) => prev.filter((e) => e.id !== id))
            }
          />
        )}

        {activeTab === 'biblioteca' && <LivingLibraryView bioregion={bioregion} />}

        {activeTab === 'red' && (
          <TerritorialNetworkView
            bioregion={bioregion}
            nodes={nodes}
            seedLots={seedLots}
            events={events}
            onAddNode={(node) =>
              setNodes((prev) => [
                { ...node, id: `node_${Date.now()}_${Math.random().toString(36).slice(2, 8)}` },
                ...prev
              ])
            }
            onRequestSeedPacket={(seedId) =>
              setSeedLots((prev) =>
                prev.map((lot) =>
                  lot.id === seedId
                    ? { ...lot, availablePackets: Math.max(0, lot.availablePackets - 1) }
                    : lot
                )
              )
            }
            onAddSeedLot={(lot) =>
              setSeedLots((prev) => [
                { ...lot, id: `seed_${Date.now()}_${Math.random().toString(36).slice(2, 8)}` },
                ...prev
              ])
            }
            onToggleEventRsvp={(eventId) =>
              setEvents((prev) =>
                prev.map((ev) => (ev.id === eventId ? { ...ev, rsvped: !ev.rsvped } : ev))
              )
            }
            onAddEvent={(event) =>
              setEvents((prev) => [
                { ...event, id: `event_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, rsvped: false },
                ...prev
              ])
            }
          />
        )}
      </main>

      {modalOpen && (
        <NewSpaceModal
          spaceName={spaceName}
          userProfileId={userProfile.id}
          bioregionId={bioregion.id}
          onClose={() => setModalOpen(false)}
          onSave={(patch) => {
            setSpaceName(patch.spaceName);
            const profile =
              USER_PROFILES.find((p) => p.id === patch.userProfileId) ?? USER_PROFILES[0];
            const region =
              BIOREGIONS.find((b) => b.id === patch.bioregionId) ?? BIOREGIONS[0];
            setUserProfile(profile);
            setBioregion(region);
            if (patch.resetAnswers) setAnswers({});
            setModalOpen(false);
            setActiveTab('diagnostico');
          }}
        />
      )}
    </div>
  );
}