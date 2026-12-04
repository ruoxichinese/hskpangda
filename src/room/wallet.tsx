/** Phần dùng chung (nằm trong gói tải ban đầu): icon măng, số dư ở thanh trên, hiệu ứng "+măng". Giữ thật gọn. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { lastSyncApplyAt, useProgress } from '../store/ProgressStore';
import { balanceOf, computeEarned, newItems, roomOf } from './bamboo';
import { CORE_ITEMS } from './catalog';

const K = '#2B2730';

/** Củ măng tròn mập, mặt cười nhỏ */
export function BambooIcon({ size = 20, face = true }: { size?: number; face?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <g stroke={K} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M16 3c-2 3-9 12-9 19a9 7 0 0 0 18 0C25 15 18 6 16 3z" fill="#F6D27A" />
        <path d="M7.5 19C11 21 14 24 16 29 18 24 21 21 24.5 19 24 25 20 29 16 29S8 25 7.5 19z" fill="#8CCB6E" />
        <path d="M11 12l5 4 5-4" fill="none" />
      </g>
      {face && <g fill={K}><circle cx="13" cy="20" r="1.3" /><circle cx="19" cy="20" r="1.3" /><path d="M14.5 22.5q1.5 1.2 3 0" stroke={K} strokeWidth="1.2" fill="none" strokeLinecap="round" /></g>}
    </svg>
  );
}

/** Số măng kiếm được, số dư, có đồ mới không */
export function useBamboo() {
  const { all, global } = useProgress();
  return useMemo(() => {
    const room = roomOf(global);
    const earned = computeEarned(all, global);
    const balance = balanceOf(earned.total, room);
    return { earned, balance, room, hasNew: newItems(room, balance, all, CORE_ITEMS).length > 0 };
  }, [all, global]);
}

export const RedDot = () => <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-bad" aria-label="Có đồ mới" />;

export function WalletChip() {
  const { balance, hasNew } = useBamboo();
  return (
    <NavLink to="/phong" id="bamboo-wallet" className="chip relative whitespace-nowrap" aria-label={`${Math.max(0, balance)} măng tre. Mở Phòng Của Pàngdá`} title="Măng tre – vào Phòng Của Pàngdá">
      <BambooIcon size={18} /> {Math.max(0, balance)}
      {hasNew && <RedDot />}
      <BambooFx />
    </NavLink>
  );
}

/** Vài củ măng bay vào ví + "+20" khi vừa kiếm được (không chạy khi số tăng do đồng bộ) */
function BambooFx() {
  const { all, global } = useProgress();
  const total = useMemo(() => computeEarned(all, global).total, [all, global]);
  const prev = useRef(total);
  const [fx, setFx] = useState<{ n: number; k: number } | null>(null);
  useEffect(() => {
    const d = total - prev.current;
    prev.current = total;
    if (d > 0 && Date.now() - lastSyncApplyAt > 2000) setFx({ n: d, k: Date.now() });
  }, [total]);
  useEffect(() => {
    if (!fx) return;
    const t = window.setTimeout(() => setFx(null), 1600);
    return () => window.clearTimeout(t);
  }, [fx]);
  if (!fx) return null;
  return (
    <span key={fx.k} aria-live="polite" className="pointer-events-none absolute right-0 top-full">
      {[0, 1, 2].map((i) => (
        <span key={i} className="bb-fly absolute" style={{ animationDelay: `${i * 0.12}s`, ['--x' as string]: `${-60 - i * 40}px` }}><BambooIcon size={22} face={false} /></span>
      ))}
      <span className="bb-plus absolute right-0 top-1 rounded-full bg-good px-2 text-sm font-extrabold text-white">+{fx.n}</span>
    </span>
  );
}
