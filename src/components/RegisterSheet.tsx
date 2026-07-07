import { useEffect, useMemo, useState } from 'react';
import { Search, ChevronLeft, ChevronDown, Check } from 'lucide-react';
import type { Category, BillingCycle, ReminderOffset, Service } from '../types';
import { serviceCatalog } from '../data/serviceCatalog';
import type { CatalogEntry } from '../types';
import { CATEGORIES } from '../utils/categories';
import BottomSheet from './BottomSheet';
import BrandIcon from './BrandIcon';
import { useServices } from '../hooks/useServices';
import { useToast } from '../hooks/useToast';
import { today, toISO } from '../utils/date';

interface RegisterSheetProps {
  open: boolean;
  onClose: () => void;
  /** when set, edit an existing service instead of creating */
  editing?: Service | null;
  /** when set (and not editing), pre-fill 첫 결제일 — e.g. tapped from an empty calendar date */
  prefillDate?: string;
}

type Step = 1 | 2 | 3;

const CYCLES: { value: BillingCycle; label: string }[] = [
  { value: 'monthly', label: '매월' },
  { value: 'yearly', label: '매년' },
  { value: 'trial', label: '무료체험' },
  { value: 'contract', label: '계약' },
];

const REMINDERS: { value: ReminderOffset; label: string }[] = [
  { value: 0, label: '당일' },
  { value: 1, label: '1일 전' },
  { value: 3, label: '3일 전' },
  { value: 7, label: '7일 전' },
];

export default function RegisterSheet({ open, onClose, editing, prefillDate }: RegisterSheetProps) {
  const { addService, updateService } = useServices();
  const { showToast } = useToast();
  const isEdit = !!editing;

  const [step, setStep] = useState<Step>(isEdit ? 3 : 1);
  const [category, setCategory] = useState<Category | null>(editing?.category ?? null);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<CatalogEntry | null>(null);

  // form fields
  const [name, setName] = useState(editing?.name ?? '');
  const [firstPaymentDate, setFirstPaymentDate] = useState(
    editing?.firstPaymentDate ?? toISO(today()),
  );
  const [cycle, setCycle] = useState<BillingCycle>(editing?.billingCycle ?? 'monthly');
  const [price, setPrice] = useState<string>(editing ? String(editing.price) : '');
  const [trialEndDate, setTrialEndDate] = useState(editing?.trialEndDate ?? '');
  const [autoChargeDate, setAutoChargeDate] = useState(editing?.autoChargeDate ?? '');
  const [cancelableDate, setCancelableDate] = useState(editing?.cancelableDate ?? '');
  const [endDate, setEndDate] = useState(editing?.endDate ?? '');
  const [memo, setMemo] = useState(editing?.memo ?? '');
  const [reminder, setReminder] = useState<ReminderOffset>(editing?.reminder ?? 3);
  // 해지 가능일/종료일/메모는 대부분 안 쓰니 기본은 접어둔다 — 이미 값이 있는
  // 서비스를 수정할 때만 펼쳐서 보여준다.
  const [showOptional, setShowOptional] = useState(
    !!(editing?.cancelableDate || editing?.endDate || editing?.memo),
  );

  // Re-sync form fields whenever the sheet opens, so editing a different
  // service (or opening a fresh registration with a prefilled date from the
  // calendar) always starts from the right values instead of stale state.
  useEffect(() => {
    if (!open) return;
    if (editing) {
      setStep(3);
      setCategory(editing.category);
      setQuery('');
      setPicked(null);
      setName(editing.name);
      setFirstPaymentDate(editing.firstPaymentDate);
      setCycle(editing.billingCycle);
      setPrice(String(editing.price));
      setTrialEndDate(editing.trialEndDate ?? '');
      setAutoChargeDate(editing.autoChargeDate ?? '');
      setCancelableDate(editing.cancelableDate ?? '');
      setEndDate(editing.endDate ?? '');
      setMemo(editing.memo ?? '');
      setReminder(editing.reminder ?? 3);
      setShowOptional(!!(editing.cancelableDate || editing.endDate || editing.memo));
    } else {
      reset(prefillDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const filtered = useMemo(() => {
    const base = category
      ? serviceCatalog.filter((s) => s.category === category)
      : serviceCatalog;
    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 40);
    return serviceCatalog
      .filter((s) => {
        const hay = [s.name, ...(s.keywords ?? [])].join(' ').toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 40);
  }, [category, query]);

  function reset(dateOverride?: string) {
    setStep(1);
    setCategory(null);
    setQuery('');
    setPicked(null);
    setName('');
    setFirstPaymentDate(dateOverride || toISO(today()));
    setCycle('monthly');
    setPrice('');
    setTrialEndDate('');
    setAutoChargeDate('');
    setCancelableDate('');
    setEndDate('');
    setMemo('');
    setReminder(3);
    setShowOptional(false);
  }

  function handleClose() {
    onClose();
    // slight delay before reset so closing animation isn't jarring
    if (!isEdit) setTimeout(reset, 250);
  }

  function pickEntry(entry: CatalogEntry) {
    setPicked(entry);
    setName(entry.name === '기타 (직접 입력)' ? '' : entry.name);
    if (entry.defaultPrice) setPrice(String(entry.defaultPrice));
    setStep(3);
  }

  function pickCustom() {
    setPicked(null);
    setName(query.trim());
    setStep(3);
  }

  const priceNum = Number(price.replace(/[^0-9]/g, '')) || 0;

  const canSubmit =
    name.trim().length > 0 &&
    firstPaymentDate.length > 0 &&
    priceNum >= 0 &&
    (cycle !== 'trial' || (trialEndDate.length > 0 && autoChargeDate.length > 0));

  function handleSubmit() {
    if (!canSubmit) return;
    const resolvedCategory: Category = category ?? editing?.category ?? '기타';
    const base: Omit<Service, 'id' | 'createdAt'> = {
      name: name.trim(),
      category: resolvedCategory,
      hasLogo: picked?.hasLogo ?? editing?.hasLogo ?? false,
      iconSlug: picked?.iconSlug ?? editing?.iconSlug,
      fallbackColor:
        picked?.fallbackColor ?? editing?.fallbackColor ?? categoryFallback(resolvedCategory),
      price: priceNum,
      billingCycle: cycle,
      firstPaymentDate,
      trialEndDate: cycle === 'trial' ? trialEndDate : undefined,
      autoChargeDate: cycle === 'trial' ? autoChargeDate : undefined,
      cancelableDate: cancelableDate || undefined,
      endDate: endDate || undefined,
      memo: memo.trim() || undefined,
      reminder,
    };

    if (isEdit && editing) {
      updateService(editing.id, base);
      showToast('수정되었어요', 'success');
    } else {
      addService(base);
      showToast('서비스가 등록되었어요', 'success');
    }
    handleClose();
  }

  const previewEntry = picked ?? {
    name: name || '새 서비스',
    hasLogo: editing?.hasLogo ?? false,
    iconSlug: editing?.iconSlug,
    fallbackColor: editing?.fallbackColor ?? categoryFallback(category ?? '기타'),
  };

  return (
    <BottomSheet open={open} onClose={handleClose} hideHeader>
      {/* header with stepper */}
      <div className="mb-5 flex items-center gap-2">
        {step > 1 && !isEdit && (
          <button
            onClick={() => setStep((s) => (s - 1) as Step)}
            className="-ml-1 flex h-8 w-8 items-center justify-center rounded-full text-body hover:bg-surface"
            aria-label="이전"
          >
            <ChevronLeft size={22} />
          </button>
        )}
        <h2 className="text-[19px] font-bold text-heading">
          {isEdit ? '서비스 수정' : '서비스 등록'}
        </h2>
      </div>

      {!isEdit && (
        <div className="mb-6 flex gap-1.5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                step >= (n as Step) ? 'bg-primary' : 'bg-surface'
              }`}
            />
          ))}
        </div>
      )}

      {/* STEP 1 — category */}
      {step === 1 && (
        <div className="animate-fade-in">
          <p className="mb-4 text-[15px] font-medium text-body">
            어떤 종류의 지출인가요?
          </p>
          <div className="grid grid-cols-2 gap-3 pb-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => {
                  setCategory(c.key);
                  setStep(2);
                }}
                className="flex flex-col items-start gap-3 rounded-[20px] border border-line bg-white p-4 text-left active:scale-[0.98] transition"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-[14px]"
                  style={{ backgroundColor: `${c.color}18` }}
                >
                  <c.icon size={22} style={{ color: c.color }} />
                </div>
                <span className="text-[15px] font-bold text-heading">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2 — search */}
      {step === 2 && (
        <div className="animate-fade-in">
          <div className="mb-4 flex items-center gap-2 rounded-[14px] bg-surface px-4 py-3">
            <Search size={18} className="text-caption" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="서비스명을 검색하세요 (예: net)"
              className="w-full bg-transparent text-[15px] text-heading outline-none placeholder:text-caption"
            />
          </div>
          <div className="max-h-[46vh] space-y-1 overflow-y-auto pb-2">
            {filtered.map((entry) => (
              <button
                key={entry.id}
                onClick={() => pickEntry(entry)}
                className="flex w-full items-center gap-3 rounded-[14px] px-2 py-2.5 text-left hover:bg-surface active:scale-[0.99] transition"
              >
                <BrandIcon
                  name={entry.name}
                  iconSlug={entry.iconSlug}
                  hasLogo={entry.hasLogo}
                  fallbackColor={entry.fallbackColor}
                  size={40}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px] font-semibold text-heading">
                    {entry.name}
                  </div>
                  <div className="text-[12px] text-caption">{entry.category}</div>
                </div>
              </button>
            ))}
          </div>
          <button
            onClick={pickCustom}
            className="mt-3 w-full rounded-[14px] border border-dashed border-line py-3.5 text-[14px] font-medium text-body hover:bg-surface transition"
          >
            {query.trim()
              ? `"${query.trim()}" 직접 입력하기`
              : '카탈로그에 없으면 직접 입력'}
          </button>
        </div>
      )}

      {/* STEP 3 — details */}
      {step === 3 && (
        <div className="animate-fade-in pb-24">
          {/* preview header */}
          <div className="mb-5 flex items-center gap-3 rounded-[16px] bg-surface-alt p-3.5">
            <BrandIcon
              name={previewEntry.name}
              iconSlug={previewEntry.iconSlug}
              hasLogo={previewEntry.hasLogo}
              fallbackColor={previewEntry.fallbackColor}
              size={44}
            />
            <div className="text-[13px] text-caption">
              {category ?? editing?.category} 카테고리
            </div>
          </div>

          <Field label="서비스명" required>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: Netflix"
              className={inputCls}
            />
          </Field>

          <Field label="첫 결제일" required>
            <input
              type="date"
              value={firstPaymentDate}
              onChange={(e) => setFirstPaymentDate(e.target.value)}
              className={inputCls}
            />
          </Field>

          <Field label="결제 주기" required>
            <div className="grid grid-cols-4 gap-2">
              {CYCLES.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCycle(c.value)}
                  className={`rounded-[12px] py-2.5 text-[14px] font-semibold transition ${
                    cycle === c.value
                      ? 'bg-primary text-white'
                      : 'bg-surface text-body'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="월 요금" required>
            <div className="flex items-center rounded-[14px] bg-surface px-4">
              <input
                inputMode="numeric"
                value={price ? Number(price.replace(/[^0-9]/g, '')).toLocaleString('ko-KR') : ''}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="w-full bg-transparent py-3.5 text-[15px] font-semibold text-heading outline-none placeholder:text-caption"
              />
              <span className="text-[15px] font-medium text-caption">원</span>
            </div>
          </Field>

          {cycle === 'trial' && (
            <div className="animate-fade-in rounded-[16px] bg-primary-light p-4">
              <Field label="무료체험 종료일" required tight>
                <input
                  type="date"
                  value={trialEndDate}
                  onChange={(e) => setTrialEndDate(e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="자동결제 예정일" required tight>
                <input
                  type="date"
                  value={autoChargeDate}
                  onChange={(e) => setAutoChargeDate(e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
          )}

          {/* optional fields — collapsed by default so the form doesn't feel endless */}
          <div className="mt-2 mb-4">
            <button
              type="button"
              onClick={() => setShowOptional((v) => !v)}
              className="flex w-full items-center justify-between rounded-[14px] bg-surface px-4 py-3.5 text-[14px] font-semibold text-body active:scale-[0.99] transition"
            >
              <span>해지 가능일 · 종료일 · 메모 (선택)</span>
              <ChevronDown
                size={18}
                className={`text-caption transition-transform ${showOptional ? 'rotate-180' : ''}`}
              />
            </button>
            {showOptional && (
              <div className="animate-fade-in mt-3 space-y-1">
                <Field label="해지 가능일" hint="선택">
                  <input
                    type="date"
                    value={cancelableDate}
                    onChange={(e) => setCancelableDate(e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="종료일" hint="선택">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="메모" hint="선택">
                  <input
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="예: 가족 공유 중"
                    className={inputCls}
                  />
                </Field>
              </div>
            )}
          </div>

          <Field label="미리 알림">
            <div className="grid grid-cols-4 gap-2">
              {REMINDERS.map((r) => (
                <button
                  key={r.value}
                  onClick={() => setReminder(r.value)}
                  className={`rounded-[12px] py-2.5 text-[13px] font-semibold transition ${
                    reminder === r.value
                      ? 'bg-primary text-white'
                      : 'bg-surface text-body'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </Field>
        </div>
      )}

      {/* sticky CTA for step 3 */}
      {step === 3 && (
        <div className="sticky bottom-0 -mx-6 border-t border-line bg-white px-6 pt-3 pb-2">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-primary py-4 text-[16px] font-bold text-white transition active:scale-[0.99] disabled:bg-surface disabled:text-caption"
          >
            {canSubmit && <Check size={20} />}
            {isEdit ? '수정하기' : '등록하기'}
          </button>
        </div>
      )}
    </BottomSheet>
  );
}

const inputCls =
  'w-full rounded-[14px] bg-surface px-4 py-3.5 text-[15px] font-medium text-heading outline-none placeholder:text-caption focus:ring-2 focus:ring-primary/30';

function Field({
  label,
  required,
  hint,
  tight,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  tight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={tight ? 'mb-3' : 'mb-4'}>
      <label className="mb-2 flex items-center gap-1 text-[13px] font-semibold text-body">
        {label}
        {required && <span className="text-primary">*</span>}
        {hint && <span className="ml-1 font-normal text-caption">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function categoryFallback(cat: Category): string {
  const map: Record<Category, string> = {
    구독: '#3182F6',
    통신: '#00C471',
    보험: '#0F62FE',
    운동: '#FF6B35',
    렌탈: '#00A0E9',
    교육: '#8E5CFF',
    주거: '#52616B',
    기타: '#8B95A1',
  };
  return map[cat];
}
