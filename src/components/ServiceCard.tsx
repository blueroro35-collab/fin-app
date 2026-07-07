import { ChevronRight } from 'lucide-react';
import type { Service } from '../types';
import BrandIcon from './BrandIcon';
import StatusPill from './StatusPill';
import DdayBadge from './DdayBadge';
import { computeStatus, nextRelevantDate } from '../utils/service';
import { ddayFromToday, formatKoreanFull, parseDate } from '../utils/date';
import { formatKRW } from '../utils/format';

const CYCLE_LABEL: Record<Service['billingCycle'], string> = {
  monthly: '매월',
  yearly: '매년',
  trial: '무료체험',
  contract: '계약',
};

export default function ServiceCard({
  service,
  onClick,
}: {
  service: Service;
  onClick?: () => void;
}) {
  const status = computeStatus(service);
  const next = nextRelevantDate(service);
  const dday = ddayFromToday(next);
  const isEnded = status === 'ended';

  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3.5 rounded-[20px] bg-white p-4 text-left shadow-card active:scale-[0.99] transition"
    >
      <BrandIcon
        name={service.name}
        iconSlug={service.iconSlug}
        hasLogo={service.hasLogo}
        fallbackColor={service.fallbackColor}
        size={46}
        className={isEnded ? 'opacity-40' : ''}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-[16px] font-bold text-heading">
            {service.name}
          </span>
          <StatusPill status={status} />
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[13px] text-caption">
          <span className="font-semibold text-body">{formatKRW(service.price)}</span>
          <span className="text-line">·</span>
          <span>{CYCLE_LABEL[service.billingCycle]}</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[12px] text-caption">
          {!isEnded && (
            <span>
              {service.billingCycle === 'trial' ? '자동결제' : '다음 결제'} ·{' '}
              {formatKoreanFull(next)}
            </span>
          )}
          {service.cancelableDate && (
            <span className="text-caption">
              · 해지가능 {formatKoreanFull(parseDate(service.cancelableDate))}
            </span>
          )}
          {service.endDate && (
            <span className="text-caption">
              · 종료 {formatKoreanFull(parseDate(service.endDate))}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        {!isEnded && <DdayBadge dday={dday} />}
        <ChevronRight size={18} className="text-line" />
      </div>
    </button>
  );
}
