'use client';

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useGameStore } from '../../store/useGameStore';
import FavoriteButton from '../lab/FavoriteButton';
import { localizeElement } from '@/i18n/catalog';
import { useLocale, useDictionary } from '@/i18n/useDictionary';
import type { Element } from '../../types/game';
import DraggableElement, { ElementCard } from './DraggableElement';
import WorkspaceDropzone from './WorkspaceDropzone';

export default function Laboratory() {
  const dictionary = useDictionary();
  const locale = useLocale();
  const restore = useGameStore((s) => s.restoreWorkspace);
  const inventory = useGameStore((state) => state.inventory);
  const workspaceIds = useGameStore(useShallow((state) => state.workspace.map((element) => element.id)));
  const moveToWorkspace = useGameStore((state) => state.moveToWorkspace);

  const [activeElement, setActiveElement] = useState<Element | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveElement((event.active.data.current?.element as Element | undefined) ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveElement(null);

    if (event.over?.id !== 'workspace') return;

    const element = event.active.data.current?.element as Element | undefined;
    if (element) moveToWorkspace(element);
  }

  const shelfElements = inventory.filter((element) => !workspaceIds.includes(element.id));

  return (
    <MotionConfig reducedMotion="user">
      <DndContext
        id="chemistry-lab"
        sensors={sensors}
        onDragCancel={() => setActiveElement(null)}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="mx-auto grid w-full max-w-7xl gap-5 p-4 @min-[58rem]:grid-cols-[26rem_1fr] sm:p-6">
          <header className="space-y-2 @min-[58rem]:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-sky-800 dark:text-sky-300 uppercase">
              {dictionary.chemistryLab.eyebrow}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {dictionary.chemistryLab.title}
            </h1>
            <p className="text-sm text-muted">{dictionary.chemistryLab.intro}</p>
          </header>

          <section className="rounded-2xl border border-line bg-surface p-4 min-w-0">
            <h2 className="mb-4 text-[11px] font-medium tracking-widest text-muted uppercase">
              {dictionary.chemistryLab.supply}
            </h2>
            <div className="flex gap-3 overflow-auto pb-3 @min-[58rem]:grid @min-[58rem]:grid-cols-2 @min-[58rem]:max-h-[65vh]">
              <AnimatePresence initial={false}>
                {shelfElements.map((element) => (
                  <div key={element.id} className="flex shrink-0 flex-col justify-between gap-2 w-40">
                    <DraggableElement element={element} />
                    <div className="flex gap-1">
                      <button
                        disabled={workspaceIds.length >= 2}
                        aria-label={`${locale === 'vi' ? 'Chọn' : 'Select'} ${localizeElement(element, locale).name}`}
                        className="min-h-11 flex-1 rounded-lg bg-blue-600 text-white disabled:opacity-50"
                        onClick={() => restore([...workspaceIds, element.id])}
                      >
                        {locale === 'vi' ? 'Chọn' : 'Select'}
                      </button>
                      <FavoriteButton id={element.id} name={localizeElement(element, locale).name} />
                    </div>
                  </div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          <WorkspaceDropzone />
        </div>

        <DragOverlay dropAnimation={{ duration: 220, easing: 'ease-out' }}>
          {activeElement ? <ElementCard element={activeElement} /> : null}
        </DragOverlay>
      </DndContext>
    </MotionConfig>
  );
}
