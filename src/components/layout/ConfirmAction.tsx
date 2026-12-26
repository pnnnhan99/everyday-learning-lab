'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useLocale } from '@/i18n/useDictionary';
import type { ReactElement } from 'react';

export default function ConfirmAction({
  title,
  children,
  onConfirm,
}: {
  title: string;
  children: ReactElement;
  onConfirm: () => void;
}) {
  const vi = useLocale() === 'vi';
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[92vw] max-w-md -translate-1/2 overflow-auto rounded-2xl bg-surface p-6 shadow-xl">
          <Dialog.Title className="text-xl font-bold">{title}?</Dialog.Title>
          <Dialog.Description className="my-4 text-muted">
            {vi ? 'Bạn có chắc muốn tiếp tục?' : 'Are you sure you want to continue?'}
          </Dialog.Description>
          <div className="flex flex-wrap justify-end gap-3">
            <Dialog.Close className="min-h-11 rounded-lg border border-line px-4">
              {vi ? 'Hủy' : 'Cancel'}
            </Dialog.Close>
            <Dialog.Close className="min-h-11 rounded-lg bg-red-700 px-4 text-white" onClick={onConfirm}>
              {vi ? 'Xác nhận' : 'Confirm'}
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
