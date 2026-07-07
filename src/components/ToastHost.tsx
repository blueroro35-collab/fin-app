import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { useToast } from '../hooks/useToast';

export default function ToastHost() {
  const { toasts } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-in flex max-w-app items-center gap-2.5 rounded-[16px] bg-heading px-4 py-3 text-[14px] font-medium text-white shadow-card-hover"
        >
          {t.variant === 'success' && <CheckCircle2 size={18} className="text-success shrink-0" />}
          {t.variant === 'error' && <XCircle size={18} className="text-danger shrink-0" />}
          {t.variant === 'info' && <Info size={18} className="text-primary shrink-0" />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
