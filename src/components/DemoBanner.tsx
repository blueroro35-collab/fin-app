import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useServices } from '../hooks/useServices';
import { useToast } from '../hooks/useToast';

export default function DemoBanner() {
  const { demoMode, clearDemoData } = useServices();
  const { showToast } = useToast();
  const [confirm, setConfirm] = useState(false);

  if (!demoMode) return null;

  return (
    <>
      <div className="mx-5 mt-3 flex items-center gap-2 rounded-full bg-primary-light px-3.5 py-2">
        <Sparkles size={15} className="text-primary shrink-0" />
        <span className="flex-1 text-[12.5px] font-medium text-primary">
          데모 데이터를 보고 있어요
        </span>
        <button
          onClick={() => setConfirm(true)}
          className="rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-primary active:scale-95 transition"
        >
          초기화하고 시작하기
        </button>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-black/40" onClick={() => setConfirm(false)} />
          <div className="animate-scale-in relative w-full max-w-[320px] rounded-[20px] bg-white p-6 text-center shadow-card-hover">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface">
              <X size={22} className="text-body" />
            </div>
            <h3 className="text-[17px] font-bold text-heading">데모 데이터를 지울까요?</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-caption">
              샘플 서비스를 모두 삭제하고
              <br />
              빈 화면에서 시작합니다.
            </p>
            <div className="mt-6 flex gap-2.5">
              <button
                onClick={() => setConfirm(false)}
                className="flex-1 rounded-[20px] bg-surface py-3 text-[15px] font-bold text-body active:scale-95 transition"
              >
                취소
              </button>
              <button
                onClick={() => {
                  clearDemoData();
                  setConfirm(false);
                  showToast('초기화했어요. 새로 시작해 보세요.', 'info');
                }}
                className="flex-1 rounded-[20px] bg-primary py-3 text-[15px] font-bold text-white active:scale-95 transition"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
