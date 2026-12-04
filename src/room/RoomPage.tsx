/** Trang /phong — "Phòng Của Pàngdá": phòng, cửa hàng, thẻ chữ Hán, trò Tìm Đồ Vật, bằng khen. (tải lười theo route) */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { PandaBase } from '../components/panda/PandaMascot';
import { getLevel, levels } from '../lib/data';
import { cls, shuffle, todayStr } from '../lib/util';
import { BADGES, useProgress, type LevelProg } from '../store/ProgressStore';
import { useTheme } from '../theme/ThemeProvider';
import { ACCESSORIES, ART } from './art';
import { GlowDef } from './art/common';
import { newItems, type RoomState } from './bamboo';
import { buy, canBuy, place, setBackground, wear } from './roomActions';
import type { Tab } from './catalog';
import { ACC_SLOTS, inSeason, ITEM_BY_ID, ITEMS, SEASON_NAME, SLOTS, type Item } from './names';
import { REWARDS } from './rewards';
import { RoomScene, SceneView, useRoomPanda, WindowView } from './RoomScene';
import { BambooIcon, useBamboo } from './wallet';

const TABS: { id: Tab; label: string }[] = [
  { id: 'furniture', label: 'Nội Thất' },
  { id: 'accessory', label: 'Phụ Kiện' },
  { id: 'background', label: 'Phông Nền' },
  { id: 'season', label: 'Theo Mùa' },
];
const FILTERS = [['all', 'Tất Cả'], ['vn', '🇻🇳 Việt Nam'], ['cn', '🇨🇳 Trung Quốc']] as const;
const hskLabel = (i: Item) => (i.hsk ? `HSK ${i.hsk}` : 'Từ mở rộng');

/** Ảnh xem trước: dùng lại đúng component SVG, thu nhỏ */
export function ItemPreview({ item, night, size = 72 }: { item: Item; night?: boolean; size?: number }) {
  let body: ReactNode, vb = '0 0 100 100';
  if (item.slot === 'bg') { body = <SceneView bg={item.id} night={night} />; vb = '0 0 120 90'; }
  else if (item.tab === 'accessory') {
    const A = ACCESSORIES[item.id];
    body = <PandaBase stage={0} wear={<A />} />;
    vb = '-14 0 268 238';
  } else if (item.slot === 'window') body = <WindowView id={item.id} bg="bg-study" night={night} />;
  else {
    const A = ART[item.id];
    body = <A n={night} />;
    if (item.slot === 'rug') vb = '0 0 100 56';
  }
  return <svg viewBox={vb} width={size} height={size} className="shrink-0" aria-hidden overflow="visible">{night && <GlowDef />}{body}</svg>;
}

/** Thành tích hiện trên khung bằng khen (không mua được) */
function useAchievements(all: Record<string, LevelProg>, badges: string[]) {
  return useMemo(() => {
    const out: { id: string; emoji: string; name: string }[] = [];
    for (const l of levels) {
      if (!l.available || !/^hsk\d$/.test(l.id)) continue;
      const done = Object.values(all[l.id]?.lessons ?? {}).filter((x) => x.completed).length;
      if (done >= l.lessonCount) out.push({ id: `${l.id}-done`, emoji: '🎓', name: `Hoàn Thành ${l.name.split('–')[0].trim()}` });
    }
    const mock = Object.values(all).some((lv) => Object.entries(lv.exams ?? {}).some(([k, e]) => k.startsWith('thi-thu') && e.history.some((h) => h.passed)));
    if (mock) out.push({ id: 'mock', emoji: '📜', name: 'Đạt Đề Thi Thử' });
    for (const b of ['streak-7', 'streak-30', 'words-100', 'perfect-hw', 'hw-streak-5']) if (badges.includes(b) && BADGES[b]) out.push({ id: b, emoji: BADGES[b].emoji, name: BADGES[b].name });
    return out;
  }, [all, badges]);
}

type Panel =
  | { kind: 'word'; slot: string; item: string }
  | { kind: 'slot'; slot: string }
  | { kind: 'plaque' }
  | { kind: 'confirm'; item: string }
  | null;

export default function RoomPage() {
  const { all, global, updateRoom, settings, setSettings } = useProgress();
  const { mode } = useTheme();
  const night = mode === 'dark';
  const { balance, earned, room } = useBamboo();
  const [tab, setTab] = useState<Tab>('furniture');
  const [filter, setFilter] = useState<'all' | 'vn' | 'cn'>('all');
  const [panel, setPanel] = useState<Panel>(null);
  const [shopOpen, setShopOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [find, setFind] = useState<{ target: string; hint: boolean; result?: 'ok' | 'no' } | null>(null);
  const { act, play } = useRoomPanda(!!find);
  const stage = getLevel(global.lastLevel)?.pandaStage ?? 0;
  const achievements = useAchievements(all, global.badges);

  // đánh dấu "đã thấy" các món mới (tắt chấm đỏ); giữ danh sách để gắn nhãn "Mới" trong lần ghé này
  const freshRef = useRef<Set<string> | null>(null);
  if (freshRef.current === null) freshRef.current = new Set(newItems(room, balance, all, ITEMS).map((i) => i.id));
  useEffect(() => {
    const fresh = [...(freshRef.current ?? [])];
    if (fresh.length) updateRoom((r) => ({ ...(r ?? room), seenNew: Array.from(new Set([...(r?.seenNew ?? []), ...fresh])) }));
    document.title = 'Phòng Của Pàngdá · Pàngdá HSK';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const save = (fn: (r: RoomState) => RoomState) => updateRoom((r) => fn({ ...room, ...(r ?? {}) }));

  const doBuy = (id: string) => {
    const next = buy(room, id, balance, all);
    setPanel(null);
    if (!next) return;
    save(() => next);
    setShopOpen(false); // điện thoại: đóng ngăn kéo để thấy gấu nhảy vui
    play('jump');
    const it = ITEM_BY_ID[id];
    const placed = next.updatedAt !== room.updatedAt;
    setToast(`Đã mua ${it.vi.split(' (')[0]}! ${placed ? 'Pàngdá đã bày vào phòng.' : 'Chạm vào ô trong phòng để bày.'}`);
  };

  // ===== Trò Tìm Đồ Vật =====
  const placedIds = Object.values(room.placed).filter((id) => ITEM_BY_ID[id]);
  const findsToday = room.finds?.[todayStr()] ?? 0;
  const startFind = (prev?: string) => {
    const zhs = Array.from(new Set(placedIds.map((id) => ITEM_BY_ID[id].zh)));
    const pick = shuffle(zhs.filter((z) => z !== prev))[0] ?? zhs[0];
    setPanel(null);
    setShopOpen(false);
    setFind({ target: pick, hint: false });
  };
  const onFindTap = (itemId: string) => {
    if (!find || find.result) return;
    if (ITEM_BY_ID[itemId]?.zh === find.target) {
      play('jump');
      const d = todayStr();
      save((r) => ({ ...r, finds: { ...r.finds, [d]: (r.finds?.[d] ?? 0) + 1 } }));
      setFind({ ...find, result: 'ok' });
    } else setFind({ ...find, result: 'no' });
  };

  const onItem = (slot: string, item: string) => (find ? onFindTap(item) : setPanel({ kind: 'word', slot, item }));
  const onEmpty = (slot: string) => !find && setPanel({ kind: 'slot', slot });

  const shown = ITEMS.filter((i) => i.tab === tab && (filter === 'all' || i.theme === filter));

  const shop = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-bold">🛍️ Cửa Hàng</h2>
        <span className="chip !cursor-default"><BambooIcon size={18} /> {Math.max(0, balance)}</span>
      </div>
      <div role="tablist" aria-label="Loại đồ" className="mt-3 grid grid-cols-4 gap-1">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={cls('chip !justify-center !px-1 text-xs sm:text-sm', tab === t.id && 'chip-on')} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1" role="radiogroup" aria-label="Lọc theo văn hoá">
        {FILTERS.map(([id, l]) => (
          <button key={id} role="radio" aria-checked={filter === id} className={cls('chip !min-h-[34px] !py-1 text-xs', filter === id && 'chip-on')} onClick={() => setFilter(id)}>{l}</button>
        ))}
      </div>
      {tab === 'season' && (
        <p className="mt-2 text-xs text-muted">Tết Nguyên Đán và Trung Thu là hai dịp chung của Việt Nam và Trung Quốc. Ngoài mùa vẫn mua được.</p>
      )}
      <ul className="mt-3 grid flex-1 grid-cols-2 content-start gap-2 overflow-y-auto pb-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {shown.map((i) => <ShopCard key={i.id} item={i} room={room} balance={balance} all={all} night={night} fresh={freshRef.current?.has(i.id)}
          onBuy={() => setPanel({ kind: 'confirm', item: i.id })}
          onUse={() => {
            if (i.slot === 'bg') save((r) => setBackground(r, i.id));
            else if (i.tab === 'accessory') save((r) => wear(r, i.slot, r.outfit[i.slot] === i.id ? null : i.id));
            else {
              const free = SLOTS.find((s) => s.type === i.slot && !room.placed[s.id]) ?? SLOTS.find((s) => s.type === i.slot)!;
              save((r) => place(r, free.id, i.id));
              setShopOpen(false);
            }
          }} />)}
        {!shown.length && <li className="col-span-full py-6 text-center text-sm text-muted">Chưa có món nào ở mục này.</li>}
      </ul>
    </div>
  );

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-3xl font-extrabold">Phòng Của Pàngdá <span className="font-hanfun text-2xl text-accent" lang="zh-CN">胖达的房间</span></h1>
          <p className="text-sm text-muted">Học bài để nhận măng tre <span lang="zh-CN">竹笋 zhúsǔn</span>, rồi trang trí phòng cho Pàngdá. Chạm vào đồ vật để ôn từ.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost !min-h-[40px] !px-4 !py-1.5 text-sm" disabled={placedIds.length < 2} title={placedIds.length < 2 ? 'Cần bày ít nhất 2 món' : undefined} onClick={() => (find ? setFind(null) : startFind())}>
            {find ? '✖ Thoát Trò Chơi' : '🔎 Tìm Đồ Vật'}
          </button>
          <button className="btn-primary !min-h-[40px] !px-4 !py-1.5 !text-base lg:hidden" onClick={() => setShopOpen(true)}>🛍️ Cửa Hàng</button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-3">
          {find && (
            <div className="pop flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-outline bg-card/95 px-3 py-2 text-center" aria-live="polite">
              {!find.result && <>
                <span className="text-sm font-semibold">Chạm vào:</span>
                <span className="font-han text-2xl font-bold" lang="zh-CN">{find.target}</span>
                {find.hint
                  ? <span className="text-sm text-muted">{ITEMS.find((i) => i.zh === find.target)?.pinyin}</span>
                  : <button className="chip !min-h-[32px] !py-0.5 text-xs" onClick={() => setFind({ ...find, hint: true })}>Gợi Ý Pinyin</button>}
              </>}
              {find.result === 'ok' && <>
                <span className="font-bold text-good">Đúng rồi! 🎉 {findsToday <= REWARDS.findCapPerDay ? `+${REWARDS.find}` : '(hết lượt thưởng hôm nay)'}</span>
                <button className="chip !min-h-[32px] !py-0.5 text-xs" onClick={() => startFind(find.target)}>Câu Tiếp</button>
              </>}
              {find.result === 'no' && <>
                <span className="font-bold text-bad">Chưa đúng, thử lại nhé!</span>
                <button className="chip !min-h-[32px] !py-0.5 text-xs" onClick={() => setFind({ ...find, result: undefined })}>Thử Lại</button>
              </>}
            </div>
          )}
          <div className="sticker relative overflow-hidden rounded-card">
            <RoomScene room={room} night={night} act={act} stage={stage} plaques={achievements.length}
              activeSlot={panel && 'slot' in panel ? panel.slot : null} hideEmpty={!!find}
              onItem={onItem} onEmpty={onEmpty} onPlaque={() => setPanel({ kind: 'plaque' })}
              onPanda={() => play(Math.random() < 0.5 ? 'wave' : 'jump')} />
            {toast && <div role="status" className="pop pointer-events-none absolute inset-x-4 bottom-3 rounded-2xl border-2 border-outline bg-card px-3 py-2 text-center text-sm font-semibold">{toast}</div>}
          </div>
          {find && <p className="text-center text-xs text-muted">Thưởng {REWARDS.find} măng mỗi lần đúng · tối đa {REWARDS.findCapPerDay} lần/ngày · hôm nay: {Math.min(findsToday, REWARDS.findCapPerDay)}/{REWARDS.findCapPerDay}</p>}

          <Earnings earned={earned} balance={balance} />
          <label className="card flex cursor-pointer items-center gap-3 !py-3">
            <input type="checkbox" className="h-5 w-5 accent-[rgb(var(--c-primary))]" checked={!!settings.wearOutfit} onChange={(e) => setSettings({ wearOutfit: e.target.checked })} />
            <span className="text-sm font-semibold">Pàngdá Mặc Đồ Của Tôi Trên Toàn Website <span className="block text-xs font-normal text-muted">Phụ kiện bạn chọn cho Pàngdá sẽ hiện ở mọi trang.</span></span>
          </label>
        </div>

        {/* Cửa hàng: cột phải trên máy tính, ngăn kéo trượt từ dưới lên trên điện thoại */}
        <aside className="card hidden h-[min(78vh,720px)] lg:block" aria-label="Cửa hàng">{shop}</aside>
        <div className={cls('fixed inset-0 z-50 lg:hidden', !shopOpen && 'pointer-events-none')} aria-hidden={!shopOpen}>
          <div className={cls('absolute inset-0 bg-black/40 transition-opacity', shopOpen ? 'opacity-100' : 'opacity-0')} onClick={() => setShopOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label="Cửa hàng" className={cls('room-drawer absolute inset-x-0 bottom-0 h-[72vh] rounded-t-3xl border-t-[2.5px] border-outline bg-card px-4 pb-4 pt-2', shopOpen ? 'translate-y-0' : 'translate-y-full')}>
            <button className="mx-auto mb-2 block h-1.5 w-12 rounded-full bg-line" aria-label="Đóng cửa hàng" onClick={() => setShopOpen(false)} />
            {shopOpen && shop}
          </div>
        </div>
      </div>

      {panel && <PanelView panel={panel} room={room} balance={balance} all={all} night={night} achievements={achievements}
        close={() => setPanel(null)} onBuy={doBuy}
        onPlace={(slot, id) => { save((r) => place(r, slot, id)); setPanel(null); }}
        openShop={(t) => { setTab(t); setPanel(null); setShopOpen(true); }}
        onChange={(slot) => setPanel({ kind: 'slot', slot })} />}
    </div>
  );
}

function ShopCard({ item, room, balance, all, night, fresh, onBuy, onUse }: {
  item: Item; room: RoomState; balance: number; all: Record<string, LevelProg>; night: boolean; fresh?: boolean; onBuy(): void; onUse(): void;
}) {
  const check = canBuy(item, room, balance, all);
  const owned = !check.ok && check.reason === 'owned';
  const locked = !check.ok && check.reason === 'locked';
  const poor = !check.ok && check.reason === 'money';
  const inUse = item.slot === 'bg' ? room.background === item.id : item.tab === 'accessory' ? room.outfit[item.slot] === item.id : Object.values(room.placed).includes(item.id);
  return (
    <li className={cls('relative flex flex-col items-center gap-1 rounded-2xl border-2 border-line bg-bg p-2 text-center', poor && 'opacity-60', inUse && 'border-primary')}>
      {fresh && !owned && <span className="absolute left-1.5 top-1.5 rounded-full bg-bad px-1.5 text-[10px] font-bold text-white">Mới</span>}
      {item.season && <span className={cls('absolute right-1.5 top-1.5 rounded-full px-1.5 text-[10px] font-bold', inSeason(item.season) ? 'bg-good text-white' : 'bg-line')}>{inSeason(item.season) ? 'Đang Mùa' : 'Mùa Lễ'}</span>}
      <div className="relative mt-3"><ItemPreview item={item} night={night} />{locked && <span className="absolute inset-0 flex items-center justify-center text-2xl" aria-hidden>🔒</span>}</div>
      <p className="font-han text-lg font-bold leading-tight" lang="zh-CN">{item.zh}</p>
      <p className="text-[11px] leading-tight text-muted">{item.pinyin} · {hskLabel(item)}</p>
      <p className="text-xs font-semibold leading-tight">{item.vi}</p>
      <div className="mt-auto w-full pt-1">
        {owned ? (
          <button className={cls('chip w-full !justify-center !min-h-[34px] !py-1 text-xs', inUse && 'chip-on')} onClick={onUse}>
            {item.tab === 'accessory' ? (inUse ? 'Cởi Ra' : 'Mặc') : inUse ? (item.slot === 'bg' ? 'Đang Dùng' : 'Đang Bày') : item.slot === 'bg' ? 'Dùng Phông Này' : 'Bày Vào Phòng'}
          </button>
        ) : locked ? (
          <p className="text-[11px] font-semibold text-muted">🔒 {item.why}</p>
        ) : (
          <>
            <button className="chip w-full !justify-center !min-h-[34px] !py-1 text-xs" disabled={poor} onClick={onBuy} aria-label={`Mua ${item.vi} giá ${item.price} măng`}>
              <BambooIcon size={15} face={false} /> {item.price}
            </button>
            {poor && <p className="mt-0.5 text-[11px] font-semibold text-bad">Còn thiếu {check.ok ? 0 : check.missing} măng</p>}
          </>
        )}
      </div>
    </li>
  );
}

function Earnings({ earned, balance }: { earned: ReturnType<typeof useBamboo>['earned']; balance: number }) {
  const rows: [string, number][] = [
    ['Học xong bài', earned.lessons], ['Bài tập về nhà', earned.homework], ['Đề ôn tập / thi thử', earned.exams],
    ['Game trong bài', earned.games], ['Chuỗi ngày học', earned.streak], ['Tìm Đồ Vật', earned.find],
  ];
  return (
    <details className="card !py-3">
      <summary className="cursor-pointer font-display font-bold">
        <span className="inline-flex items-center gap-1"><BambooIcon size={20} /> {Math.max(0, balance)} măng</span>
        <span className="ml-2 text-sm font-normal text-muted">Đã kiếm {earned.total} · Cách Kiếm Măng</span>
      </summary>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <table className="w-full text-sm"><tbody>
          {rows.map(([l, v]) => <tr key={l} className="border-b border-line/60"><td className="py-1">{l}</td><td className="text-right font-bold">{v}</td></tr>)}
        </tbody></table>
        <ul className="space-y-0.5 text-xs text-muted">
          <li>Học xong một bài: +{REWARDS.lesson}</li>
          <li>Bài tập về nhà đạt ≥ {REWARDS.hwPassScore}%: +{REWARDS.hwPass} · đạt 100%: thêm +{REWARDS.hwPerfect}</li>
          <li>Đề ôn tập đạt: +{REWARDS.reviewExam} · Đề thi thử đạt: +{REWARDS.mockExam}</li>
          <li>Game trong bài: +{REWARDS.game} mỗi game lần đầu (tối đa {REWARDS.gameCapPerLesson} game/bài)</li>
          <li>Chuỗi ngày học {Object.entries(REWARDS.streak).map(([d, v]) => `${d} ngày +${v}`).join(' · ')}</li>
          <li>Số măng tính lại từ tiến độ học nên học trên máy nào cũng như nhau.</li>
        </ul>
      </div>
    </details>
  );
}

function Sheet({ children, close, label }: { children: ReactNode; close(): void; label: string }) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [close]);
  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-black/40" onClick={close} />
      <div className="card pop relative w-full max-w-sm">{children}</div>
    </div>
  );
}

function PanelView({ panel, room, balance, all, night, achievements, close, onBuy, onPlace, openShop, onChange }: {
  panel: NonNullable<Panel>; room: RoomState; balance: number; all: Record<string, LevelProg>; night: boolean;
  achievements: { id: string; emoji: string; name: string }[];
  close(): void; onBuy(id: string): void; onPlace(slot: string, id: string | null): void; openShop(t: Tab): void; onChange(slot: string): void;
}) {
  if (panel.kind === 'word') {
    const it = ITEM_BY_ID[panel.item];
    return (
      <Sheet close={close} label={`Từ vựng: ${it.zh}`}>
        <div className="flex items-center gap-4">
          <ItemPreview item={it} night={night} size={84} />
          <div className="min-w-0">
            <p className="font-han text-4xl font-bold" lang="zh-CN">{it.zh}</p>
            <p className="text-lg font-semibold text-accent">{it.pinyin}</p>
            <p className="font-semibold">{it.vi}</p>
            <span className={cls('mt-1 inline-block rounded-full px-2 text-xs font-bold', it.hsk ? 'bg-primary/20' : 'bg-line')}>{hskLabel(it)}</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="btn-ghost !min-h-[40px] flex-1 !px-3 !py-1.5 text-sm" onClick={() => onChange(panel.slot)}>Đổi Món</button>
          <button className="btn-ghost !min-h-[40px] flex-1 !px-3 !py-1.5 text-sm" onClick={() => onPlace(panel.slot, null)}>Cất Đi</button>
          <button className="btn-primary !min-h-[40px] flex-1 !px-3 !py-1.5 !text-sm" onClick={close}>Đóng</button>
        </div>
      </Sheet>
    );
  }
  if (panel.kind === 'slot') {
    const slot = SLOTS.find((s) => s.id === panel.slot)!;
    const mine = ITEMS.filter((i) => i.slot === slot.type && room.owned.includes(i.id));
    return (
      <Sheet close={close} label={`Chọn đồ cho ${slot.name}`}>
        <h2 className="font-display text-lg font-bold">{slot.name}</h2>
        {mine.length ? (
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {mine.map((i) => {
              const here = room.placed[slot.id] === i.id;
              return (
                <li key={i.id}>
                  <button className={cls('flex w-full flex-col items-center rounded-2xl border-2 p-1.5', here ? 'border-primary bg-primary/10' : 'border-line')} onClick={() => onPlace(slot.id, i.id)} aria-pressed={here}>
                    <ItemPreview item={i} night={night} size={56} />
                    <span className="font-han font-bold" lang="zh-CN">{i.zh}</span>
                    <span className="text-[11px] leading-tight text-muted">{i.vi.split(' (')[0]}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : <p className="mt-2 text-sm text-muted">Bạn chưa có món nào cho vị trí này.</p>}
        <div className="mt-4 flex gap-2">
          {room.placed[slot.id] && <button className="btn-ghost !min-h-[40px] flex-1 !py-1.5 text-sm" onClick={() => onPlace(slot.id, null)}>Cất Đi</button>}
          <button className="btn-primary !min-h-[40px] flex-1 !py-1.5 !text-sm" onClick={() => openShop('furniture')}>Mua Thêm</button>
        </div>
      </Sheet>
    );
  }
  if (panel.kind === 'plaque') {
    return (
      <Sheet close={close} label="Khung bằng khen">
        <h2 className="font-display text-lg font-bold">🏅 Bằng Khen Của Bạn</h2>
        <ul className="mt-2 space-y-1">{achievements.map((a) => <li key={a.id} className="font-semibold">{a.emoji} {a.name}</li>)}</ul>
        <p className="mt-2 text-xs text-muted">Bằng khen tự hiện khi bạn đạt thành tích (xong cả một cấp HSK, đạt đề thi thử, chuỗi ngày học…). Không mua được.</p>
        <button className="btn-primary mt-3 w-full !min-h-[40px] !py-1.5 !text-base" onClick={close}>Đóng</button>
      </Sheet>
    );
  }
  const it = ITEM_BY_ID[panel.item];
  const ok = canBuy(it, room, balance, all).ok;
  return (
    <Sheet close={close} label="Xác nhận mua">
      <div className="flex items-center gap-3">
        <ItemPreview item={it} night={night} size={72} />
        <div>
          <p className="font-display text-lg font-bold">Mua {it.vi.split(' (')[0]}?</p>
          <p className="text-sm"><span className="font-han font-bold" lang="zh-CN">{it.zh}</span> {it.pinyin}</p>
          <p className="mt-1 inline-flex items-center gap-1 font-bold"><BambooIcon size={18} /> {it.price} · còn lại {Math.max(0, balance - it.price)}</p>
        </div>
      </div>
      {it.tab === 'accessory' && <p className="mt-2 text-xs text-muted">Vị trí: {ACC_SLOTS.find((s) => s.id === it.slot)?.name}</p>}
      {it.season && <p className="mt-2 text-xs text-muted">Đồ mùa lễ {SEASON_NAME[it.season]}.</p>}
      <div className="mt-4 flex gap-2">
        <button className="btn-ghost !min-h-[40px] flex-1 !py-1.5 text-sm" onClick={close}>Thôi</button>
        <button className="btn-primary !min-h-[40px] flex-1 !py-1.5 !text-base" disabled={!ok} onClick={() => onBuy(it.id)}>Mua</button>
      </div>
    </Sheet>
  );
}

