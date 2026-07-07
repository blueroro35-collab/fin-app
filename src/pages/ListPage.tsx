import { useMemo, useState } from 'react';
import { Search, Inbox } from 'lucide-react';
import { useServices } from '../hooks/useServices';
import { computeStatus, monthlyEquivalent, STATUS_META } from '../utils/service';
import { formatKRW } from '../utils/format';
import type { Category, Service, ServiceStatus } from '../types';
import { CATEGORIES } from '../utils/categories';
import ServiceCard from '../components/ServiceCard';
import ServiceDetailSheet from '../components/ServiceDetailSheet';
import RegisterSheet from '../components/RegisterSheet';
import EmptyState from '../components/EmptyState';

type CategoryFilter = 'all' | Category;
type StatusFilter = 'all' | ServiceStatus;

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'due', label: STATUS_META.due.label },
  { value: 'review', label: STATUS_META.review.label },
  { value: 'endingSoon', label: STATUS_META.endingSoon.label },
  { value: 'active', label: STATUS_META.active.label },
  { value: 'ended', label: STATUS_META.ended.label },
];

export default function ListPage({ onRegister }: { onRegister: () => void }) {
  const { services } = useServices();
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Service | null>(null);

  const { getService } = useServices();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (catFilter !== 'all' && s.category !== catFilter) return false;
      if (statusFilter !== 'all' && computeStatus(s) !== statusFilter) return false;
      if (q && !s.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [services, query, catFilter, statusFilter]);

  const totalMonthly = useMemo(
    () =>
      services
        .filter((s) => computeStatus(s) !== 'ended')
        .reduce((sum, s) => sum + monthlyEquivalent(s), 0),
    [services],
  );

  const detailService = detailId ? getService(detailId) ?? null : null;

  return (
    <div className="px-5 pb-28 pt-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h1 className="text-[22px] font-bold text-heading">서비스 목록</h1>
        <span className="text-[13px] text-caption">{services.length}개</span>
      </div>

      {services.length > 0 && (
        <div className="mb-4 flex items-center justify-between rounded-[16px] bg-heading px-4 py-3.5">
          <span className="text-[14px] font-medium text-white/80">월 환산 총 지출</span>
          <span className="text-[17px] font-bold text-white">{formatKRW(totalMonthly)}</span>
        </div>
      )}

      {/* search */}
      <div className="mb-3 flex items-center gap-2 rounded-[14px] bg-surface px-4 py-3">
        <Search size={18} className="text-caption" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="서비스 검색"
          className="w-full bg-transparent text-[15px] text-heading outline-none placeholder:text-caption"
        />
      </div>

      {/* category filter */}
      <div className="no-scrollbar -mx-5 mb-2.5 flex gap-2 overflow-x-auto px-5">
        <Chip active={catFilter === 'all'} onClick={() => setCatFilter('all')}>
          전체
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c.key} active={catFilter === c.key} onClick={() => setCatFilter(c.key)}>
            {c.label}
          </Chip>
        ))}
      </div>

      {/* status filter */}
      <div className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5">
        {STATUS_FILTERS.map((s) => (
          <Chip
            key={s.value}
            active={statusFilter === s.value}
            onClick={() => setStatusFilter(s.value)}
          >
            {s.label}
          </Chip>
        ))}
      </div>

      {/* list */}
      {services.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="아직 등록된 서비스가 없어요"
          description={'구독·통신·보험 등 정기 지출을\n등록하고 관리해 보세요.'}
          actionLabel="서비스 등록하기"
          onAction={onRegister}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="검색 결과가 없어요"
          description="다른 검색어나 필터를 사용해 보세요."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((s) => (
            <ServiceCard key={s.id} service={s} onClick={() => setDetailId(s.id)} />
          ))}
        </div>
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
      <RegisterSheet open={!!editing} editing={editing} onClose={() => setEditing(null)} />
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
        active ? 'bg-primary text-white' : 'bg-surface text-body'
      }`}
    >
      {children}
    </button>
  );
}
