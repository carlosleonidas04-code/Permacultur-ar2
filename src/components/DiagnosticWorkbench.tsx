import { CheckCircle2, HelpCircle, RotateCcw, ArrowRight, Download } from 'lucide-react';
import { useState } from 'react';
import {
  DIAGNOSTIC_QUESTIONS,
  type BioregionProfile,
  type UserProfileSpec
} from '../data/permacultureCatalog';
import {
  type DiagnosticAnswers,
  type DiagnosticResult
} from '../engine/diagnosticEngine';
import { buildFieldNotebookMarkdown, downloadTextFile } from '../utils/exportNotebook';
import { FlorRegenerativa } from './FlorRegenerativa';
import { type ImpactLogEntry } from './RoutesAndImpactView';

interface DiagnosticWorkbenchProps {
  spaceName: string;
  userProfile: UserProfileSpec;
  bioregion: BioregionProfile;
  answers: DiagnosticAnswers;
  result: DiagnosticResult;
  impactLogs: ImpactLogEntry[];
  onUpdateAnswer: (key: string, value: string) => void;
  onResetAnswers: () => void;
  onSelectPath: (slug: string) => void;
}

const STEP_GROUPS: { id: 'all' | 'contexto' | 'agua' | 'suelo' | 'energia_comunidad'; label: string }[] = [
  { id: 'all', label: 'Las 12 preguntas' },
  { id: 'contexto', label: 'Contexto' },
  { id: 'agua', label: 'Agua' },
  { id: 'suelo', label: 'Suelo y orgánicos' },
  { id: 'energia_comunidad', label: 'Energía y comunidad' }
];

export function DiagnosticWorkbench({
  spaceName,
  userProfile,
  bioregion,
  answers,
  result,
  impactLogs,
  onUpdateAnswer,
  onResetAnswers,
  onSelectPath
}: DiagnosticWorkbenchProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | 'contexto' | 'agua' | 'suelo' | 'energia_comunidad'>('all');
  const [snapshotSaved, setSnapshotSaved] = useState(false);
  const [exportDone, setExportDone] = useState(false);

  const visibleQuestions =
    groupFilter === 'all'
      ? DIAGNOSTIC_QUESTIONS
      : DIAGNOSTIC_QUESTIONS.filter((q) => q.stepGroup === groupFilter);

  const answeredCount = DIAGNOSTIC_QUESTIONS.filter((q) => Boolean(answers[q.key])).length;
  const noSeCount = DIAGNOSTIC_QUESTIONS.filter((q) => answers[q.key] === 'no_se').length;

  const handleExportNotebook = () => {
    const markdown = buildFieldNotebookMarkdown({
      spaceName,
      profile: userProfile,
      bioregion,
      result,
      logs: impactLogs
    });
    const safeSlug = spaceName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    downloadTextFile(`cuaderno-${safeSlug || 'espacio'}.md`, markdown);
    setExportDone(true);
  };

  return (
    <section aria-labelledby="diag-heading" className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#52584F]">
            Evaluación adaptativa · {userProfile.label} · {bioregion.name}
          </p>
          <h2
            id="diag-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#1C211C] text-balance"
          >
            Diagnóstico contextual y Mapa Regenerativo
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5148]">
            Responde sin juzgarte: si no tenés un dato, marcá «No sé» para que el motor te proponga primero una práctica simple de observación antes de invertir recursos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="font-mono text-xs tabular-nums text-[#4A5148]">
            {answeredCount}/{DIAGNOSTIC_QUESTIONS.length} respondidas · {noSeCount} en observación
          </div>
          <button
            type="button"
            onClick={() => {
              onResetAnswers();
              setSnapshotSaved(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D2C5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#353B34] hover:border-[#1F5C3F]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar diagnóstico
          </button>
        </div>
      </div>

      {/* Segmented Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#ECE8DF] p-1">
        {STEP_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroupFilter(g.id)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
              groupFilter === g.id
                ? 'bg-[#FFFFFF] text-[#1C211C] shadow-xs'
                : 'text-[#52584F] hover:text-[#1C211C]'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Questions */}
        <div className="space-y-4 lg:col-span-6">
          {visibleQuestions.map((question, idx) => {
            const currentVal = answers[question.key];
            return (
              <fieldset
                key={question.key}
                className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5"
              >
                <legend className="sr-only">{question.prompt}</legend>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#61685E]">
                      Pregunta {idx + 1} de {visibleQuestions.length}
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-[#1C211C]">
                      {question.prompt}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A6056]">{question.helpText}</p>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.options.map((opt) => {
                    const selected = currentVal === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          onUpdateAnswer(question.key, opt.value);
                          setSnapshotSaved(false);
                        }}
                        aria-pressed={selected}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors duration-150 ${
                          selected
                            ? 'border-[#1F5C3F] bg-[#1F5C3F]/8 text-[#1F5C3F]'
                            : 'border-[#E6E1D6] bg-[#FAF8F4] text-[#353B34] hover:border-[#BEB6A6]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5C3F]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>

        {/* Right: Live Regenerative Flower + Explainable Signals */}
        <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE8DF] pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C211C]">
                  Mapa Regenerativo · {spaceName}
                </h3>
                <p className="text-xs text-[#5A6056]">
                  Hacé clic en cualquier pétalo para inspeccionar su puntaje y madurez.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportNotebook}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F5C3F] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#1F5C3F] whitespace-nowrap hover:bg-[#1F5C3F]/8"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {exportDone ? 'Cuaderno descargado' : 'Exportar cuaderno (.md)'}
                </button>
                <button
                  type="button"
                  onClick={() => setSnapshotSaved(true)}
                  className="rounded-lg bg-[#1F5C3F] px-3.5 py-2 text-xs font-medium text-[#F7F5F0] whitespace-nowrap hover:bg-[#174630]"
                >
                  {snapshotSaved ? 'Instantánea guardada' : 'Fijar instantánea'}
                </button>
              </div>
            </div>

            <div className="mt-5">
              <FlorRegenerativa
                scores={result.scores}
                placeLabel={spaceName}
                highlightedDimension={result.risks[0] ?? 'agua'}
              />
            </div>

            {result.uncertainties.length > 0 && (
              <div className="mt-6 rounded-lg border border-[#E2D6B8] bg-[#FBF7EC] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#855A10]">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  Observación sugerida por respuestas «No sé»
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-[#59441A]">
                  {result.uncertainties.map((u) => (
                    <li key={u.key}>• {u.note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6">
            <h3 className="font-display text-lg font-semibold text-[#1C211C]">
              Rutas recomendadas y razones del motor
            </h3>
            <p className="mt-1 text-xs text-[#5A6056]">
              Explicabilidad territorial: nunca una recomendación sin sus motivos explícitos.
            </p>

            <div className="mt-4 divide-y divide-[#ECE8DF]">
              {result.recommendedRoutes.slice(0, 4).map((rec) => (
                <div key={rec.path.slug} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-medium text-[#61685E]">
                        Prioridad {rec.priority} · {rec.path.stages.length} etapas
                      </span>
                      <h4 className="text-base font-semibold text-[#1C211C]">
                        {rec.path.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPath(rec.path.slug)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F5C3F] px-3 py-1.5 text-xs font-medium text-[#1F5C3F] whitespace-nowrap hover:bg-[#1F5C3F] hover:text-[#F7F5F0]"
                    >
                      Abrir ruta
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-[#4A5148]">
                    {rec.reasons.map((r, i) => (
                      <li key={i}>— {r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
