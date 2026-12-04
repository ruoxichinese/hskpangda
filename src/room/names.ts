/**
 * TÊN ĐỒ (ôn từ vựng) + vị trí trong phòng — chỉ tải khi mở trang Phòng.
 * hsk: cấp HSK của từ (1–4) hoặc 0 = "từ mở rộng". Test kiểm tra từ có trong từ điển cấp đó (src/room/room.test.ts).
 */
import { levels } from '../lib/data';
import { CORE_ITEMS, type AccSlot, type CoreItem, type Season, type SlotType } from './catalog';

// id: [chữ Hán, pinyin, nghĩa tiếng Việt, cấp HSK (0 = từ mở rộng)]
export const NAMES: Record<string, [string, string, string, number]> = {
  desk: ['桌子', 'zhuōzi', 'cái bàn (bàn học)', 1],
  chair: ['椅子', 'yǐzi', 'cái ghế', 1],
  bed: ['床', 'chuáng', 'cái giường', 2],
  sofa: ['沙发', 'shāfā', 'ghế sô pha', 3],
  tree: ['树', 'shù', 'cây (chậu cây xanh)', 3],
  cat: ['猫', 'māo', 'con mèo (mèo con ngủ)', 1],
  dog: ['狗', 'gǒu', 'con chó (cún con)', 1],
  cup: ['杯子', 'bēizi', 'cái cốc (cốc trà)', 1],
  books: ['书', 'shū', 'sách (chồng sách)', 1],
  computer: ['电脑', 'diànnǎo', 'máy tính', 1],
  tv: ['电视', 'diànshì', 'ti vi', 1],
  lamp: ['灯', 'dēng', 'đèn (đèn bàn)', 3],
  fruit: ['水果', 'shuǐguǒ', 'hoa quả (đĩa trái cây)', 1],
  'rug-round': ['地毯', 'dìtǎn', 'tấm thảm (thảm tròn)', 0],
  phin: ['咖啡', 'kāfēi', 'cà phê (cà phê phin)', 2],
  'lantern-hoian': ['灯笼', 'dēnglong', 'đèn lồng (đèn lồng Hội An)', 0],
  'painting-dongho': ['画', 'huà', 'bức tranh (tranh dân gian "gấu trúc ôm măng")', 2],
  bicycle: ['自行车', 'zìxíngchē', 'xe đạp (xe đạp chở hoa)', 3],
  'window-shutter': ['窗户', 'chuānghu', 'cửa sổ (cửa chớp xanh phố cổ)', 1],
  mat: ['席子', 'xízi', 'chiếu (chiếu cói hoa)', 0],
  'lantern-red': ['红灯笼', 'hóng dēnglong', 'đèn lồng đỏ', 0],
  fu: ['福', 'fú', 'phúc (chữ Phúc dán ngược)', 0],
  couplets: ['对联', 'duìlián', 'câu đối', 0],
  fan: ['扇子', 'shànzi', 'cái quạt (quạt giấy)', 0],
  'painting-ink': ['竹子', 'zhúzi', 'cây trúc (tranh thuỷ mặc rừng trúc)', 3],
  teaset: ['茶', 'chá', 'trà (bộ ấm trà)', 1],
  baozi: ['包子', 'bāozi', 'bánh bao (bánh bao hấp)', 1],
  'bamboo-pot': ['竹子', 'zhúzi', 'cây trúc (chậu trúc phú quý)', 3],
  'window-moon': ['月亮', 'yuèliang', 'mặt trăng (cửa sổ tròn kiểu 月亮门)', 3],
  'acc-nonla': ['帽子', 'màozi', 'cái mũ (nón lá)', 4],
  'acc-tiger': ['虎头帽', 'hǔtóumào', 'mũ đầu hổ', 0],
  'acc-phones': ['耳机', 'ěrjī', 'tai nghe', 3],
  'acc-glasses': ['眼镜', 'yǎnjìng', 'kính (kính tròn)', 0],
  'acc-scarf': ['围巾', 'wéijīn', 'khăn quàng', 0],
  'acc-khanran': ['围巾', 'wéijīn', 'khăn (khăn rằn Nam Bộ)', 0],
  'acc-bowtie': ['领结', 'lǐngjié', 'nơ cổ', 0],
  'acc-bag': ['书包', 'shūbāo', 'cặp sách (balo măng)', 2],
  'bg-study': ['房间', 'fángjiān', 'căn phòng (phòng học)', 1],
  'bg-bamboo': ['竹林', 'zhúlín', 'rừng trúc (Tứ Xuyên – quê gấu trúc)', 0],
  'bg-hoian': ['会安', "Huì'ān", 'Hội An (phố cổ đèn lồng)', 0],
  'bg-terrace': ['梯田', 'tītián', 'ruộng bậc thang', 0],
  'bg-wall': ['长城', 'Chángchéng', 'Vạn Lý Trường Thành', 0],
  'bg-tet': ['春节', 'Chūnjié', 'Tết Nguyên Đán (pháo hoa, hoa đào)', 3],
  peach: ['桃花', 'táohuā', 'hoa đào (cành đào Tết)', 0],
  apricot: ['梅花', 'méihuā', 'hoa mai (chậu mai vàng)', 0],
  banhchung: ['粽子', 'zòngzi', 'bánh chưng (bánh gói lá)', 0],
  'bg-moon': ['中秋节', 'Zhōngqiū Jié', 'Tết Trung Thu (đêm trăng rằm)', 0],
  mooncake: ['月饼', 'yuèbing', 'bánh trung thu', 0],
  'star-lantern': ['灯笼', 'dēnglong', 'đèn lồng (đèn ông sao)', 0],
};

export interface Item extends CoreItem { zh: string; pinyin: string; vi: string; hsk: number; why?: string }

const lessonName = (k: string) => {
  const [lv, id] = k.split(':');
  return `${levels.find((l) => l.id === lv)?.name.split('–')[0].trim() ?? lv} bài ${id}`;
};

export const ITEMS: Item[] = CORE_ITEMS.map((c) => {
  const [zh, pinyin, vi, hsk] = NAMES[c.id] ?? ['?', '', c.id, 0];
  return { ...c, zh, pinyin, vi, hsk, why: c.unlock && `Học xong ${c.unlock.map(lessonName).join(' hoặc ')}` };
});
export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

/** Vị trí cố định trong phòng. Toạ độ trong khung 400×300; s = cạnh ô vuông chứa hình (hình vẽ trong ô 100×100). */
export interface Slot { id: string; type: SlotType; name: string; x: number; y: number; s: number }
export const SLOTS: Slot[] = [
  { id: 'ceiling', type: 'ceiling', name: 'Trần Nhà', x: 172, y: 0, s: 56 },
  { id: 'wallL', type: 'wall', name: 'Tường Trái', x: 42, y: 52, s: 76 },
  { id: 'wallR', type: 'wall', name: 'Tường Phải', x: 292, y: 50, s: 70 },
  { id: 'window', type: 'window', name: 'Cửa Sổ', x: 140, y: 36, s: 120 },
  { id: 'shelfA', type: 'shelf', name: 'Kệ (Trái)', x: 284, y: 124, s: 44 },
  { id: 'shelfB', type: 'shelf', name: 'Kệ (Phải)', x: 334, y: 124, s: 44 },
  { id: 'floorL', type: 'floor', name: 'Sàn Trái', x: 6, y: 156, s: 122 },
  { id: 'floorR', type: 'floor', name: 'Sàn Phải', x: 292, y: 182, s: 100 },
  { id: 'rug', type: 'rug', name: 'Thảm', x: 110, y: 200, s: 180 },
];
export const ACC_SLOTS: { id: AccSlot; name: string }[] = [
  { id: 'head', name: 'Đầu' },
  { id: 'face', name: 'Mặt' },
  { id: 'neck', name: 'Cổ' },
  { id: 'hand', name: 'Tay' },
];

/** Đang trong mùa lễ? Tết: 20/1 – hết tháng 2 · Trung Thu: tháng 9 */
export function inSeason(s: Season, d = new Date()) {
  const m = d.getMonth() + 1;
  return s === 'tet' ? (m === 1 && d.getDate() >= 20) || m === 2 : m === 9;
}
export const SEASON_NAME: Record<Season, string> = { tet: 'Tết Nguyên Đán', trungthu: 'Trung Thu' };
