/** Căn phòng (tỉ lệ cố định 4:3, co giãn theo bề ngang) + gấu Pàngdá có hoạt cảnh nhỏ. */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { PandaBase, PandaCelebrate, PandaEat, PandaWave } from '../components/panda/PandaMascot';
import { ITEM_BY_ID, SLOTS, type Slot } from './names';
import './room.css';
import { ART, NightSky, OutfitLayer, SCENES, WINDOWS } from './art';
import { G, GlowDef, GOLD, K, RED } from './art/common';
import type { RoomState } from './bamboo';

/** Cảnh ngoài cửa sổ (ô 120×90) – dùng cho phòng và ảnh xem trước */
export function SceneView({ bg, night }: { bg: string; night?: boolean }) {
  const sc = SCENES[bg] ?? SCENES['bg-study'];
  return (
    <g>
      <sc.Body n={night} />
      {night && !sc.ownSky && <NightSky />}
    </g>
  );
}

/** Cửa sổ = cảnh (cắt theo ô cửa) + khung. Ô 100×100. */
export function WindowView({ id, bg, night }: { id?: string; bg: string; night?: boolean }) {
  const w = WINDOWS[id && WINDOWS[id] ? id : 'window-default'];
  const [x, y, bw, bh] = w.box;
  const sc = Math.max(bw / 120, bh / 90);
  const cid = `win-${(id ?? 'd').replace(/\W/g, '')}-${bg}-${night ? 'n' : 'd'}`;
  return (
    <g>
      <defs><clipPath id={cid}>{w.clip}</clipPath></defs>
      <g clipPath={`url(#${cid})`}>
        <g transform={`translate(${x + (bw - 120 * sc) / 2} ${y + (bh - 90 * sc) / 2}) scale(${sc})`}><SceneView bg={bg} night={night} /></g>
      </g>
      <w.Frame n={night} />
    </g>
  );
}

const at = (s: Slot) => `translate(${s.x} ${s.y}) scale(${s.s / 100})`;

export type PandaAct = 'idle' | 'blink' | 'sway' | 'eat' | 'yawn' | 'wave' | 'jump';
const IDLE: PandaAct[] = ['blink', 'blink', 'sway', 'eat', 'yawn'];
const DUR: Record<PandaAct, number> = { idle: 0, blink: 220, sway: 2400, eat: 3000, yawn: 1600, wave: 1800, jump: 1800 };

/** Gấu trong phòng: mỗi vài giây chọn ngẫu nhiên chớp mắt / lắc lư / ăn măng / ngáp */
export function useRoomPanda(paused: boolean) {
  const [act, setAct] = useState<PandaAct>('idle');
  const timer = useRef<number>();
  const cur = useRef<PandaAct>('idle');
  const play = useCallback((a: PandaAct) => {
    window.clearTimeout(timer.current);
    cur.current = a;
    setAct(a);
    timer.current = window.setTimeout(() => { cur.current = 'idle'; setAct('idle'); }, DUR[a]);
  }, []);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden && cur.current === 'idle') play(IDLE[Math.floor(Math.random() * IDLE.length)]);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, play]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { act, play };
}

function RoomPanda({ act, outfit, stage }: { act: PandaAct; outfit: Record<string, string>; stage: number }) {
  const wear = Object.keys(outfit).length ? <OutfitLayer outfit={outfit} /> : null;
  const st = outfit.head || outfit.face ? 0 : stage;
  const body =
    act === 'eat' ? <PandaEat stage={st} wear={wear} />
    : act === 'wave' ? <PandaWave stage={st} wear={wear} />
    : act === 'jump' ? <PandaCelebrate stage={st} wear={wear} />
    : act === 'blink' ? <PandaBase stage={st} wear={wear} eyes="closed" />
    : act === 'yawn' ? <PandaBase stage={st} wear={wear} eyes="closed" mouth="open" />
    : <PandaBase stage={st} wear={wear} bodyClass={act === 'sway' ? 'room-sway' : undefined} />;
  return <>{body}</>;
}

/** Khung bằng khen ở góc tường (tự hiện theo thành tích) */
function Plaque({ count }: { count: number }) {
  return (
    <G w={2.5}>
      <rect x="0" y="0" width="34" height="40" rx="4" fill="#C98B4F" />
      <rect x="5" y="5" width="24" height="30" rx="2" fill="#FFF6E6" />
      <circle cx="17" cy="17" r="7" fill={GOLD} />
      <path d="M13 23l-3 9 7-3 7 3-3-9" fill={RED} />
      <text x="17" y="20.5" textAnchor="middle" fontSize="9" fontWeight="800" fill={K} stroke="none">{count}</text>
    </G>
  );
}

export interface SceneProps {
  room: RoomState;
  night: boolean;
  act: PandaAct;
  stage: number;
  plaques: number;
  /** ô đang chọn (viền nổi) */
  activeSlot?: string | null;
  hideEmpty?: boolean;
  onItem(slotId: string, itemId: string): void;
  onEmpty(slotId: string): void;
  onPanda(): void;
  onPlaque(): void;
}

export function RoomScene({ room, night, act, stage, plaques, activeSlot, hideEmpty, onItem, onEmpty, onPanda, onPlaque }: SceneProps) {
  const sc = SCENES[room.background] ?? SCENES['bg-study'];
  const wall = sc.wall[night ? 1 : 0];
  const item = (slot: Slot): ReactNode => {
    const id = room.placed[slot.id];
    const A = id && ITEM_BY_ID[id] ? ART[id] : undefined;
    const active = activeSlot === slot.id;
    if (slot.type === 'window') return null; // vẽ riêng
    if (!A) {
      if (hideEmpty) return null;
      const cx = slot.x + slot.s / 2, cy = slot.type === 'rug' ? 254 : slot.type === 'ceiling' ? 14 : slot.y + slot.s * (slot.type === 'floor' || slot.type === 'shelf' ? 0.8 : 0.5);
      return (
        <g key={slot.id} role="button" tabIndex={0} aria-label={`Ô trống: ${slot.name}. Chạm để đặt đồ`} className="room-hit" onClick={() => onEmpty(slot.id)} onKeyDown={(e) => e.key === 'Enter' && onEmpty(slot.id)}>
          <circle cx={cx} cy={cy} r="11" fill={night ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.55)'} stroke={active ? 'rgb(var(--c-primary))' : '#9A93A1'} strokeWidth="2" strokeDasharray="4 3" />
          <path d={`M${cx - 5} ${cy}h10M${cx} ${cy - 5}v10`} stroke="#9A93A1" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    }
    const it = ITEM_BY_ID[id];
    return (
      <g key={slot.id} role="button" tabIndex={0} aria-label={`${it.zh} – ${it.vi}`} className="room-hit" onClick={() => onItem(slot.id, id)} onKeyDown={(e) => e.key === 'Enter' && onItem(slot.id, id)}>
        <g transform={at(slot)}>
          {slot.type === 'rug' ? <rect x="0" y="8" width="100" height="44" fill="transparent" /> : <rect width="100" height="100" fill="transparent" />}
          <A n={night} />
        </g>
        {active && <rect x={slot.x - 2} y={slot.y - 2} width={slot.s + 4} height={slot.type === 'rug' ? 100 : slot.s + 4} rx="8" fill="none" stroke="rgb(var(--c-primary))" strokeWidth="2.5" strokeDasharray="6 4" />}
      </g>
    );
  };
  const win = SLOTS.find((s) => s.id === 'window')!;
  const winItem = room.placed.window;
  const slots = (types: string[]) => SLOTS.filter((s) => types.includes(s.type)).map(item);
  return (
    <svg viewBox="0 0 400 300" className="block h-auto w-full select-none" role="group" aria-label="Phòng Của Pàngdá" style={{ aspectRatio: '4 / 3' }}>
      {night && <GlowDef />}
      {/* tường + sàn */}
      <rect width="400" height="300" fill={wall} />
      <path d="M0 26h400" stroke={night ? '#6A5E80' : '#F3D9BF'} strokeWidth="3" />
      <rect y="205" width="400" height="95" fill={night ? '#7A5A48' : '#E9B887'} />
      <path d="M0 230h400M0 262h400M60 205v25M180 205v25M300 205v25M120 230v32M240 230v32M360 230v32" stroke={night ? '#6A4C3C' : '#D69F6E'} strokeWidth="2" />
      <rect y="198" width="400" height="9" fill={night ? '#8F7AA0' : '#FFF6E6'} stroke={K} strokeWidth="2.5" />
      {/* cửa sổ */}
      <g role="button" tabIndex={0} className="room-hit" aria-label={winItem ? `${ITEM_BY_ID[winItem]?.zh} – ${ITEM_BY_ID[winItem]?.vi}` : 'Cửa sổ. Chạm để đổi kiểu cửa sổ'}
        onClick={() => (winItem ? onItem('window', winItem) : onEmpty('window'))} onKeyDown={(e) => e.key === 'Enter' && (winItem ? onItem('window', winItem) : onEmpty('window'))}>
        <g transform={at(win)}><WindowView id={winItem} bg={room.background} night={night} /></g>
        {activeSlot === 'window' && <rect x={win.x - 2} y={win.y - 2} width={win.s + 4} height={win.s * 0.9} rx="8" fill="none" stroke="rgb(var(--c-primary))" strokeWidth="2.5" strokeDasharray="6 4" />}
      </g>
      {plaques > 0 && <g transform="translate(8 34)" role="button" tabIndex={0} aria-label={`Khung bằng khen: ${plaques} thành tích`} className="room-hit" onClick={onPlaque} onKeyDown={(e) => e.key === 'Enter' && onPlaque()}><Plaque count={plaques} /></g>}
      {slots(['wall', 'ceiling'])}
      {/* kệ treo tường */}
      <G w={2.5}><rect x="276" y="166" width="114" height="9" rx="3" fill="#C98B4F" /><path d="M290 175l8 10M376 175l-8 10" /></G>
      {slots(['shelf', 'rug', 'floor'])}
      {/* gấu */}
      <svg x="137" y="176" width="125" height="100" viewBox="-14 24 268 214" overflow="visible" role="button" tabIndex={0} aria-label="Pàngdá – chạm để chào" className="room-hit" onClick={onPanda} onKeyDown={(e) => e.key === 'Enter' && onPanda()}>
        <ellipse cx="120" cy="226" rx="92" ry="10" fill="rgba(0,0,0,.12)" />
        <RoomPanda act={act} outfit={room.outfit} stage={stage} />
      </svg>
    </svg>
  );
}
