import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Wallet,
  CalendarCheck,
  AlertCircle,
  PiggyBank,
  PieChart,
} from 'lucide-react';
import { useServices } from '../hooks/useServices';
import {
  thisMonthTotal,
  thisWeekDue,
  reviewNeeded,
  potentialSavings,
  buildActions,
} from '../utils/service';
import { buildInsights } from '../utils/insights';
import { formatKRW } from '../utils/format';
import ActionCard from '../components/ActionCard';
import ServiceDetailSheet from '../components/ServiceDetailSheet';
import RegisterSheet from '../components/RegisterSheet';
import Logo from '../components/Logo';
import type { Service } from '../types';

export default function HomePage() {
  const { services, getService } = useServices();
  const navigate = useNavigate();
  const [detailId, setDetailId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Service | null>(null);

  const monthTotal = useMemo(() => thisMonthTotal(services), [services]);
  const week = useMemo(() => thisWeekDue(services), [services]);
  const reviews = useMemo(() => reviewNeeded(services), [services]);
  const savings = useMemo(() => potentialSavings(services), [services]);
  const actions = useMemo(() => buildActions(services), [services]);
  const insights = useMemo(() => buildInsights(services), [services]);

  const detailService = detailId ? getService(detailId) ?? null : null;

  const stats = [
    {
      icon: Wallet,
      label: '이번 달 고정비',
      value: formatKRW(monthTotal),
      color: '#3182F6',
    },
    {
      icon: CalendarCheck,
      label: '이번 주 결제 예정',
      value: week.count > 0 ? `${week.count}건 · ${formatKRW(week.amount)}` : '없음',
      color: '#00C471',
    },
    {
      icon: AlertCircle,
      label: '해지 검토 필요',
      value: reviews.length > 0 ? `${reviews.length}건` : '없음',
      color: '#FF9500',
    },
    {
      icon: PiggyBank,
      label: '절약 가능 금액',
      value: savings > 0 ? formatKRW(savings) : '0원',
      color: '#F04452',
    },
  ];

  return (
    <div className="px-5 pb-28 pt-7">
      {/* Hero */}
      <header className="mb-8">
        <h1>
          <Logo size={36} />
        </h1>
        <p className="mt-2 whitespace-pre-line text-[15px] font-medium leading-relaxed text-body">
          {'끝나는 날을 알면,\n새는 돈을 막을 수 있습니다.'}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-caption">
          당신의 모든 구독과 계약, 결제 전에 먼저 알려드립니다.
        </p>
      </header>

      {/* Summary card (2x2) — 페이지가 뭘 보여주는 화면인지 먼저 숫자로 짚어준다 */}
      <section className="mb-8">
        <div className="mb-3 flex items-center gap-2">
          <PieChart size={17} className="text-primary" />
          <h2 className="text-[16px] font-bold text-heading">이번 달 한눈에</h2>
        </div>
        <div className="rounded-[20px] bg-white p-2.5 shadow-card">
          <div className="grid grid-cols-2">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`min-h-[92px] p-[18px] ${i % 2 === 0 ? 'border-r border-line/70' : ''} ${
                  i < 2 ? 'border-b border-line/70' : ''
                }`}
              >
                <div className="mb-2.5 flex items-center gap-2">
                  <s.icon size={15} style={{ color: s.color }} />
                  <span className="text-[12px] font-medium text-caption">{s.label}</span>
                </div>
                <div className="text-[18px] font-bold text-heading">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 오늘 확인해요 — 가장 중요한 기능: 결제 전에 결정하게 만드는 부분 */}
      <section className="mb-8">
        <div className="mb-3.5 flex items-center gap-2">
          <Sparkles size={18} className="text-primary" />
          <h2 className="text-[18px] font-bold text-heading">오늘 확인해요</h2>
          {actions.length > 0 && (
            <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-[12px] font-bold text-white">
              {actions.length}
            </span>
          )}
        </div>

        {actions.length > 0 ? (
          <div className="space-y-3">
            {actions.map((a) => (
              <ActionCard key={a.id} action={a} onOpenDetail={setDetailId} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-[20px] bg-surface-alt px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <CheckCircle2 size={28} className="text-success" />
            </div>
            <p className="text-[16px] font-bold text-heading">오늘은 확인할 결제가 없어요</p>
            <p className="mt-1 text-[14px] text-caption">
              {services.length === 0
                ? '서비스를 등록하면 결제 알림을 챙겨드릴게요.'
                : '다가오는 결제나 해지 검토가 생기면 알려드릴게요.'}
            </p>
            {services.length === 0 && (
              <button
                onClick={() => navigate('/list')}
                className="mt-5 rounded-[20px] bg-primary px-5 py-3 text-[15px] font-semibold text-white active:scale-95 transition"
              >
                서비스 둘러보기
              </button>
            )}
          </div>
        )}
      </section>

      {/* 인사이트 — 요약에 없는, 데이터 기반으로 새로 알려줄 만한 것만 */}
      {insights.length > 0 && (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp size={17} className="text-primary" />
            <h2 className="text-[16px] font-bold text-heading">인사이트</h2>
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
            {insights.map((line, i) => (
              <div
                key={i}
                className="shrink-0 max-w-[80%] rounded-[16px] bg-surface-alt px-4 py-3 text-[14px] font-medium leading-snug text-body"
              >
                {line}
              </div>
            ))}
          </div>
        </section>
      )}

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
        open={!!editing}
        editing={editing}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}
