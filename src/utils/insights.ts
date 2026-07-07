import type { Service } from '../types';
import {
  reviewNeeded,
  potentialSavings,
  buildActions,
} from './service';
import { formatKRW } from './format';

/**
 * Rule-based auto insights (NOT an LLM call) computed live from stored data.
 * Returns a list of short Korean sentences ordered by usefulness.
 *
 * Deliberately does NOT restate 이번 달 고정비 — that number already has a
 * prominent spot in the summary card, so repeating it here would just be
 * the same fact said twice. Insights should only surface what the summary
 * card doesn't already say.
 */
export function buildInsights(services: Service[]): string[] {
  const out: string[] = [];
  if (services.length === 0) return out;

  const actions = buildActions(services);
  const soonestCharge = actions.find((a) => a.type === 'upcomingCharge');
  if (soonestCharge) {
    const d = soonestCharge.dday;
    out.push(
      d === 0
        ? `오늘 ${soonestCharge.service.name}가 결제됩니다.`
        : `${d}일 후 ${soonestCharge.service.name}가 결제됩니다.`,
    );
  }

  const savings = potentialSavings(services);
  if (savings > 0) {
    out.push(
      `오늘 해지하면 앞으로 매월 ${formatKRW(savings)}을 절약할 수 있습니다.`,
    );
  }

  const trialCount = services.filter(
    (s) => s.billingCycle === 'trial',
  ).length;
  if (trialCount > 0) {
    out.push(`무료체험 종료가 ${trialCount}건 남았습니다.`);
  }

  const reviews = reviewNeeded(services).length;
  if (reviews > 0) {
    out.push(`해지 검토가 필요한 서비스가 ${reviews}건 있습니다.`);
  }

  const mostExpensive = [...services]
    .filter((s) => s.billingCycle !== 'contract')
    .sort((a, b) => b.price - a.price)[0];
  if (mostExpensive) {
    out.push(
      `가장 비싼 구독은 ${mostExpensive.name} (${formatKRW(mostExpensive.price)})입니다.`,
    );
  }

  return out;
}
