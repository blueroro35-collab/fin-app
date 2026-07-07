import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isWithinInterval,
  isSameMonth,
} from 'date-fns';
import type {
  Service,
  ServiceStatus,
  ActionItem,
  CalendarEvent,
} from '../types';
import {
  today,
  parseDate,
  getNextOccurrence,
  ddayFromToday,
  toISO,
} from './date';

/** The monthly-equivalent cost of a service (yearly divided by 12). */
export function monthlyEquivalent(service: Service): number {
  switch (service.billingCycle) {
    case 'yearly':
      return service.price / 12;
    case 'monthly':
    case 'trial':
    case 'contract':
    default:
      return service.price;
  }
}

/**
 * The next relevant date for a service:
 * - trial: the auto-charge date (fallback trial end date)
 * - others: the next recurring occurrence of the payment
 */
export function nextRelevantDate(service: Service): Date {
  if (service.billingCycle === 'trial') {
    const iso = service.autoChargeDate || service.trialEndDate || service.firstPaymentDate;
    return parseDate(iso);
  }
  return getNextOccurrence(parseDate(service.firstPaymentDate), service.billingCycle);
}

/** The next charge amount for a service. */
export function nextChargeAmount(service: Service): number {
  return service.price;
}

/**
 * Compute the color-coded status of a service.
 * Priority: ended > review(flagged) > endingSoon > due > active
 */
export function computeStatus(service: Service): ServiceStatus {
  const t = today();

  // Explicitly ended (end date in the past)
  if (service.endDate) {
    const end = parseDate(service.endDate);
    if (end < t) return 'ended';
  }

  // User flagged for cancellation review
  if (service.flaggedForReview) return 'review';

  // Trial about to convert -> treat as due/ending soon
  if (service.billingCycle === 'trial') {
    const charge = nextRelevantDate(service);
    const d = ddayFromToday(charge);
    if (d < 0) return 'ended';
    if (d <= 7) return 'endingSoon';
    return 'active';
  }

  // Contract nearing its end date
  if (service.endDate) {
    const end = parseDate(service.endDate);
    const d = ddayFromToday(end);
    if (d >= 0 && d <= 14) return 'endingSoon';
  }

  // Upcoming charge within a week -> 결제 예정
  const next = nextRelevantDate(service);
  const dd = ddayFromToday(next);
  if (dd >= 0 && dd <= 7) return 'due';

  return 'active';
}

export const STATUS_META: Record<
  ServiceStatus,
  { label: string; color: string; bg: string }
> = {
  active: { label: '이용중', color: '#4E5968', bg: '#F2F4F6' },
  due: { label: '결제 예정', color: '#3182F6', bg: '#E8F1FD' },
  review: { label: '해지 검토', color: '#FF9500', bg: '#FFF4E5' },
  endingSoon: { label: '종료 임박', color: '#F04452', bg: '#FDECEE' },
  ended: { label: '종료', color: '#8B95A1', bg: '#F2F4F6' },
};

/** Total fixed cost charged in the CURRENT calendar month. */
export function thisMonthTotal(services: Service[]): number {
  const t = today();
  const start = startOfMonth(t);
  const end = endOfMonth(t);
  let total = 0;
  for (const s of services) {
    if (computeStatus(s) === 'ended') continue;
    if (s.billingCycle === 'trial') {
      // trial converting this month counts its would-be charge
      const charge = nextRelevantDate(s);
      if (isSameMonth(charge, t) && ddayFromToday(charge) >= 0) total += s.price;
      continue;
    }
    if (s.billingCycle === 'contract') {
      total += s.price;
      continue;
    }
    const next = getNextOccurrence(parseDate(s.firstPaymentDate), s.billingCycle);
    if (isWithinInterval(next, { start, end })) {
      total += s.price;
    } else if (s.billingCycle === 'monthly') {
      // monthly always contributes once a month even if the day already passed
      total += s.price;
    } else if (s.billingCycle === 'yearly' && isSameMonth(next, t)) {
      total += s.price;
    }
  }
  return total;
}

/** Services with a charge due within the current week (count + amount). */
export function thisWeekDue(services: Service[]): { count: number; amount: number } {
  const t = today();
  const start = startOfWeek(t, { weekStartsOn: 1 });
  const end = endOfWeek(t, { weekStartsOn: 1 });
  let count = 0;
  let amount = 0;
  for (const s of services) {
    if (computeStatus(s) === 'ended') continue;
    const date = nextRelevantDate(s);
    if (isWithinInterval(date, { start, end }) && ddayFromToday(date) >= 0) {
      count += 1;
      amount += s.price;
    }
  }
  return { count, amount };
}

/** Count of services that need a cancellation review. */
export function reviewNeeded(services: Service[]): Service[] {
  return services.filter((s) => {
    const st = computeStatus(s);
    return st === 'review' || (s.billingCycle === 'trial' && st === 'endingSoon');
  });
}

/** Potential monthly savings if all flagged / converting-trial services are cancelled. */
export function potentialSavings(services: Service[]): number {
  return reviewNeeded(services).reduce((sum, s) => sum + monthlyEquivalent(s), 0);
}

/**
 * Build the "오늘 확인해요" feed. A service surfaces when its computed D-day is
 * within its reminder window, or when it's a trial about to convert, or when
 * it's been flagged for review.
 */
export function buildActions(services: Service[]): ActionItem[] {
  const items: ActionItem[] = [];

  for (const s of services) {
    if (computeStatus(s) === 'ended') continue;

    // Trial ending / converting
    if (s.billingCycle === 'trial') {
      const charge = nextRelevantDate(s);
      const d = ddayFromToday(charge);
      if (d >= 0 && d <= Math.max(s.reminder, 3)) {
        items.push({
          id: `${s.id}-trial`,
          service: s,
          type: 'trialEnding',
          dday: d,
          amount: s.price,
          title:
            d === 0
              ? `무료체험 종료 D-DAY — ${s.name}`
              : `무료체험 종료 D-${d} — ${s.name}`,
          description:
            d === 0
              ? `오늘 해지하지 않으면 ${s.price.toLocaleString('ko-KR')}원이 결제됩니다.`
              : `오늘 해지하지 않으면 ${s.price.toLocaleString('ko-KR')}원이 결제됩니다.`,
        });
        continue;
      }
    }

    // Flagged for review
    if (s.flaggedForReview) {
      const next = nextRelevantDate(s);
      items.push({
        id: `${s.id}-review`,
        service: s,
        type: 'reviewFlagged',
        dday: ddayFromToday(next),
        amount: s.price,
        title: `해지 검토 중 — ${s.name}`,
        description: `해지하면 매월 ${monthlyEquivalent(s).toLocaleString('ko-KR', { maximumFractionDigits: 0 })}원을 아낄 수 있어요.`,
      });
      continue;
    }

    // Upcoming charge within reminder window
    if (s.billingCycle === 'monthly' || s.billingCycle === 'yearly') {
      const next = nextRelevantDate(s);
      // Only suppress THIS specific occurrence — once the cycle rolls over
      // to a new charge date, keepConfirmedFor no longer matches and the
      // action resurfaces.
      if (s.keepConfirmedFor === toISO(next)) continue;
      const d = ddayFromToday(next);
      if (d >= 0 && d <= s.reminder) {
        items.push({
          id: `${s.id}-charge`,
          service: s,
          type: 'upcomingCharge',
          dday: d,
          amount: s.price,
          title:
            d === 0
              ? `오늘 ${s.name} ${s.price.toLocaleString('ko-KR')}원 결제 예정입니다.`
              : `${d}일 후 ${s.name} ${s.price.toLocaleString('ko-KR')}원 결제 예정입니다.`,
          description: '계속 이용하시겠습니까?',
        });
      }
    }

    // Contract ending soon
    if (s.endDate) {
      const end = parseDate(s.endDate);
      const d = ddayFromToday(end);
      if (d >= 0 && d <= s.reminder) {
        items.push({
          id: `${s.id}-end`,
          service: s,
          type: 'endingSoon',
          dday: d,
          amount: s.price,
          title: `${s.name} 종료 D-${d === 0 ? 'DAY' : d}`,
          description: '재계약 또는 해지 여부를 확인해 보세요.',
        });
      }
    }
  }

  // Soonest first
  return items.sort((a, b) => a.dday - b.dday);
}

/**
 * Compute all charge/trial/end events within a given month for the calendar.
 */
export function eventsForMonth(services: Service[], month: Date): CalendarEvent[] {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  const events: CalendarEvent[] = [];

  for (const s of services) {
    if (computeStatus(s) === 'ended' && !s.endDate) continue;

    if (s.billingCycle === 'trial') {
      const charge = nextRelevantDate(s);
      if (isWithinInterval(charge, { start, end })) {
        events.push({ date: toISODate(charge), service: s, amount: s.price, kind: 'trialEnd' });
      }
      continue;
    }

    if (s.billingCycle === 'contract') {
      const first = parseDate(s.firstPaymentDate);
      if (isWithinInterval(first, { start, end })) {
        events.push({ date: toISODate(first), service: s, amount: s.price, kind: 'charge' });
      }
      if (s.endDate) {
        const e = parseDate(s.endDate);
        if (isWithinInterval(e, { start, end })) {
          events.push({ date: toISODate(e), service: s, amount: 0, kind: 'end' });
        }
      }
      continue;
    }

    // monthly / yearly: find the occurrence landing inside this month
    const occ = getNextOccurrence(parseDate(s.firstPaymentDate), s.billingCycle, start);
    if (isWithinInterval(occ, { start, end })) {
      events.push({ date: toISODate(occ), service: s, amount: s.price, kind: 'charge' });
    }
  }

  return events;
}

/**
 * The accent color for a calendar-day marker: reuses the same status
 * vocabulary as StatusPill (이용중/결제 예정/해지 검토/종료 임박/종료) so a
 * date's urgency reads at a glance instead of every dot looking identical.
 * "end" events are always shown muted — they're informational, not a charge.
 */
export function eventAccentColor(e: CalendarEvent): string {
  if (e.kind === 'end') return STATUS_META.ended.color;
  return STATUS_META[computeStatus(e.service)].color;
}

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
