import {
  DIMENSIONS,
  getMaturityLevel,
  type BioregionProfile,
  type UserProfileSpec
} from '../data/permacultureCatalog';
import { type DiagnosticResult } from '../engine/diagnosticEngine';
import { type ImpactLogEntry } from '../components/RoutesAndImpactView';

export function buildFieldNotebookMarkdown(params: {
  spaceName: string;
  profile: UserProfileSpec;
  bioregion: BioregionProfile;
  result: DiagnosticResult;
  logs: ImpactLogEntry[];
}): string {
  const { spaceName, profile, bioregion, result, logs } = params;
  const dateStr = new Date().toISOString().slice(0, 10);

  const dimensionLines = DIMENSIONS.map((d) => {
    const score = result.scores[d.code] ?? 50;
    const mat = getMaturityLevel(score);
    return `- **${d.name}:** ${score}/100 (${mat.label})`;
  }).join('\n');

  const routeLines = result.recommendedRoutes
    .slice(0, 4)
    .map(
      (r, idx) =>
        `${idx + 1}. **${r.path.title}** (Prioridad ${r.priority}) — ${r.reasons.join(' ')}`
    )
    .join('\n');

  const logLines =
    logs.length === 0
      ? '- Sin registros aún.'
      : logs
          .map(
            (l) =>
              `- [${l.recordedAt}] **${l.actionTitle}**: +${l.amount} ${l.metricUnit} (${l.confidence === 'self_reported' ? 'Auto-reportado' : 'Estimado'}) — ${l.note}`
          )
          .join('\n');

  return `# Cuaderno de Campo — ${spaceName}
Fecha de exportación: ${dateStr}
Perfil: ${profile.label} (${profile.typicalScale})
Bioregión: ${bioregion.name} (${bioregion.rainfallMmPerYear} mm/año)

## Contexto endógeno del territorio
${bioregion.endogenousSummary}
- Riesgos prioritarios: ${bioregion.priorityRisks.join(', ')}

## Mapa Regenerativo (9 Dimensiones)
${dimensionLines}

## Rutas recomendadas y razones
${routeLines}

## Registro de impacto verificado
${logLines}
`;
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
