import { AlertTriangle, CheckCircle2, Clock, ShieldCheck, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  ACTIONS_CATALOG,
  DIMENSIONS,
  LAUNCH_PATHS,
  type PermacultureAction,
  type ValidationLevel
} from '../data/permacultureCatalog';
import { type DiagnosticResult } from '../engine/diagnosticEngine';

export interface ImpactLogEntry {
  id: string;
  actionId: string;
  actionTitle: string;
  spaceName: string;
  metricCode: string;
  metricLabel: string;
  metricUnit: string;
  amount: number;
  confidence: 'self_reported' | 'estimated';
  method: string;
  note: string;
  recordedAt: string;
}

interface RoutesAndImpactViewProps {
  spaceName: string;
  selectedPathSlug: string;
  defaultActionId?: string;
  diagnosticResult: DiagnosticResult;
  impactLogs: ImpactLogEntry[];
  onSelectPathSlug: (slug: string) => void;
  onLogImpact: (entry: Omit<ImpactLogEntry, 'id' | 'recordedAt'>) => void;
  onDeleteImpact: (id: string) => void;
}

const VALIDATION_LABEL: Record<ValidationLevel, string> = {
  community: 'Validación comunitaria',
  practitioner: 'Validación de facilitador',
  technical: 'Validación técnica',
  official: 'Respaldo institucional'
};

export function RoutesAndImpactView({
  spaceName,
  selectedPathSlug,
  defaultActionId,
  diagnosticResult,
  impactLogs,
  onSelectPathSlug,
  onLogImpact,
  onDeleteImpact
}: RoutesAndImpactViewProps) {
  const activePath =
    LAUNCH_PATHS.find((p) => p.slug === selectedPathSlug) ?? LAUNCH_PATHS[0];
  const pathActions = ACTIONS_CATALOG.filter((a) => a.pathSlug === activePath.slug);
  const [selectedActionId, setSelectedActionId] = useState<string>(
    defaultActionId && pathActions.some((a) => a.id === defaultActionId)
      ? defaultActionId
      : pathActions[0]?.id ?? ACTIONS_CATALOG[0].id
  );

  const activeAction: PermacultureAction =
    ACTIONS_CATALOG.find((a) => a.id === selectedActionId && a.pathSlug === activePath.slug) ??
    pathActions[0] ??
    ACTIONS_CATALOG[0];

  const [amountInput, setAmountInput] = useState<string>(String(activeAction.defaultAmount));
  const [noteInput, setNoteInput] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [justLogged, setJustLogged] = useState<string | null>(null);

  const handleSelectPath = (slug: string) => {
    onSelectPathSlug(slug);
    const first = ACTIONS_CATALOG.find((a) => a.pathSlug === slug);
    if (first) {
      setSelectedActionId(first.id);
      setAmountInput(String(first.defaultAmount));
      setFormError(null);
    }
  };

  const handleSelectAction = (action: PermacultureAction) => {
    setSelectedActionId(action.id);
    setAmountInput(String(action.defaultAmount));
    setFormError(null);
    setJustLogged(null);
  };

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(amountInput);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setFormError('Ingresá un valor numérico mayor que cero.');
      return;
    }
    setFormError(null);
    onLogImpact({
      actionId: activeAction.id,
      actionTitle: activeAction.title,
      spaceName,
      metricCode: activeAction.metricCode,
      metricLabel: activeAction.metricLabel,
      metricUnit: activeAction.metricUnit,
      amount: parsed,
      confidence: activeAction.metricCode === 'energy_saved' || activeAction.metricCode === 'soil_improved_area'
        ? 'estimated'
        : 'self_reported',
      method: activeAction.calculationMethod,
      note: noteInput.trim() || 'Registro de práctica en campo'
    });
    setNoteInput('');
    setJustLogged(`Registrado: +${parsed} ${activeAction.metricUnit} en ${activeAction.metricLabel}`);
  };

  // Aggregate metrics
  const metricTotals = impactLogs.reduce<Record<string, { label: string; unit: string; total: number }>>(
    (acc, log) => {
      if (!acc[log.metricCode]) {
        acc[log.metricCode] = { label: log.metricLabel, unit: log.metricUnit, total: 0 };
      }
      acc[log.metricCode].total += log.amount;
      return acc;
    },
    {}
  );

  return (
    <section aria-labelledby="rutas-heading" className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#52584F]">
            6 rutas de lanzamiento · Fichas ricas con pasos, insumos y advertencias
          </p>
          <h2 id="rutas-heading" className="mt-1 font-display text-3xl font-semibold text-[#1C211C]">
            Rutas Prácticas y Registro de Impacto Honesto
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4A5148]">
            Ninguna acción supera los 30 minutos para empezar. Cada registro declara unidad, método de cálculo y nivel de confianza (auto-reportado o estimado) para evitar el greenwashing.
          </p>
        </div>
      </div>

      {/* Path Switcher */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LAUNCH_PATHS.map((path) => {
          const rec = diagnosticResult.recommendedRoutes.find((r) => r.path.slug === path.slug);
          const dim = DIMENSIONS.find((d) => d.code === path.dimensionCode);
          const isSelected = path.slug === activePath.slug;

          return (
            <button
              key={path.slug}
              type="button"
              onClick={() => handleSelectPath(path.slug)}
              aria-pressed={isSelected}
              className={`rounded-xl border p-4 text-left transition-colors duration-150 ${
                isSelected
                  ? 'border-[#1F5C3F] bg-[#FFFFFF] ring-1 ring-[#1F5C3F]'
                  : 'border-[#E2DDD2] bg-[#FFFFFF]/80 hover:border-[#BEB6A6]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#5A6056]">
                <span>{dim?.shortLabel ?? path.dimensionCode}</span>
                <span>Prioridad {rec?.priority ?? 'media'}</span>
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#1C211C]">
                {path.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5148]">{path.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Active Path Actions + Rich Action Sheet */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
            <p className="text-xs font-medium text-[#5A6056]">
              Etapas: {activePath.stages.join(' → ')}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1C211C]">
              Acciones operativas en «{activePath.title}»
            </h3>
            <p className="mt-1 text-xs text-[#4A5148]">{activePath.expectedOutcome}</p>

            <div className="mt-4 space-y-2.5">
              {pathActions.length === 0 ? (
                <p className="text-xs text-[#5A6056]">
                  Esta ruta integra acciones transversales en el catálogo.
                </p>
              ) : (
                pathActions.map((act) => {
                  const isActSelected = act.id === activeAction.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => handleSelectAction(act)}
                      className={`w-full rounded-lg border p-3.5 text-left transition-colors duration-150 ${
                        isActSelected
                          ? 'border-[#1F5C3F] bg-[#1F5C3F]/8'
                          : 'border-[#E6E1D6] bg-[#FAF8F4] hover:border-[#BEB6A6]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#5A6056]">
                        <span>{act.stageTitle}</span>
                        <span className="font-mono tabular-nums">
                          {act.estimatedMinutes} min · {act.costLevel}
                        </span>
                      </div>
                      <h4 className="mt-1 text-sm font-semibold text-[#1C211C]">{act.title}</h4>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Photo / Visual Anchor Card */}
          <div className="overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FFFFFF]">
            <div className="relative aspect-[4/3] w-full bg-[#E5E0D5]">
              <img
                src="/src/assets/images/lab_rainwater_courtyard_1796510696587.jpg"
                alt="Espiral de aromáticas y captación de agua de lluvia en patio árido"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-medium text-[#5A6056]">
                Diseño incremental · Microclimas locales
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#353B34]">
                Cada elemento cumple múltiples funciones: canaleta + cisterna + espiral de aromáticas próxima a Zona 0.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Rich Action Sheet + Impact Logging */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6056]">
              <span>{activeAction.ethicsTag}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {activeAction.estimatedMinutes} min
              </span>
              <span aria-hidden="true">·</span>
              <span>Costo: {activeAction.costLevel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#1F5C3F] font-medium">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {VALIDATION_LABEL[activeAction.validationLevel]}
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C211C]">
              {activeAction.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5148]">
              {activeAction.description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#ECE8DF] pt-5 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-[#1C211C]">Qué necesitás</h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#4A5148]">
                  {activeAction.requirements.map((req, i) => (
                    <li key={i}>• {req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#1C211C]">Paso a paso</h4>
                <ol className="mt-2 space-y-1.5 text-xs text-[#4A5148]">
                  {activeAction.steps.map((st) => (
                    <li key={st.order}>
                      <span className="font-mono font-semibold text-[#1F5C3F]">{st.order}.</span>{' '}
                      {st.instruction}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {activeAction.warnings.length > 0 && (
              <div className="mt-5 rounded-lg border border-[#E5C9C4] bg-[#FDF6F5] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9C3B31]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Advertencias técnicas y sanitarias
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-[#6B2B24]">
                  {activeAction.warnings.map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-4 text-[11px] text-[#61685E]">
              Fuente: {activeAction.sourceAttribution} · Método: {activeAction.calculationMethod}
            </p>

            {/* Impact Logging Form */}
            <form onSubmit={handleSubmitLog} className="mt-6 border-t border-[#ECE8DF] pt-5">
              <h4 className="text-sm font-semibold text-[#1C211C]">
                Registrar ejecución en «{spaceName}»
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="impact-amount" className="block text-xs font-medium text-[#4A5148]">
                    {activeAction.metricLabel} ({activeAction.metricUnit})
                  </label>
                  <input
                    id="impact-amount"
                    type="number"
                    min="0.1"
                    step="any"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="impact-note" className="block text-xs font-medium text-[#4A5148]">
                    Observación de campo (opcional)
                  </label>
                  <input
                    id="impact-note"
                    type="text"
                    placeholder="Ej. Mulching con paja de poda en 2 canteros"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p className="mt-2 text-xs font-medium text-[#B6493E]" role="alert">
                  {formError}
                </p>
              )}
              {justLogged && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#1F5C3F]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {justLogged}
                </p>
              )}

              <div className="mt-4">
                <button
                  type="submit"
                  className="rounded-lg bg-[#1F5C3F] px-4 py-2.5 text-sm font-medium text-[#F7F5F0] hover:bg-[#174630]"
                >
                  Registrar impacto verificado
                </button>
              </div>
            </form>
          </div>

          {/* Transparent Impact Ledger */}
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                Tablero de Impacto Honesto
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#5A6056]">
                {impactLogs.length} registros
              </span>
            </div>

            {Object.keys(metricTotals).length === 0 ? (
              <p className="mt-3 text-sm text-[#5A6056]">
                Todavía no hay registros cargados. Completá una acción arriba para iniciar tu historial trazable.
              </p>
            ) : (
              <>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {Object.entries(metricTotals).map(([code, m]) => (
                    <div key={code} className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F4] p-3">
                      <p className="text-xs text-[#5A6056]">{m.label}</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#1C211C]">
                        {m.total.toLocaleString('es-AR')} {m.unit}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 divide-y divide-[#ECE8DF]">
                  {impactLogs.map((log) => (
                    <div key={log.id} className="flex items-start justify-between gap-4 py-3 text-xs">
                      <div>
                        <p className="font-semibold text-[#1C211C]">
                          {log.actionTitle} ·{' '}
                          <span className="font-mono text-[#1F5C3F] tabular-nums">
                            +{log.amount} {log.metricUnit}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#5A6056]">
                          {log.spaceName} · {log.confidence === 'self_reported' ? 'Auto-reportado' : 'Estimado'} · {log.note}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteImpact(log.id)}
                        aria-label={`Eliminar registro ${log.actionTitle}`}
                        className="rounded p-1 text-[#61685E] hover:text-[#B6493E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
