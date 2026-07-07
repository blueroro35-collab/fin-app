import { useState } from 'react';
import { Pencil, Trash2, ThumbsUp, AlertTriangle } from 'lucide-react';
import type { Service } from '../types';
import BottomSheet from './BottomSheet';
import BrandIcon from './BrandIcon';
import StatusPill from './StatusPill';
import DdayBadge from './DdayBadge';
import { useServices } from '../hooks/useServices';
import { useToast } from '../hooks/useToast';
import { computeStatus, nextRelevantDate, monthlyEquivalent } from '../utils/service';
import { ddayFromToday, formatKoreanFull, parseDate, toISO } from '../utils/date';
import { formatKRW } from '../utils/format';

const CYCLE_LABEL: Record<Service['billingCycle'], string> = {
  monthly: '매월',
  yearly: '매년',
  trial: '무료체험',
  contract: '계약',
};

export default function ServiceDetailSheet({
  service,
  open,
  onClose,
  onEdit,
}: {
  service: Service | null;
  open: boolean;
  onClose: () => void;
  onEdit: (s: Service) => void;
}) {
  const { deleteService, keepService, flagForReview, updateService } = useServices();
  const { showToast } = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!service) return null;

  const status = computeStatus(service);
  const next = nextRelevantDate(service);
  const dday = ddayFromToday(next);
  const isKeptForThisCycle = service.keepConfirmedFor === toISO(next);

  // snapshot so a mistaken tap can be reverted exactly, not just reset to blank
  const prevFlags = {
    keepConfirmedFor: service.keepConfirmedFor,
    flaggedForReview: service.flaggedForReview,
  };
  const undo = () => updateService(service.id, prevFlags);

  function handleDelete() {
    if (!service) return;
    deleteService(service.id);
    showToast('삭제되었어요', 'info');
    setConfirmDelete(false);
    onClose();
  }

  const rows: { label: string; value: string }[] = [
    { label: '카테고리', value: service.category },
    { label: '결제 주기', value: CYCLE_LABEL[service.billingCycle] },
    { label: '요금', value: formatKRW(service.price) },
    {
      label: service.billingCycle === 'trial' ? '자동결제일' : '다음 결제일',
      value: formatKoreanFull(next),
    },
    { label: '첫 결제일', value: formatKoreanFull(parseDate(service.firstPaymentDate)) },
  ];
  if (service.billingCycle === 'trial' && service.trialEndDate) {
    rows.push({ label: '무료체험 종료', value: formatKoreanFull(parseDate(service.trialEndDate)) });
  }
  if (service.cancelableDate) {
    rows.push({ label: '해지 가능일', value: formatKoreanFull(parseDate(service.cancelableDate)) });
  }
  if (service.endDate) {
    rows.push({ label: '종료일', value: formatKoreanFull(parseDate(service.endDate)) });
  }
  if (service.memo) {
    rows.push({ label: '메모', value: service.memo });
  }

  return (
    <BottomSheet open={open} onClose={onClose} hideHeader>
      <div className="pb-4">
        {/* header */}
        <div className="mb-6 flex items-center gap-4">
          <BrandIcon
            name={service.name}
            iconSlug={service.iconSlug}
            hasLogo={service.hasLogo}
            fallbackColor={service.fallbackColor}
            size={56}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-[20px] font-bold text-heading">{service.name}</h2>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <StatusPill status={status} />
              {status !== 'ended' && <DdayBadge dday={dday} />}
            </div>
          </div>
        </div>

        {/* keep / review actions */}
        {status !== 'ended' && (
          <div className="mb-5 grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                keepService(service.id);
                showToast('계속 이용으로 표시했어요', 'success', { label: '실행취소', onClick: undo });
              }}
              className={`flex items-center justify-center gap-1.5 rounded-[20px] py-3.5 text-[14px] font-bold transition active:scale-[0.98] ${
                isKeptForThisCycle
                  ? 'bg-primary text-white'
                  : 'bg-primary-light text-primary'
              }`}
            >
              <ThumbsUp size={17} />
              계속 이용
            </button>
            <button
              onClick={() => {
                flagForReview(service.id);
                showToast('해지 검토 목록에 추가했어요', 'info', { label: '실행취소', onClick: undo });
              }}
              className={`flex items-center justify-center gap-1.5 rounded-[20px] py-3.5 text-[14px] font-bold transition active:scale-[0.98] ${
                service.flaggedForReview
                  ? 'bg-warning text-white'
                  : 'bg-[#FFF4E5] text-warning'
              }`}
            >
              <AlertTriangle size={17} />
              해지 검토
            </button>
          </div>
        )}

        {service.flaggedForReview && (
          <div className="mb-5 rounded-[14px] bg-[#FFF4E5] px-4 py-3 text-[13px] font-medium text-warning">
            해지하면 매월 {formatKRW(monthlyEquivalent(service))}을 아낄 수 있어요.
          </div>
        )}

        {/* detail rows */}
        <div className="rounded-[16px] bg-surface-alt p-2">
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`flex items-start justify-between gap-4 px-3 py-3 ${
                i !== rows.length - 1 ? 'border-b border-line/70' : ''
              }`}
            >
              <span className="text-[14px] text-caption">{r.label}</span>
              <span className="text-right text-[14px] font-semibold text-heading">{r.value}</span>
            </div>
          ))}
        </div>

        {/* edit / delete */}
        <div className="mt-5 flex gap-2.5">
          <button
            onClick={() => onEdit(service)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-[20px] bg-surface py-3.5 text-[15px] font-bold text-body active:scale-[0.98] transition"
          >
            <Pencil size={17} />
            수정
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-[20px] bg-[#FDECEE] py-3.5 text-[15px] font-bold text-danger active:scale-[0.98] transition"
          >
            <Trash2 size={17} />
            삭제
          </button>
        </div>
      </div>

      {/* delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-black/40" onClick={() => setConfirmDelete(false)} />
          <div className="animate-scale-in relative w-full max-w-[320px] rounded-[20px] bg-white p-6 text-center shadow-card-hover">
            <h3 className="text-[17px] font-bold text-heading">삭제하시겠어요?</h3>
            <p className="mt-2 text-[14px] text-caption">
              {service.name}의 정보가 삭제됩니다.
            </p>
            <div className="mt-6 flex gap-2.5">
              <button
                onClick={() => setConfirmDelete(false)}
                className="flex-1 rounded-[20px] bg-surface py-3 text-[15px] font-bold text-body active:scale-95 transition"
              >
                취소
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-[20px] bg-danger py-3 text-[15px] font-bold text-white active:scale-95 transition"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
