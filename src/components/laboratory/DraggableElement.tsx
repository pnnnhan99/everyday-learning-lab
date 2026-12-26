'use client';

import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';

import { useDictionary, useLocale } from '@/i18n/useDictionary';
import { localizeElement } from '@/i18n/catalog';
import type { Element } from '../../types/game';

interface ElementCardProps {
  element: Element;
  onRemove?: (elementId: string) => void;
}

export function ElementCard({ element: raw, onRemove }: ElementCardProps) {
  const dictionary = useDictionary();
  const locale = useLocale();
  const element = localizeElement(raw, locale);


  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className="relative flex w-40 flex-col gap-1 rounded-xl border border-line bg-raised p-3 text-left"
    >
      <span className="relative text-3xl">{element.icon}</span>
      <span className="relative text-sm font-semibold text-foreground">{element.name}</span>
      <span
        className={`relative w-fit rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase ring-1 bg-surface text-interactive`}
      >
        {dictionary.elementTypes[element.type] ?? element.type}
      </span>
      <span className="relative text-xs leading-snug text-foreground">{element.description}</span>

      {onRemove ? (
        <button
          type="button"
          onClick={() => onRemove(element.id)}
          onPointerDown={(event) => event.stopPropagation()}
          className="relative mt-1 w-full rounded-lg border border-line bg-surface py-1 text-xs font-medium text-foreground transition hover:border-line hover:bg-raised focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
        >
          {dictionary.common.remove}
        </button>
      ) : null}
    </motion.div>
  );
}

export default function DraggableElement({ element, onRemove }: ElementCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: element.id,
    data: { element },
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      className={isDragging ? 'relative z-20 opacity-30' : 'relative'}
      {...listeners}
      {...attributes}
    >
      <ElementCard element={element} onRemove={onRemove} />
    </div>
  );
}