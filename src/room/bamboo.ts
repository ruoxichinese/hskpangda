/**
 * Măng tre: tính số kiếm được TỪ TIẾN ĐỘ (không lưu số dư) + trạng thái phòng + gộp hai máy.
 * Hàm thuần, không phụ thuộc React → dễ kiểm thử. (Mua/đặt đồ: roomActions.ts – chỉ tải ở trang Phòng)
 */
import type { GlobalProg, LevelProg } from '../store/ProgressStore';
import { DEFAULT_BG, priceOf, type CoreItem } from './catalog';
import { REWARDS, STREAK_MILESTONES } from './rewards';

export interface RoomState {
  owned: string[];
  /** slotId → itemId */
  placed: Record<string, string>;
  /** accSlot → itemId */
  outfit: Record<string, string>;
  background: string;
  /** đồ đã "thấy" (để tắt chấm đỏ) */
  seenNew: string[];
  /** trò Tìm Đồ Vật: ngày → số lần tìm đúng (đã giới hạn) */
  finds?: Record<string, number>;
  /** thời điểm đổi cách bày (placed/outfit/background) gần nhất */
  updatedAt: number;
}

export const emptyRoom = (): RoomState => ({ owned: [], placed: {}, outfit: {}, background: DEFAULT_BG, seenNew: [], finds: {}, updatedAt: 0 });
export const roomOf = (g: Pick<GlobalProg, 'room'>): RoomState => ({ ...emptyRoom(), ...(g.room ?? {}) });

export interface Earned { total: number; lessons: number; homework: number; exams: number; games: number; streak: number; find: number }

export function computeEarned(levels: Record<string, LevelProg | undefined>, global: Pick<GlobalProg, 'badges' | 'room'>): Earned {
  const e: Earned = { total: 0, lessons: 0, homework: 0, exams: 0, games: 0, streak: 0, find: 0 };
  for (const lv of Object.values(levels)) {
    if (!lv) continue;
    for (const l of Object.values(lv.lessons ?? {})) {
      if (l.completed) e.lessons += REWARDS.lesson;
      e.games += Math.min(l.gamesPlayed?.length ?? 0, REWARDS.gameCapPerLesson) * REWARDS.game;
    }
    for (const h of Object.values(lv.homework ?? {})) {
      if ((h.best ?? 0) >= REWARDS.hwPassScore) e.homework += REWARDS.hwPass;
      if ((h.best ?? 0) >= 100) e.homework += REWARDS.hwPerfect;
    }
    for (const [id, x] of Object.entries(lv.exams ?? {})) {
      if (!x.history?.some((h) => h.passed)) continue;
      e.exams += id.startsWith('thi-thu') ? REWARDS.mockExam : REWARDS.reviewExam;
    }
  }
  for (const m of STREAK_MILESTONES) if (global.badges.includes(`streak-${m}`)) e.streak += REWARDS.streak[m];
  for (const n of Object.values(global.room?.finds ?? {})) e.find += Math.min(n, REWARDS.findCapPerDay) * REWARDS.find;
  e.total = e.lessons + e.homework + e.exams + e.games + e.streak + e.find;
  return e;
}

export const spent = (room: RoomState) => room.owned.reduce((s, id) => s + priceOf(id), 0);
/** Số dư (có thể âm nếu hai máy mua khác nhau cùng lúc → hiện 0, không cho mua) */
export const balanceOf = (earned: number, room: RoomState) => earned - spent(room);

/** "khoá:bài" đã học xong chưa */
export function lessonDone(levels: Record<string, LevelProg | undefined>, key: string) {
  const [lv, id] = key.split(':');
  return !!levels[lv]?.lessons?.[Number(id)]?.completed;
}
export const isUnlocked = (item: CoreItem, levels: Record<string, LevelProg | undefined>) =>
  !item.unlock || item.unlock.some((k) => lessonDone(levels, k));

const uniq = <T,>(a: T[]) => Array.from(new Set(a));

/** Gộp phòng hai máy: owned/seenNew lấy hợp; cách bày lấy bản mới hơn; finds lấy lớn nhất mỗi ngày */
export function mergeRoom(a?: RoomState, b?: RoomState): RoomState | undefined {
  if (!a) return b;
  if (!b) return a;
  const x = { ...emptyRoom(), ...a }, y = { ...emptyRoom(), ...b };
  const newer = x.updatedAt >= y.updatedAt ? x : y;
  const finds: Record<string, number> = { ...y.finds };
  for (const [d, n] of Object.entries(x.finds ?? {})) finds[d] = Math.max(n, finds[d] ?? 0);
  return {
    owned: uniq([...x.owned, ...y.owned]),
    seenNew: uniq([...x.seenNew, ...y.seenNew]),
    placed: { ...newer.placed },
    outfit: { ...newer.outfit },
    background: newer.background,
    finds,
    updatedAt: Math.max(x.updatedAt, y.updatedAt),
  };
}

/** Món "mới" để hiện chấm đỏ: chưa có, chưa thấy, đã mở khoá và (vừa mở khoá theo điều kiện hoặc đủ tiền mua) */
export function newItems(room: RoomState, balance: number, levels: Record<string, LevelProg | undefined>, items: CoreItem[]) {
  return items.filter((i) => i.price > 0 && !room.owned.includes(i.id) && !room.seenNew.includes(i.id) && isUnlocked(i, levels) && (!!i.unlock || i.price <= balance));
}
