import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  /** hide the default header (for fully custom sheets) */
  hideHeader?: boolean;
}

export default function BottomSheet({
  open,
  onClose,
  title,
  children,
  hideHeader,
}: BottomSheetProps) {
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* dim backdrop (no blur) */}
      <div
        className="absolute inset-0 bg-black/40 animate-fade-in"
        onClick={onClose}
        aria-hidden
      />
      <div
        className="relative w-full max-w-app bg-white rounded-t-[24px] shadow-sheet animate-sheet-up max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* grabber */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="h-1 w-10 rounded-full bg-line" />
        </div>
        {!hideHeader && (
          <div className="flex items-center justify-between px-6 pt-2 pb-3 shrink-0">
            <h2 className="text-[19px] font-bold text-heading">{title}</h2>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-caption hover:bg-surface active:scale-95 transition"
              aria-label="닫기"
            >
              <X size={22} />
            </button>
          </div>
        )}
        <div className="overflow-y-auto px-6 pb-8 grow">{children}</div>
      </div>
    </div>
  );
}
