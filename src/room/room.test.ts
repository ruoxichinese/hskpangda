import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { LevelProg } from '../store/ProgressStore';
import { mergeSnapshots, type Snapshot } from '../lib/sync';
import { computeEarned, emptyRoom, mergeRoom, newItems, type RoomState } from './bamboo';
import { buy, canBuy, place, wear } from './roomActions';
import { CORE_ITEMS } from './catalog';
import { ACC_SLOTS, ITEMS, NAMES, SLOTS, inSeason } from './names';
import { REWARDS } from './rewards';
import { ACCESSORIES, ART, SCENES } from './art';

const lv = (p: Partial<LevelProg>): LevelProg => ({ lessons: {}, homework: {}, known: [], wrong: {}, games: {}, review: {}, exams: {}, ...p });
const hw = (best: number) => ({ best, passed: best >= 60, attempts: 1, history: [best] });
const exam = (passed: boolean) => ({ best: passed ? 200 : 100, attempts: 1, history: [{ at: 1, total: 0, max: 0, sections: {}, answers: {}, passed }] });

const sample = {
  hsk1: lv({
    lessons: { 1: { sections: [], completed: true, gamesPlayed: ['a', 'b', 'c', 'd', 'e'] }, 2: { sections: [], completed: true }, 3: { sections: [] } },
    homework: { 1: hw(100), 2: hw(85), 3: hw(70) },
  }),
  hsk2: lv({ exams: { 'on-tap-01': exam(true), 'thi-thu-01': exam(true), 'on-tap-02': exam(false) } }),
};
const g = { badges: ['streak-3', 'streak-7', 'first-lesson'] };

describe('Măng tre: tính từ tiến độ', () => {
  it('cộng đúng từng nguồn thưởng', () => {
    const e = computeEarned(sample, g);
    expect(e.lessons).toBe(2 * REWARDS.lesson);
    expect(e.homework).toBe(REWARDS.hwPass + REWARDS.hwPerfect + REWARDS.hwPass); // 100, 85 (70 không đạt)
    expect(e.games).toBe(REWARDS.gameCapPerLesson * REWARDS.game); // 5 game nhưng có trần
    expect(e.exams).toBe(REWARDS.reviewExam + REWARDS.mockExam);
    expect(e.streak).toBe(REWARDS.streak[3] + REWARDS.streak[7]);
    expect(e.total).toBe(e.lessons + e.homework + e.games + e.exams + e.streak);
  });
  it('trò Tìm Đồ Vật có trần mỗi ngày', () => {
    const room: RoomState = { ...emptyRoom(), finds: { '2026-12-01': 9, '2026-12-02': 2 } };
    expect(computeEarned({}, { badges: [], room }).find).toBe((REWARDS.findCapPerDay + 2) * REWARDS.find);
  });
});

describe('Mua đồ', () => {
  it('không mua được khi thiếu tiền', () => {
    const r = emptyRoom();
    const c = canBuy(ITEMS.find((i) => i.id === 'bed'), r, 30, {});
    expect(c).toEqual({ ok: false, reason: 'money', missing: 25 });
    expect(buy(r, 'bed', 30, {})).toBeNull();
  });
  it('đồ khoá theo điều kiện', () => {
    expect(canBuy(ITEMS.find((i) => i.id === 'bg-wall'), emptyRoom(), 999, {}).ok).toBe(false);
    expect(canBuy(ITEMS.find((i) => i.id === 'bg-wall'), emptyRoom(), 999, { hsk1: lv({ lessons: { 15: { sections: [], completed: true } } }) }).ok).toBe(true);
  });
  it('mua xong tự đặt vào ô trống; không mua lại', () => {
    const r = buy(emptyRoom(), 'cat', 100, {}, 5)!;
    expect(r.owned).toEqual(['cat']);
    expect(r.placed.floorL).toBe('cat');
    const r2 = buy(r, 'dog', 100, {}, 6)!;
    expect(r2.placed.floorR).toBe('dog');
    expect(buy(r2, 'cat', 100, {})).toBeNull();
    const r3 = buy(r2, 'acc-nonla', 100, {}, 7)!;
    expect(r3.outfit.head).toBe('acc-nonla');
  });
  it('chỉ đặt/mặc đồ đã có và đúng loại ô', () => {
    const r = emptyRoom();
    expect(place(r, 'floorL', 'bed')).toBe(r);
    const own = { ...r, owned: ['bed', 'cup'] };
    expect(place(own, 'floorL', 'cup')).toBe(own);
    expect(place(own, 'floorL', 'bed').placed.floorL).toBe('bed');
    expect(wear(own, 'head', 'acc-nonla')).toBe(own);
  });
  it('chấm đỏ: món đủ tiền hoặc vừa mở khoá, chưa thấy', () => {
    const names = newItems(emptyRoom(), 20, {}, ITEMS).map((i) => i.id);
    expect(names).toContain('cup');
    expect(names).not.toContain('bed');
    expect(newItems({ ...emptyRoom(), seenNew: names }, 20, {}, ITEMS)).toEqual([]);
  });
});

describe('Gộp phòng giữa hai máy', () => {
  const laptop: RoomState = { ...emptyRoom(), owned: ['cat', 'desk'], placed: { floorL: 'desk' }, background: 'bg-study', seenNew: ['cat'], finds: { d1: 2 }, updatedAt: 100 };
  const phone: RoomState = { ...emptyRoom(), owned: ['cat', 'bg-hoian'], placed: { floorR: 'cat' }, background: 'bg-hoian', seenNew: ['cup'], finds: { d1: 4, d2: 1 }, updatedAt: 200 };
  it('owned lấy hợp, cách bày lấy bản mới hơn, finds lấy lớn nhất', () => {
    const m = mergeRoom(laptop, phone)!;
    expect(m.owned.sort()).toEqual(['bg-hoian', 'cat', 'desk']);
    expect(m.placed).toEqual({ floorR: 'cat' });
    expect(m.background).toBe('bg-hoian');
    expect(m.seenNew.sort()).toEqual(['cat', 'cup']);
    expect(m.finds).toEqual({ d1: 4, d2: 1 });
    const r = mergeRoom(phone, laptop)!;
    expect([r.placed, r.background, r.finds]).toEqual([m.placed, m.background, m.finds]);
  });
  it('gộp qua mergeSnapshots (cơ chế đồng bộ progress) – số măng không bị cộng trùng', () => {
    const snap = (room?: RoomState): Snapshot => ({ version: 1, global: { xp: 0, badges: [], streak: { count: 0, last: null }, lastLevel: 'hsk1', lastVisit: null, room }, levels: { hsk1: sample.hsk1 } });
    const m = mergeSnapshots(snap(laptop), snap(phone));
    expect(m.global.room?.owned).toHaveLength(3);
    expect(computeEarned(m.levels, m.global).total).toBe(computeEarned({ hsk1: sample.hsk1 }, { badges: [] }).total + 5 * REWARDS.find); // d1: 4, d2: 1
    expect(mergeSnapshots(snap(undefined), snap(undefined)).global.room).toBeUndefined();
  });
});

describe('Danh mục đồ hợp lệ', () => {
  it('đủ trường, id không trùng, vị trí tồn tại, có hình SVG', () => {
    const ids = new Set<string>();
    const slotTypes = new Set<string>([...SLOTS.map((s) => s.type), ...ACC_SLOTS.map((s) => s.id), 'bg']);
    for (const i of ITEMS) {
      expect(ids.has(i.id), `trùng id ${i.id}`).toBe(false);
      ids.add(i.id);
      for (const k of ['zh', 'pinyin', 'vi'] as const) expect(i[k], `${i.id}.${k}`).toBeTruthy();
      expect(slotTypes.has(i.slot), `${i.id}: vị trí ${i.slot}`).toBe(true);
      expect(['vn', 'cn', 'chung']).toContain(i.theme);
      const art = i.slot === 'bg' ? SCENES[i.id] : i.tab === 'accessory' ? ACCESSORIES[i.id] : ART[i.id];
      expect(art, `${i.id}: thiếu hình SVG`).toBeTruthy();
      if (i.tab === 'accessory') expect(i.price).toBeGreaterThanOrEqual(40);
      if (i.slot === 'bg' && i.id !== 'bg-study') expect(i.price).toBeGreaterThanOrEqual(80);
    }
    expect(ITEMS.filter((i) => i.tab === 'background').length).toBe(5);
    expect(Object.keys(NAMES).sort()).toEqual(CORE_ITEMS.map((i) => i.id).sort()); // catalog.ts và names.ts khớp nhau
  });
  it('mùa lễ', () => {
    expect(inSeason('tet', new Date(2027, 1, 3))).toBe(true);
    expect(inSeason('tet', new Date(2027, 0, 10))).toBe(false);
    expect(inSeason('trungthu', new Date(2026, 8, 25))).toBe(true);
  });
});

describe('Tên đồ qua kiểm tra cấp từ', () => {
  const levelsOrder = ['hsk1', 'hsk2', 'hsk3', 'hsk4'];
  const words = (lvId: string): Set<string> => {
    const p = `src/data/${lvId}/dict-index.json`;
    if (!existsSync(p)) return new Set();
    const d = JSON.parse(readFileSync(p, 'utf8')) as Record<string, { zh: string }[]>;
    return new Set([...(d.vocab ?? []), ...(d.wordlist ?? [])].map((w) => w.zh));
  };
  const sets = levelsOrder.map(words);
  const upTo = (n: number) => new Set(sets.slice(0, n).flatMap((s) => [...s]));
  it('món ghi HSK N: từ có trong từ điển ≤ HSK N; món "từ mở rộng": không có trong HSK 1–3', () => {
    for (const i of ITEMS) {
      if (i.hsk > 0) expect(upTo(i.hsk).has(i.zh), `${i.id} ${i.zh} không thuộc HSK ≤ ${i.hsk}`).toBe(true);
      else expect(upTo(3).has(i.zh), `${i.id} ${i.zh} đã học ở HSK 1–3 → ghi cấp, đừng ghi "mở rộng"`).toBe(false);
    }
  });
});
