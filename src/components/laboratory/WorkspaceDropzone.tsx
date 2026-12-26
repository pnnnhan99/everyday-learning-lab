'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useLabStore } from '@/store/labStore';
import { useDroppable } from '@dnd-kit/core';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

import { useGameStore } from '../../store/useGameStore';
import { useDictionary, useLocale } from '@/i18n/useDictionary';
import { localizeReaction } from '@/i18n/catalog';
import type { EffectType } from '../../types/game';
import { ElementCard } from './DraggableElement';

const MERGE_DURATION_MS = 700;
const NO_REACTION_NOTICE_MS = 2400;

const EFFECT_STYLES: Record<EffectType, { accent: string; halo: string }> = {
  toxic: { accent: 'from-orange-500 to-rose-500', halo: 'shadow-orange-500/40' },
  informational: { accent: 'from-sky-400 to-cyan-300', halo: 'shadow-sky-500/40' },
};

export default function WorkspaceDropzone() {
  const dictionary = useDictionary();
  const locale = useLocale();
  const remove = useGameStore((s) => s.removeFromWorkspace);
  const mix = useGameStore((s) => s.startMix);
  const history = useLabStore((s) => s.history);
  const workspace = useGameStore((state) => state.workspace);
  const activeReaction = useGameStore((state) => state.activeReaction);
  const status = useGameStore((state) => state.status);
  const noReaction = useGameStore((state) => state.noReaction);
  const finishMerge = useGameStore((state) => state.finishMerge);
  const clearWorkspace = useGameStore((state) => state.clearWorkspace);

  const { isOver, setNodeRef } = useDroppable({ id: 'workspace' });

  useEffect(() => {
    if (status !== 'merging') return;

    const timer = setTimeout(finishMerge, MERGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [status, finishMerge]);

  useEffect(() => {
    if (!noReaction) return;
    const timer = setTimeout(() => clearWorkspace(), NO_REACTION_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [noReaction, clearWorkspace]);

  const isMerging = status === 'merging';
  const reaction = activeReaction ? localizeReaction(activeReaction, locale) : null;
  const effect = activeReaction ? EFFECT_STYLES[activeReaction.effectType] : null;
  const effectLabel = activeReaction
    ? activeReaction.effectType === 'toxic'
      ? dictionary.common.hazard
      : dictionary.common.model
    : '';

  return (
    <section className="flex min-w-0 flex-col items-center gap-4">
      <aside
        role="note"
        className="w-full max-w-2xl rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300"
      >
        {dictionary.labBench.safetyNotice}
      </aside>
      <div
        ref={setNodeRef}
        data-testid="lab-bench"
        className={`relative flex min-h-64 w-full max-w-2xl flex-wrap items-center justify-center gap-3 overflow-hidden rounded-2xl border-2 border-dashed px-2 py-12 transition-colors ${
          isOver ? 'border-sky-300/70 bg-sky-400/10' : 'border-line bg-surface hover:border-line'
        }`}
      >
        <span className="pointer-events-none absolute inset-x-0 top-4 text-center text-[11px] font-medium tracking-widest text-muted uppercase">
          {dictionary.labBench.bench}
        </span>

        {workspace.length === 0 ? (
          <p className="text-center text-sm text-muted">{dictionary.labBench.dragTwo}</p>
        ) : null}

        {workspace.map((element, index) => {
          const pull = index === 0 ? 1 : -1;

          return (
            <motion.div
              key={element.id}
              animate={
                isMerging
                  ? { x: pull * 56, scale: 0.55, rotate: pull * 14, opacity: 0 }
                  : { x: 0, scale: 1, rotate: 0, opacity: 1 }
              }
              transition={{ duration: MERGE_DURATION_MS / 1000, ease: 'easeInOut' }}
            >
              <ElementCard element={element} onRemove={remove} />
            </motion.div>
          );
        })}

        {isMerging ? (
          <motion.span
            initial={{ scale: 0, opacity: 0.9 }}
            animate={{ scale: 14, opacity: 0 }}
            transition={{ duration: MERGE_DURATION_MS / 1000, ease: 'easeOut' }}
            className="pointer-events-none absolute size-16 rounded-full bg-linear-to-br from-white/70 to-sky-300/50 blur-md"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          className="min-h-11 rounded-lg bg-blue-600 px-5 text-white disabled:opacity-50"
          disabled={workspace.length !== 2 || status !== 'idle'}
          onClick={mix}
        >
          {locale === 'vi' ? 'Trộn' : 'Mix'}
        </button>
        <button
          className="min-h-11 text-interactive"
          disabled={!history.length || status !== 'idle'}
          onClick={() => {
            useLabStore.getState().undo();
            useGameStore.getState().restoreWorkspace(history[0].elementIds);
          }}
        >
          {dictionary.profile.undoLastMix}
        </button>
        <button
          type="button"
          onClick={clearWorkspace}
          disabled={workspace.length === 0}
          className="min-h-11 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-foreground transition enabled:hover:bg-raised disabled:opacity-40"
        >
          {dictionary.labBench.clear}
        </button>
        <AnimatePresence>
          {noReaction ? (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              role="status"
              className="text-xs text-muted"
            >
              {dictionary.labBench.noOutcome}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>

      {history.length > 0 && (
        <details className="w-full max-w-2xl rounded-xl border border-line bg-surface p-4">
          <summary className="cursor-pointer">
            {locale === 'vi' ? 'Lịch sử' : 'History'} ({history.length})
          </summary>
          {history.map((item, index) => (
            <p className="mt-2 text-sm" key={index}>
              {item.reaction ? localizeReaction(item.reaction, locale).resultTitle : dictionary.labBench.noOutcome}
            </p>
          ))}
        </details>
      )}
      {status === 'result' && activeReaction && reaction && effect ? (
        <Dialog.Root
          open
          onOpenChange={(open) => {
            if (!open) clearWorkspace();
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
            <Dialog.Content
              aria-describedby={undefined}
              data-testid="reaction-dialog"
              className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[94vw] max-w-lg -translate-1/2 overflow-auto rounded-2xl bg-surface p-5 shadow-xl"
            >
              <div className={`h-1.5 w-24 rounded-full bg-linear-to-r ${effect.accent}`} />

              <div className="mt-4 flex items-center justify-between gap-3">
                <Dialog.Title className="text-xl font-bold tracking-tight text-foreground">
                  {reaction.resultTitle}
                </Dialog.Title>
                <span
                  className={`rounded-full bg-linear-to-r ${effect.accent} px-3 py-1 text-[11px] font-semibold tracking-wide text-zinc-950 uppercase`}
                >
                  {effectLabel}
                </span>
              </div>

              <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground">
                <p>
                  <strong className="text-foreground">{dictionary.labBench.modeledOutcome}: </strong>
                  {reaction.observation}
                </p>
                <p>
                  <strong className="text-foreground">{dictionary.labBench.explanation}: </strong>
                  {reaction.explanation}
                </p>
              </div>

              <p className="mt-3 rounded-lg border border-rose-300/20 bg-rose-300/10 p-3 text-sm text-rose-800 dark:text-rose-300">
                {reaction.safetyGuidance}
              </p>

              <div className="mt-4 space-y-2 text-xs text-muted">
                <p>
                  {dictionary.common.reviewStatus}:{' '}
                  {activeReaction.reviewStatus === 'hazard-reviewed'
                    ? dictionary.labBench.reviewedHazard
                    : dictionary.labBench.reviewedScience}
                </p>
                <p>
                  {dictionary.labBench.assumptions}: {reaction.assumptions.join(' ')}
                </p>
                <p className="font-medium text-foreground">{dictionary.labBench.references}</p>
                <ul className="list-inside list-disc space-y-1">
                  {activeReaction.references.map((reference) => (
                    <li key={reference.url}>
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-white/40 underline-offset-2 hover:text-foreground"
                      >
                        {reference.title} — {reference.publisher}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                autoFocus
                onClick={clearWorkspace}
                className="mt-5 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
              >
                {dictionary.labBench.backToBench}
              </button>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      ) : null}
    </section>
  );
}
