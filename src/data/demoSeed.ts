import type { Service } from '../types';
import { addDays, format } from 'date-fns';

function iso(offsetDays: number): string {
  return format(addDays(new Date(), offsetDays), 'yyyy-MM-dd');
}

/**
 * Realistic demo services seeded on first load. Dates are relative to TODAY
 * so 오늘 확인해요 always has real content: at least one charge due soon and
 * one free trial ending in 1-3 days.
 */
export function buildDemoServices(): Service[] {
  const now = new Date().toISOString();
  return [
    // Free trial ending in 2 days -> flagship 오늘 확인해요 item
    {
      id: 'demo-youtube',
      name: 'YouTube Premium',
      category: '구독',
      hasLogo: true,
      iconSlug: 'youtube',
      price: 14900,
      billingCycle: 'trial',
      firstPaymentDate: iso(-28),
      trialEndDate: iso(2),
      autoChargeDate: iso(2),
      reminder: 3,
      memo: '무료체험 중 · 자동결제 예정',
      createdAt: now,
    },
    // Charge due in 3 days -> "계속 이용 / 해지 검토"
    {
      id: 'demo-netflix',
      name: 'Netflix',
      category: '구독',
      hasLogo: true,
      iconSlug: 'netflix',
      price: 17000,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-27),
      reminder: 7,
      createdAt: now,
    },
    // ChatGPT Plus monthly
    {
      id: 'demo-chatgpt',
      name: 'ChatGPT Plus',
      category: '구독',
      hasLogo: false,
      fallbackColor: '#10A37F',
      price: 29000,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-19),
      reminder: 3,
      createdAt: now,
    },
    // Spotify flagged for review
    {
      id: 'demo-spotify',
      name: 'Spotify',
      category: '구독',
      hasLogo: true,
      iconSlug: 'spotify',
      price: 10900,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-12),
      reminder: 3,
      flaggedForReview: true,
      memo: '요즘 잘 안 들어서 고민 중',
      createdAt: now,
    },
    // KT 인터넷 (통신)
    {
      id: 'demo-kt',
      name: 'KT 인터넷',
      category: '통신',
      hasLogo: false,
      fallbackColor: '#E60012',
      price: 33000,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-3),
      reminder: 3,
      createdAt: now,
    },
    // 헬스장 (운동) with cancelable date + end date
    {
      id: 'demo-gym',
      name: '헬스장',
      category: '운동',
      hasLogo: false,
      fallbackColor: '#FF6B35',
      price: 79000,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-8),
      cancelableDate: iso(20),
      reminder: 7,
      memo: '3개월 등록',
      createdAt: now,
    },
    // 실손보험 (보험)
    {
      id: 'demo-insurance',
      name: '실손의료보험',
      category: '보험',
      hasLogo: false,
      fallbackColor: '#0F62FE',
      price: 35000,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-15),
      reminder: 1,
      createdAt: now,
    },
    // 코웨이 렌탈 (yearly-ish via monthly rental)
    {
      id: 'demo-coway',
      name: '코웨이',
      category: '렌탈',
      hasLogo: false,
      fallbackColor: '#00A0E9',
      price: 32900,
      billingCycle: 'monthly',
      firstPaymentDate: iso(-22),
      reminder: 3,
      createdAt: now,
    },
  ];
}
