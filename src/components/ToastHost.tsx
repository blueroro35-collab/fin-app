import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { useToast } from '../hooks/useToast';

export default function ToastHost() {
  const { toasts, removeToast } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-in pointer-events-auto flex max-w-app items-center gap-2.5 rounded-[16px] bg-heading px-4 py-3 text-[14px] font-medium text-white shadow-card-hover"
        >
          {t.variant === 'success' && <CheckCircle2 size={18} className="text-success shrink-0" />}
          {t.variant === 'error' && <XCircle size={18} className="text-danger shrink-0" />}
          {t.variant === 'info' && <Info size={18} className="text-primary shrink-0" />}
          <span className="flex-1">{t.message}</span>
          {t.onAction && (
            <button
              onClick={() => {
                t.onAction?.();
                removeToast(t.id);
              }}
              className="shrink-0 rounded-full px-2 py-1 text-[13px] font-bold text-primary-light hover:text-white transition"
            >
              {t.actionLabel ?? '실행취소'}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
