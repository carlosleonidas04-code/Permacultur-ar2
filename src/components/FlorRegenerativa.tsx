import { useState } from 'react';
import {
  DIMENSIONS,
  getMaturityLevel,
  type DimensionCode
} from '../data/permacultureCatalog';

interface FlorRegenerativaProps {
  scores: Record<DimensionCode, number>;
  placeLabel: string;
  highlightedDimension?: DimensionCode | null;
}

export function FlorRegenerativa({
  scores,
  placeLabel,
  highlightedDimension
}: FlorRegenerativaProps) {
  const [selectedCode, setSelectedCode] = useState<DimensionCode>(
    highlightedDimension ?? 'agua'
  );

  const activeDim =
    DIMENSIONS.find((d) => d.code === selectedCode) ?? DIMENSIONS[0];
  const activeScore = scores[activeDim.code] ?? 50;
  const activeMaturity = getMaturityLevel(activeScore);

  const cx = 130;
  const cy = 130;
  const ringRadius = 64;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <div className="shrink-0">
          <svg
            viewBox="0 0 260 260"
            role="img"
            aria-label="Flor Regenerativa interactiva de 9 dimensiones"
            className="h-52 w-52 select-none"
          >
            <circle
              cx={cx}
              cy={cy}
              r={116}
              fill="none"
              stroke="#E2DDD2"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            {DIMENSIONS.map((dim, idx) => {
              const score = scores[dim.code] ?? 50;
              const maturity = getMaturityLevel(score);
              const angle = -90 + idx * 40;
              const isSelected = dim.code === activeDim.code;
              const fillOpacity = 0.22 + (score / 100) * 0.72;

              return (
                <g
                  key={dim.code}
                  transform={`rotate(${angle} ${cx} ${cy})`}
                  onClick={() => setSelectedCode(dim.code)}
                  className="cursor-pointer"
                >
                  <ellipse
                    cx={cx}
                    cy={cy - ringRadius}
                    rx={isSelected ? 21 : 17}
                    ry={48}
                    fill={dim.color}
                    fillOpacity={fillOpacity}
                    stroke={isSelected ? '#1C211C' : maturity.color}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  >
                    <title>{`${dim.name}: ${score}/100 (${maturity.label})`}</title>
                  </ellipse>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={30} fill="#1F5C3F" />
            <text
              x={cx}
              y={cy - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fill: '#F7F5F0', fontSize: '9.5px', fontWeight: 600 }}
            >
              Tu lugar
            </text>
            <text
              x={cx}
              y={cy + 9}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fill: '#D9E5DC', fontSize: '8px' }}
            >
              {placeLabel.slice(0, 14)}
            </text>
          </svg>
        </div>

        <div className="w-full flex-1 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-lg font-semibold text-[#1C211C]">
              {activeDim.name}
            </h4>
            <span className="font-mono text-sm font-semibold tabular-nums text-[#1C211C]">
              {activeScore}/100 · {activeMaturity.label}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#4A5148]">{activeDim.question}</p>
          <p className="mt-2 text-xs text-[#61685E]">{activeMaturity.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {DIMENSIONS.map((dim) => {
          const score = scores[dim.code] ?? 50;
          const maturity = getMaturityLevel(score);
          const isSelected = dim.code === activeDim.code;

          return (
            <button
              key={dim.code}
              type="button"
              onClick={() => setSelectedCode(dim.code)}
              className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-left text-xs transition-colors duration-150 ${
                isSelected
                  ? 'border-[#1F5C3F] bg-[#FFFFFF] text-[#1C211C] ring-1 ring-[#1F5C3F]'
                  : 'border-[#E6E1D6] bg-[#FFFFFF]/70 text-[#4A5148] hover:border-[#C9C2B3]'
              }`}
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: dim.color }}
                />
                <span className="truncate font-medium">{dim.shortLabel}</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums shrink-0 text-[#2E342D]">
                {score} · {maturity.id === 'en_desarrollo' ? 'Des.' : maturity.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
