import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-8 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-surface">
        <Icon size={30} className="text-caption" strokeWidth={1.8} />
      </div>
      <h3 className="text-[17px] font-bold text-heading">{title}</h3>
      {description && (
        <p className="mt-1.5 whitespace-pre-line text-[14px] leading-relaxed text-caption">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 rounded-[20px] bg-primary px-5 py-3 text-[15px] font-semibold text-white active:scale-95 transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
