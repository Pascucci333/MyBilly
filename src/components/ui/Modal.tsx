import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (contentRef.current && !contentRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 h-full w-full max-w-none max-h-none bg-transparent backdrop:bg-black/40 backdrop:backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
<<<<<<< HEAD
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          ref={contentRef}
          className="w-full max-w-lg bg-surface rounded-2xl shadow-xl border border-foreground/5 animate-in fade-in zoom-in-95"
        >
          {title && (
            <div className="flex items-center justify-between px-6 pt-5 pb-0">
              <h2 className="text-lg font-display font-semibold text-foreground">{title}</h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors"
=======
      <div className="flex min-h-full items-center justify-center p-3 sm:p-5 overflow-y-auto">
        <div
          ref={contentRef}
          className="w-full max-w-xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] overflow-y-auto overscroll-contain bg-surface rounded-3xl shadow-xl border border-foreground/5 animate-in fade-in zoom-in-95"
        >
          {title && (
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 sm:px-6 pt-5 pb-3 bg-surface/95 backdrop-blur-md">
              <h2 className="text-xl font-display font-semibold text-foreground">{title}</h2>
              <button
                onClick={onClose}
                className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-xl hover:bg-foreground/5 transition-colors"
>>>>>>> master
                aria-label="Chiudi"
              >
                <X size={20} />
              </button>
            </div>
          )}
<<<<<<< HEAD
          <div className="p-6">{children}</div>
=======
          <div className="px-5 sm:px-6 pb-6 pt-3">{children}</div>
>>>>>>> master
        </div>
      </div>
    </dialog>
  );
}
