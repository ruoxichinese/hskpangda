/** Mua, bày, mặc đồ — chỉ dùng ở trang Phòng (tải lười). */
import type { LevelProg } from '../store/ProgressStore';
import { isUnlocked, type RoomState } from './bamboo';
import { priceOf } from './catalog';
import { ITEM_BY_ID, SLOTS, type Item } from './names';

export type BuyCheck = { ok: true } | { ok: false; reason: 'owned' | 'locked' | 'money' | 'unknown'; missing?: number };
export function canBuy(item: Item | undefined, room: RoomState, balance: number, levels: Record<string, LevelProg | undefined>): BuyCheck {
  if (!item) return { ok: false, reason: 'unknown' };
  if (item.price === 0 || room.owned.includes(item.id)) return { ok: false, reason: 'owned' };
  if (!isUnlocked(item, levels)) return { ok: false, reason: 'locked' };
  if (balance < item.price) return { ok: false, reason: 'money', missing: item.price - Math.max(0, balance) };
  return { ok: true };
}

/** Mua: trả về phòng mới (đồ tự đặt vào ô trống) hoặc null nếu không mua được */
export function buy(room: RoomState, itemId: string, balance: number, levels: Record<string, LevelProg | undefined>, now = Date.now()): RoomState | null {
  const item = ITEM_BY_ID[itemId];
  if (!canBuy(item, room, balance, levels).ok) return null;
  const r: RoomState = { ...room, owned: [...room.owned, itemId], placed: { ...room.placed }, outfit: { ...room.outfit } };
  let moved = false;
  if (item.slot === 'bg') { r.background = itemId; moved = true; }
  else if (item.tab === 'accessory') {
    if (!r.outfit[item.slot]) { r.outfit[item.slot] = itemId; moved = true; }
  } else {
    const free = SLOTS.find((s) => s.type === item.slot && !r.placed[s.id]);
    if (free) { r.placed[free.id] = itemId; moved = true; }
  }
  if (moved) r.updatedAt = now;
  return r;
}

const ownsOrFree = (r: RoomState, id: string) => r.owned.includes(id) || priceOf(id) === 0;

/** Đặt/cất đồ ở một ô (itemId = null → cất đi) */
export function place(room: RoomState, slotId: string, itemId: string | null, now = Date.now()): RoomState {
  const slot = SLOTS.find((s) => s.id === slotId);
  const placed = { ...room.placed };
  if (!slot) return room;
  if (itemId === null) delete placed[slotId];
  else {
    const it = ITEM_BY_ID[itemId];
    if (!it || it.slot !== slot.type || !ownsOrFree(room, itemId)) return room;
    for (const [k, v] of Object.entries(placed)) if (v === itemId) delete placed[k]; // một món chỉ ở một chỗ
    placed[slotId] = itemId;
  }
  return { ...room, placed, updatedAt: now };
}

export function wear(room: RoomState, accSlot: string, itemId: string | null, now = Date.now()): RoomState {
  const outfit = { ...room.outfit };
  if (itemId === null) delete outfit[accSlot];
  else {
    const it = ITEM_BY_ID[itemId];
    if (!it || it.slot !== accSlot || !room.owned.includes(itemId)) return room;
    outfit[accSlot] = itemId;
  }
  return { ...room, outfit, updatedAt: now };
}

export function setBackground(room: RoomState, id: string, now = Date.now()): RoomState {
  const it = ITEM_BY_ID[id];
  if (!it || it.slot !== 'bg' || !ownsOrFree(room, id)) return room;
  return { ...room, background: id, updatedAt: now };
}

