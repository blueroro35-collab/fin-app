interface DdayBadgeProps {
  dday: number;
  /** urgent styling threshold (default 3) */
  urgentWithin?: number;
}

export default function DdayBadge({ dday, urgentWithin = 3 }: DdayBadgeProps) {
  const label = dday === 0 ? 'D-DAY' : dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`;
  const urgent = dday >= 0 && dday <= urgentWithin;
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-bold tabular-nums"
      style={
        urgent
          ? { color: '#F04452', backgroundColor: '#FDECEE' }
          : { color: '#4E5968', backgroundColor: '#F2F4F6' }
      }
    >
      {label}
    </span>
  );
}
