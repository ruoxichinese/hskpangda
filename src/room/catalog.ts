/**
 * DANH MỤC ĐỒ PHÒNG CỦA PÀNGDÁ — phần GIÁ và ĐIỀU KIỆN (nằm trong gói tải ban đầu nên giữ thật gọn).
 * Tên tiếng Trung / pinyin / nghĩa / cấp HSK của từng món: xem names.ts (cùng id).
 * Hình vẽ: src/room/art/* (cùng id).
 */

export type SlotType = 'ceiling' | 'wall' | 'window' | 'shelf' | 'floor' | 'rug';
export type AccSlot = 'head' | 'face' | 'neck' | 'hand';
export type Tab = 'furniture' | 'accessory' | 'background' | 'season';
export type Theme = 'vn' | 'cn' | 'chung';
export type Season = 'tet' | 'trungthu';

export interface CoreItem {
  id: string;
  /** giá (măng); 0 = có sẵn */
  price: number;
  tab: Tab;
  /** loại vị trí trong phòng, vị trí trên người gấu (phụ kiện) hoặc 'bg' (phông nền) */
  slot: SlotType | AccSlot | 'bg';
  theme: Theme;
  /** mở khoá khi học xong MỘT trong các bài ("khoá:bài") */
  unlock?: string[];
  season?: Season;
}

type Row = [id: string, price: number, slot: CoreItem['slot'], theme: Theme, extra?: Partial<CoreItem>];
const rows = (tab: Tab, list: Row[]): CoreItem[] => list.map(([id, price, slot, theme, extra]) => ({ id, price, tab, slot, theme, ...extra }));
const TET = ['hsk2:14', 'hsk3:18'];

export const CORE_ITEMS: CoreItem[] = [
  ...rows('furniture', [
    ['desk', 40, 'floor', 'chung'],
    ['chair', 25, 'floor', 'chung'],
    ['bed', 55, 'floor', 'chung'],
    ['sofa', 50, 'floor', 'chung'],
    ['tree', 25, 'floor', 'chung'],
    ['cat', 35, 'floor', 'chung'],
    ['dog', 35, 'floor', 'chung'],
    ['cup', 20, 'shelf', 'chung'],
    ['books', 20, 'shelf', 'chung'],
    ['computer', 45, 'shelf', 'chung'],
    ['tv', 40, 'shelf', 'chung'],
    ['lamp', 30, 'shelf', 'chung'],
    ['fruit', 20, 'shelf', 'chung'],
    ['rug-round', 25, 'rug', 'chung'],
    // Việt Nam
    ['phin', 25, 'shelf', 'vn'],
    ['lantern-hoian', 50, 'ceiling', 'vn'],
    ['painting-dongho', 40, 'wall', 'vn'],
    ['bicycle', 60, 'floor', 'vn'],
    ['window-shutter', 45, 'window', 'vn'],
    ['mat', 30, 'rug', 'vn'],
    // Trung Quốc
    ['lantern-red', 45, 'ceiling', 'cn'],
    ['fu', 25, 'wall', 'cn'],
    ['couplets', 35, 'wall', 'cn'],
    ['fan', 30, 'wall', 'cn'],
    ['painting-ink', 45, 'wall', 'cn'],
    ['teaset', 35, 'shelf', 'cn'],
    ['baozi', 20, 'shelf', 'cn'],
    ['bamboo-pot', 40, 'floor', 'cn'],
    ['window-moon', 50, 'window', 'cn'],
  ]),
  ...rows('accessory', [
    ['acc-nonla', 70, 'head', 'vn'],
    ['acc-tiger', 80, 'head', 'cn'],
    ['acc-phones', 60, 'head', 'chung'],
    ['acc-glasses', 50, 'face', 'chung'],
    ['acc-scarf', 45, 'neck', 'chung'],
    ['acc-khanran', 45, 'neck', 'vn'],
    ['acc-bowtie', 40, 'neck', 'chung'],
    ['acc-bag', 60, 'hand', 'chung'],
  ]),
  ...rows('background', [
    ['bg-study', 0, 'bg', 'chung'],
    ['bg-bamboo', 90, 'bg', 'cn'],
    ['bg-hoian', 90, 'bg', 'vn'],
    ['bg-terrace', 85, 'bg', 'vn'],
    ['bg-wall', 100, 'bg', 'cn', { unlock: ['hsk1:15', 'hsk2:15'] }],
  ]),
  ...rows('season', [
    ['bg-tet', 90, 'bg', 'chung', { season: 'tet', unlock: TET }],
    ['peach', 45, 'floor', 'vn', { season: 'tet' }],
    ['apricot', 45, 'floor', 'vn', { season: 'tet' }],
    ['banhchung', 30, 'shelf', 'vn', { season: 'tet' }],
    ['bg-moon', 90, 'bg', 'chung', { season: 'trungthu' }],
    ['mooncake', 30, 'shelf', 'chung', { season: 'trungthu' }],
    ['star-lantern', 40, 'ceiling', 'vn', { season: 'trungthu' }],
  ]),
];

export const DEFAULT_BG = 'bg-study';
const PRICE: Record<string, number> = Object.fromEntries(CORE_ITEMS.map((i) => [i.id, i.price]));
export const priceOf = (id: string) => PRICE[id] ?? 0;
