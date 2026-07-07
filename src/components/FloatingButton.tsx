import { Plus } from 'lucide-react';

export default function FloatingButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center">
      <div className="relative w-full max-w-app">
        <button
          onClick={onClick}
          className="pointer-events-auto absolute bottom-[88px] right-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-fab active:scale-90 transition"
          aria-label="서비스 등록"
        >
          <Plus size={28} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}
