import { useMemo, useState } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  format,
} from 'date-fns';
import { ChevronLeft, ChevronRight, CalendarDays, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { useServices } from '../hooks/useServices';
import { eventsForMonth, eventAccentColor } from '../utils/service';
import { today, parseDate, formatKoreanShort } from '../utils/date';
import { formatKRW } from '../utils/format';
import { categoryMeta } from '../utils/categories';
import type { CalendarEvent, Category, Service } from '../types';
import BrandIcon from '../components/BrandIcon';
import BottomSheet from '../components/BottomSheet';
import ServiceDetailSheet from '../components/ServiceDetailSheet';
import RegisterSheet from '../components/RegisterSheet';
import EmptyState from '../components/EmptyState';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export default function CalendarPage() {
  const { services, getService } = useServices();
  const [cursor, setCursor] = useState(startOfMonth(today()));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Service | null>(null);
  const [registerDate, setRegisterDate] = useState<string | null>(null);

  const events = useMemo(() => eventsForMonth(services, cursor), [services, cursor]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const e of events) {
      const arr = map.get(e.date) ?? [];
      arr.push(e);
      map.set(e.date, arr);
    }
    return map;
  }, [events]);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const monthTotal = useMemo(
    () => events.filter((e) => e.kind !== 'end').reduce((sum, e) => sum + e.amount, 0),
    [events],
  );

  // The 1-2 nearest upcoming charges in the displayed month — a small,
  // active signal so the calendar isn't just a passive log of past events.
  const upcoming = useMemo(() => {
    const t = today();
    return events
      .filter((e) => e.kind !== 'end' && parseDate(e.date) >= t)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 2);
  }, [events]);

  // Month summary: total / count / category breakdown / vs. previous month.
  const monthCharges = useMemo(() => events.filter((e) => e.kind !== 'end'), [events]);
  const monthChargeCount = monthCharges.length;
  const categoryBreakdown = useMemo(() => {
    const map = new Map<Category, number>();
    for (const e of monthCharges) {
      map.set(e.service.category, (map.get(e.service.category) ?? 0) + e.amount);
    }
    return Array.from(map.entries())
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [monthCharges]);
  const prevMonthTotal = useMemo(() => {
    const prevEvents = eventsForMonth(services, subMonths(cursor, 1));
    return prevEvents.filter((e) => e.kind !== 'end').reduce((sum, e) => sum + e.amount, 0);
  }, [services, cursor]);
  const monthDiff = monthTotal - prevMonthTotal;

  const selectedEvents = selectedDate ? eventsByDate.get(selectedDate) ?? [] : [];
  const detailService = detailId ? getService(detailId) ?? null : null;

  function isoOf(d: Date): string {
    return format(d, 'yyyy-MM-dd');
  }

  return (
    <div className="px-5 pb-28 pt-6">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-heading">
          {format(cursor, 'yyyy년 M월')}
        </h1>
        <div className="flex gap-1">
          <button
            onClick={() => setCursor((c) => subMonths(c, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full text-body hover:bg-surface active:scale-95 transition"
            aria-label="이전 달"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setCursor(startOfMonth(today()))}
            className="rounded-full px-3 text-[13px] font-semibold text-body hover:bg-surface transition"
          >
            오늘
          </button>
          <button
            onClick={() => setCursor((c) => addMonths(c, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full text-body hover:bg-surface active:scale-95 transition"
            aria-label="다음 달"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* month total */}
      <div className="mb-5 flex items-center justify-between rounded-[16px] bg-primary-light px-4 py-3.5">
        <span className="text-[14px] font-medium text-primary">이번 달 결제 예정</span>
        <span className="text-[16px] font-bold text-primary">{formatKRW(monthTotal)}</span>
      </div>

      {/* nearest upcoming — an active signal, not just a passive log */}
      {upcoming.length > 0 && (
        <div className="mb-5">
          <p className="mb-2 text-[12.5px] font-semibold text-caption">가장 가까운 결제</p>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-0.5">
            {upcoming.map((e) => (
              <button
                key={`${e.service.id}-${e.kind}`}
                onClick={() => setDetailId(e.service.id)}
                className="flex shrink-0 items-center gap-2.5 rounded-[16px] bg-white p-3 pr-4 shadow-card active:scale-[0.98] transition"
              >
                <BrandIcon
                  name={e.service.name}
                  iconSlug={e.service.iconSlug}
                  hasLogo={e.service.hasLogo}
                  fallbackColor={e.service.fallbackColor}
                  size={32}
                />
                <div className="text-left">
                  <div className="text-[13px] font-bold leading-tight text-heading">
                    {e.service.name}
                  </div>
                  <div className="text-[12px] leading-tight text-caption">
                    {formatKoreanShort(parseDate(e.date))} ·{' '}
                    {e.kind === 'trialEnd' ? '무료체험 종료' : '결제'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* weekday header */}
      <div className="grid grid-cols-7">
        {WEEKDAYS.map((w, i) => (
          <div
            key={w}
            className={`pb-2 text-center text-[12px] font-semibold ${
              i === 0 ? 'text-danger' : i === 6 ? 'text-primary' : 'text-caption'
            }`}
          >
            {w}
          </div>
        ))}
      </div>

      {/* month grid */}
      <div className="grid grid-cols-7 gap-y-1.5">
        {days.map((day) => {
          const iso = isoOf(day);
          const dayEvents = eventsByDate.get(iso) ?? [];
          const inMonth = isSameMonth(day, cursor);
          const isToday = isSameDay(day, today());
          const first = dayEvents[0];
          const extra = dayEvents.length - 1;

          return (
            <button
              key={iso}
              onClick={() => {
                if (dayEvents.length > 0) setSelectedDate(iso);
                else if (inMonth) setRegisterDate(iso);
              }}
              className="flex min-h-[62px] flex-col items-center gap-1.5 rounded-[14px] pt-2 active:bg-surface transition disabled:active:bg-transparent"
              disabled={!inMonth}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[13px] font-semibold ${
                  isToday
                    ? 'bg-primary text-white'
                    : inMonth
                      ? 'text-heading'
                      : 'text-line'
                }`}
              >
                {day.getDate()}
              </span>
              {first && inMonth ? (
                <div className="relative">
                  <div
                    className="rounded-full"
                    style={{ boxShadow: `0 0 0 2px ${eventAccentColor(first)}` }}
                  >
                    <BrandIcon
                      name={first.service.name}
                      iconSlug={first.service.iconSlug}
                      hasLogo={first.service.hasLogo}
                      fallbackColor={first.service.fallbackColor}
                      size={19}
                    />
                  </div>
                  {extra > 0 && (
                    <span className="absolute -right-1.5 -top-1 rounded-full bg-heading px-1 text-[9px] font-bold leading-[13px] text-white">
                      +{extra}
                    </span>
                  )}
                </div>
              ) : (
                inMonth && (
                  <Plus size={14} className="text-line" strokeWidth={2.5} />
                )
              )}
            </button>
          );
        })}
      </div>

      {services.length > 0 && (
        <p className="mt-3 text-center text-[12px] text-caption">
          빈 날짜를 누르면 그 날짜로 바로 등록할 수 있어요
        </p>
      )}

      {services.length === 0 && (
        <EmptyState
          icon={CalendarDays}
          title="등록된 일정이 없어요"
          description={'서비스를 등록하면\n결제일이 달력에 표시됩니다.'}
        />
      )}

      {/* month summary */}
      {monthChargeCount > 0 && (
        <section className="mt-6 rounded-[20px] bg-white p-5 shadow-card">
          <h2 className="mb-4 text-[16px] font-bold text-heading">
            {format(cursor, 'M월')} 요약
          </h2>

          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[13px] text-caption">총 결제</p>
              <p className="mt-1 text-[22px] font-bold text-heading">{formatKRW(monthTotal)}</p>
            </div>
            <p className="text-[13px] font-medium text-caption">{monthChargeCount}건</p>
          </div>

          {prevMonthTotal > 0 && monthDiff !== 0 && (
            <div
              className={`mb-4 flex items-center gap-1.5 rounded-[12px] px-3 py-2.5 text-[13px] font-semibold ${
                monthDiff > 0 ? 'bg-[#FDECEE] text-danger' : 'bg-[#E9F9F1] text-success'
              }`}
            >
              {monthDiff > 0 ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
              지난달보다 {formatKRW(Math.abs(monthDiff))} {monthDiff > 0 ? '더 나가요' : '아꼈어요'}
            </div>
          )}

          <div className="space-y-3">
            {categoryBreakdown.map(({ category, amount }) => {
              const meta = categoryMeta(category);
              const pct = monthTotal > 0 ? Math.round((amount / monthTotal) * 100) : 0;
              return (
                <div key={category}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-1.5 font-medium text-body">
                      <meta.icon size={13} style={{ color: meta.color }} />
                      {meta.label}
                    </span>
                    <span className="font-semibold text-heading">{formatKRW(amount)}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: meta.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* date detail sheet */}
      <BottomSheet
        open={!!selectedDate}
        onClose={() => setSelectedDate(null)}
        title={selectedDate ? formatKoreanShort(parseDate(selectedDate)) : ''}
      >
        <div className="space-y-2 pb-2">
          {selectedEvents.map((e) => (
            <button
              key={`${e.service.id}-${e.kind}`}
              onClick={() => {
                setSelectedDate(null);
                setDetailId(e.service.id);
              }}
              className="flex w-full items-center gap-3 rounded-[16px] bg-surface-alt p-3.5 text-left active:scale-[0.99] transition"
            >
              <BrandIcon
                name={e.service.name}
                iconSlug={e.service.iconSlug}
                hasLogo={e.service.hasLogo}
                fallbackColor={e.service.fallbackColor}
                size={42}
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[15px] font-bold text-heading">
                  {e.service.name}
                </div>
                <div className="text-[13px] text-caption">
                  {e.kind === 'trialEnd'
                    ? '무료체험 종료 · 자동결제'
                    : e.kind === 'end'
                      ? '서비스 종료'
                      : '정기 결제'}
                </div>
              </div>
              {e.kind !== 'end' && (
                <span className="text-[15px] font-bold text-heading">{formatKRW(e.amount)}</span>
              )}
            </button>
          ))}
        </div>
      </BottomSheet>

      <ServiceDetailSheet
        service={detailService}
        open={!!detailService}
        onClose={() => setDetailId(null)}
        onEdit={(s) => {
          setDetailId(null);
          setEditing(s);
        }}
      />
      <RegisterSheet
        open={!!editing || !!registerDate}
        editing={editing}
        prefillDate={registerDate ?? undefined}
        onClose={() => {
          setEditing(null);
          setRegisterDate(null);
        }}
      />
    </div>
  );
}
