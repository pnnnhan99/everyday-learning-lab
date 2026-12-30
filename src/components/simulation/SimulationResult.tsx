'use client';

import { viLabels, simulationTerm } from '@/i18n/simulation';
import { useLocale, useDictionary } from '@/i18n/useDictionary';
import { formatNumber, humanizeKey } from '@/lib/simRuns';
import type { SimulationMetadata } from '@/core/simulation/types';
import { describeResult } from '@/lib/simulationView';

type Tone = 'light' | 'dark';

const styles: Record<
  Tone,
  {
    card: string;
    nested: string;
    label: string;
    value: string;
    muted: string;
    summary: string;
    pre: string;
  }
> = {
  light: {
    card: 'rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/40',
    nested: 'rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/60',
    label: 'text-[11px] text-zinc-500',
    value: 'mt-1 font-mono text-lg font-semibold',
    muted: 'text-zinc-600 dark:text-zinc-300',
    summary: 'cursor-pointer text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300',
    pre: 'mt-1 overflow-auto text-xs text-zinc-600 dark:text-zinc-300',
  },
  dark: {
    card: 'rounded-lg border border-white/10 bg-white/5 p-3',
    nested: 'rounded-lg border border-white/10 bg-black/20 p-3',
    label: 'text-[11px] text-white/50',
    value: 'mt-1 font-mono text-lg font-semibold text-white',
    muted: 'text-white/70',
    summary: 'cursor-pointer text-xs text-white/50 hover:text-white/80',
    pre: 'mt-1 overflow-auto text-xs text-white/80',
  },
};

function Trajectory({ result, label }: { result: unknown; label: string }) {
  if (!result || typeof result !== 'object' || !('trajectory' in result) || !Array.isArray(result.trajectory))
    return null;
  const points = result.trajectory;
  if (points.length < 2 || !points.every((p) => Number.isFinite(p?.x) && Number.isFinite(p?.y))) return null;
  const width = Math.max(...points.map((p) => p.x));
  const height = Math.max(...points.map((p) => p.y));
  if (width <= 0 || height <= 0) return null;
  return (
    <svg
      className="w-full text-interactive my-4 bg-raised rounded-lg font-mono text-xs"
      viewBox="0 0 480 232"
      role="img"
      aria-label={label}
    >
      <path d="M55 24V196H452 M55 108H452 M55 24H452" stroke="currentColor" opacity=".35" fill="none" />
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        points={points.map((p) => `${55 + (397 * p.x) / width},${196 - (172 * p.y) / height}`).join(' ')}
      />
      <g fill="var(--foreground)">
        <text x="5" y="19">
          {formatNumber(height)} m
        </text>
        <text x="45" y="213">
          0
        </text>
        <text x="455" y="215" textAnchor="end">
          {formatNumber(width)} m
        </text>
      </g>
    </svg>
  );
}

export function SimulationResult({
  result,
  metadata,
  tone = 'light',
  testId,
}: {
  result: unknown;
  metadata: SimulationMetadata;
  tone?: Tone;
  testId?: string;
}) {
  const locale = useLocale();
  const dictionary = useDictionary();
  const displayResult =
    result && typeof result === 'object' && 'notes' in result && Array.isArray(result.notes)
      ? {
          ...result,
          notes: result.notes.map((note) => (typeof note === 'string' ? simulationTerm(note, locale) : note)),
        }
      : result;
  const view = describeResult(displayResult, metadata);
  const style = styles[tone];

  return (
    <div className={style.card} data-testid={testId} aria-live="polite">
      {metadata.id === 'physics.projectile' && (
        <Trajectory
          result={result}
          label={
            locale === 'vi' ? 'Quỹ đạo theo khoảng cách và độ cao (m)' : 'Trajectory by distance and height (m)'
          }
        />
      )}
      <h4 className="text-[11px] font-medium tracking-widest uppercase text-inherit opacity-60">
        {dictionary.lab.result}
      </h4>

      {view.scalars.length > 0 && (
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          {view.scalars.map((item) => (
            <div key={item.key} className={style.nested}>
              <dt className={style.label}>{(locale === 'vi' && viLabels[item.key]) || humanizeKey(item.key)}</dt>
              <dd className={style.value}>
                {formatNumber(item.value)}
                {item.unit ? (
                  <span className="ml-1 text-xs font-normal opacity-60">{simulationTerm(item.unit, locale)}</span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {view.lists.length > 0 && (
        <ul className="mt-3 space-y-2">
          {view.lists.map((item) => (
            <li key={item.key} className={`${style.nested} text-sm`}>
              <p className={style.muted}>
                {(locale === 'vi' && viLabels[item.key]) || humanizeKey(item.key)} ·{' '}
                <span className="font-medium">
                  {item.length} {dictionary.lab.values}
                </span>
              </p>
              <details className="mt-1">
                <summary className={style.summary}>{dictionary.lab.preview}</summary>
                <pre className={style.pre}>{item.preview} …</pre>
              </details>
            </li>
          ))}
        </ul>
      )}

      {view.others.length > 0 && (
        <div className="mt-3 space-y-2">
          {view.others.map((item) => (
            <div key={item.key} className={`${style.nested} text-sm`}>
              <p className={style.muted}>{(locale === 'vi' && viLabels[item.key]) || humanizeKey(item.key)}</p>
              <p className="mt-1 whitespace-pre-wrap">{simulationTerm(item.value, locale)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
