import type { ServiceStatus } from '../types';
import { STATUS_META } from '../utils/service';

export default function StatusPill({ status }: { status: ServiceStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-semibold"
      style={{ color: meta.color, backgroundColor: meta.bg }}
    >
      {meta.label}
    </span>
  );
}
