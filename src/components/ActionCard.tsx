import { Clock, Star, AlertTriangle, CalendarClock } from 'lucide-react';
import type { ActionItem } from '../types';
import BrandIcon from './BrandIcon';
import { useServices } from '../hooks/useServices';
import { useToast } from '../hooks/useToast';

export default function ActionCard({
  action,
  onOpenDetail,
}: {
  action: ActionItem;
  onOpenDetail: (serviceId: string) => void;
}) {
  const { keepService, flagForReview, updateService } = useServices();
  const { showToast } = useToast();
  const s = action.service;

  // snapshot so a mistaken tap can be reverted exactly, not just reset to blank
  const prevFlags = { keepConfirmedFor: s.keepConfirmedFor, flaggedForReview: s.flaggedForReview };
  const undo = () => updateService(s.id, prevFlags);

  const accent =
    action.type === 'trialEnding'
      ? '#8E5CFF'
      : action.type === 'reviewFlagged'
        ? '#FF9500'
        : action.type === 'endingSoon'
          ? '#F04452'
          : '#3182F6';

  const Icon =
    action.type === 'trialEnding'
      ? Star
      : action.type === 'reviewFlagged'
        ? AlertTriangle
        : action.type === 'endingSoon'
          ? CalendarClock
          : Clock;

  return (
    <div className="rounded-[20px] bg-white p-4 shadow-card">
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full shrink-0"
          style={{ backgroundColor: `${accent}18` }}
        >
          <Icon size={18} style={{ color: accent }} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold leading-snug text-heading">{action.title}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-body">{action.description}</p>
        </div>
        <BrandIcon
          name={s.name}
          iconSlug={s.iconSlug}
          hasLogo={s.hasLogo}
          fallbackColor={s.fallbackColor}
          size={38}
        />
      </div>

      <div className="mt-3.5 flex gap-2">
        {action.type === 'upcomingCharge' && (
          <>
            <button
              onClick={() => {
                keepService(s.id);
                showToast('계속 이용으로 표시했어요', 'success', { label: '실행취소', onClick: undo });
              }}
              className="flex-1 rounded-[12px] bg-primary py-2.5 text-[14px] font-bold text-white active:scale-[0.98] transition"
            >
              계속 이용
            </button>
            <button
              onClick={() => {
                flagForReview(s.id);
                showToast('해지 검토 목록에 추가했어요', 'info', { label: '실행취소', onClick: undo });
              }}
              className="flex-1 rounded-[12px] bg-surface py-2.5 text-[14px] font-bold text-body active:scale-[0.98] transition"
            >
              해지 검토
            </button>
          </>
        )}
        {action.type === 'trialEnding' && (
          <button
            onClick={() => onOpenDetail(s.id)}
            className="flex-1 rounded-[12px] bg-primary py-2.5 text-[14px] font-bold text-white active:scale-[0.98] transition"
          >
            지금 확인
          </button>
        )}
        {(action.type === 'reviewFlagged' || action.type === 'endingSoon') && (
          <button
            onClick={() => onOpenDetail(s.id)}
            className="flex-1 rounded-[12px] bg-surface py-2.5 text-[14px] font-bold text-body active:scale-[0.98] transition"
          >
            자세히 보기
          </button>
        )}
      </div>
    </div>
  );
}
