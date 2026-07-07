import {
  addMonths,
  addYears,
  lastDayOfMonth,
  differenceInCalendarDays,
  parseISO,
  format,
  isValid,
  getDate,
  setDate,
} from 'date-fns';
import type { BillingCycle } from '../types';

/** Today's date, normalized to local midnight. */
export function today(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Parse a yyyy-MM-dd string into a local Date at midnight. */
export function parseDate(iso: string): Date {
  const d = parseISO(iso);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Format a Date to yyyy-MM-dd. */
export function toISO(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Advance an anchor date by `n` months, re-anchoring to the original
 * day-of-month whenever the target month supports it, and clamping to
 * the last day of the month when it doesn't.
 *
 * e.g. 2026-01-31 +1m -> 2026-02-28, +2m -> 2026-03-31.
 */
function addMonthsAnchored(anchor: Date, n: number): Date {
  const anchorDay = getDate(anchor);
  // addMonths already clamps short months, but we re-anchor from the
  // ORIGINAL day so 01-31 -> 03 becomes 03-31, not 03-28.
  const base = addMonths(anchor, n);
  const lastDay = getDate(lastDayOfMonth(base));
  const targetDay = Math.min(anchorDay, lastDay);
  const result = setDate(base, targetDay);
  result.setHours(0, 0, 0, 0);
  return result;
}

function addYearsAnchored(anchor: Date, n: number): Date {
  const anchorDay = getDate(anchor);
  const base = addYears(anchor, n);
  const lastDay = getDate(lastDayOfMonth(base));
  const targetDay = Math.min(anchorDay, lastDay);
  const result = setDate(base, targetDay);
  result.setHours(0, 0, 0, 0);
  return result;
}

/**
 * The next occurrence of a recurring event on/after `from`, computed with
 * real calendar-month arithmetic (never a hardcoded 30/31-day cycle).
 *
 * For 'monthly' / 'yearly' cycles: steps forward from the anchor until the
 * result is >= from. For 'trial' / 'contract': there is no recurrence, so
 * the anchor itself (or its resolved single date) is returned.
 */
export function getNextOccurrence(
  anchorDate: Date,
  cycle: BillingCycle,
  from: Date = today(),
): Date {
  if (!isValid(anchorDate)) return anchorDate;

  if (cycle === 'trial' || cycle === 'contract') {
    return anchorDate;
  }

  const step = cycle === 'yearly' ? addYearsAnchored : addMonthsAnchored;
  let n = 0;
  let occ = step(anchorDate, 0);
  // Fast-forward: estimate how many periods have passed to avoid long loops.
  if (occ < from) {
    const monthsApart =
      (from.getFullYear() - anchorDate.getFullYear()) * 12 +
      (from.getMonth() - anchorDate.getMonth());
    n = cycle === 'yearly' ? Math.max(0, from.getFullYear() - anchorDate.getFullYear()) : Math.max(0, monthsApart);
    occ = step(anchorDate, n);
    // Correct any off-by-one from the estimate.
    let guard = 0;
    while (occ < from && guard < 400) {
      n += 1;
      occ = step(anchorDate, n);
      guard += 1;
    }
    while (n > 0 && step(anchorDate, n - 1) >= from) {
      n -= 1;
      occ = step(anchorDate, n);
    }
  }
  return occ;
}

/** Days from today until `date` (0 = today, negative = past). */
export function ddayFromToday(date: Date): number {
  return differenceInCalendarDays(date, today());
}

/** Human D-day label, e.g. "D-3", "D-DAY", "D+2". */
export function ddayLabel(date: Date): string {
  const d = ddayFromToday(date);
  if (d === 0) return 'D-DAY';
  if (d > 0) return `D-${d}`;
  return `D+${Math.abs(d)}`;
}

/** e.g. 2026-07-06 -> "7월 6일" */
export function formatKoreanShort(date: Date): string {
  return format(date, 'M월 d일');
}

/** e.g. 2026-07-06 -> "2026. 7. 6." */
export function formatKoreanFull(date: Date): string {
  return format(date, 'yyyy. M. d.');
}
