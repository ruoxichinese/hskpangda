/** Bảng tra: id món → component SVG (dùng cho cả phòng và ảnh xem trước trong cửa hàng). */
import type { Art } from './common';
import * as F from './furniture';
import * as D from './decor';
import * as SE from './season';
import { WINDOWS } from './windows';

export const ART: Record<string, Art> = {
  desk: F.Desk, chair: F.Chair, bed: F.Bed, sofa: F.Sofa, tree: F.Tree, cat: F.Cat, dog: F.Dog,
  cup: F.Cup, books: F.Books, computer: F.Computer, tv: F.TV, lamp: F.Lamp, fruit: F.Fruit, 'rug-round': F.RugRound,
  phin: D.Phin, 'lantern-hoian': D.LanternHoiAn, 'painting-dongho': D.PaintingDongHo, bicycle: D.Bicycle, mat: D.Mat,
  'lantern-red': D.LanternRed, fu: D.Fu, couplets: D.Couplets, fan: D.Fan, 'painting-ink': D.PaintingInk,
  teaset: D.TeaSet, baozi: D.Baozi, 'bamboo-pot': D.BambooPot,
  peach: SE.Peach, apricot: SE.Apricot, banhchung: SE.BanhChung, mooncake: SE.Mooncake, 'star-lantern': SE.StarLantern,
  'window-shutter': WINDOWS['window-shutter'].Frame, 'window-moon': WINDOWS['window-moon'].Frame,
};

export { ACCESSORIES, OutfitLayer } from './accessories';
export { SCENES, NightSky } from './backgrounds';
export { WINDOWS } from './windows';
