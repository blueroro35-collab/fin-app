import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Toast } from '../types';

interface ToastAction {
  label: string;
  onClick: () => void;
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, variant?: Toast['variant'], action?: ToastAction) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: Toast['variant'] = 'success', action?: ToastAction) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        ...prev,
        { id, message, variant, actionLabel: action?.label, onAction: action?.onClick },
      ]);
      // give toasts with an undo action a bit more time to be noticed
      setTimeout(() => removeToast(id), action ? 4200 : 2600);
    },
    [removeToast],
  );

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
