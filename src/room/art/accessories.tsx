/**
 * Phụ kiện mặc cho Pàngdá — vẽ khớp toạ độ khung gấu (viewBox -14 24 268 214), không che mắt/miệng.
 * File này tách riêng để trang khác chỉ tải khi bật "Pàngdá mặc đồ của tôi trên toàn website".
 */
import { G, GOLD, K, P, PINK, RED, type Art } from './common';

const NonLa: Art = () => (
  <G>
    <path d="M38 68L120 4l82 64q-82 22-164 0z" fill="#F2D9A0" />
    <path d="M120 4L84 72M120 4l36 68M120 4v76" fill="none" stroke="#C9A35E" strokeWidth="2" />
    <path d="M46 70q74 18 148 0" fill="none" stroke={P} strokeWidth="5" />
  </G>
);

const TigerHat: Art = () => (
  <G>
    <circle cx="62" cy="48" r="16" fill="#F6A23C" /><circle cx="178" cy="48" r="16" fill="#F6A23C" />
    <circle cx="62" cy="49" r="7" fill={PINK} stroke="none" /><circle cx="178" cy="49" r="7" fill={PINK} stroke="none" />
    <path d="M42 98C38 56 78 40 120 40s82 16 78 58q-78-20-156 0z" fill="#F6A23C" />
    <path d="M42 98q78-20 156 0" fill="none" stroke="#fff" strokeWidth="9" />
    <path d="M42 98q78-20 156 0" fill="none" />
    <path d="M108 54h24M110 64h20M106 74h28M120 54v20" stroke={K} strokeWidth="3.5" />
    <path d="M70 62l12 4M66 74l14 2M170 62l-12 4M174 74l-14 2" strokeWidth="3.5" />
  </G>
);

const Phones: Art = () => (
  <G>
    <path d="M44 110C38 26 202 26 196 110" fill="none" strokeWidth="9" />
    <path d="M44 110C38 26 202 26 196 110" fill="none" stroke={P} strokeWidth="4" />
    <rect x="28" y="92" width="24" height="38" rx="10" fill={P} />
    <rect x="188" y="92" width="24" height="38" rx="10" fill={P} />
    <rect x="33" y="100" width="8" height="22" rx="4" fill="#fff" stroke="none" opacity=".6" />
  </G>
);

const Glasses: Art = () => (
  <G w={4} stroke="#B5523B">
    <circle cx="88" cy="131" r="21" fill="rgba(255,255,255,.12)" />
    <circle cx="152" cy="131" r="21" fill="rgba(255,255,255,.12)" />
    <path d="M109 128q11-7 22 0M67 126l-18-6M173 126l18-6" fill="none" />
  </G>
);

const scarf = 'M34 176q86 26 172 0l-2 20q-84 24-168 0z';
const Scarf: Art = () => (
  <G>
    <path d="M148 196l12 34 20-6-10-32z" fill={P} />
    <path d={scarf} fill={P} />
    <path d="M60 188l-4 14M90 194l-2 14M150 194l2 14M180 188l4 14M156 210l18-4" stroke="#fff" strokeWidth="3" />
  </G>
);

/** Khăn rằn Nam Bộ: ô caro đen trắng */
const KhanRan: Art = () => (
  <G>
    <path d="M150 196l10 32 18-5-8-30z" fill="#fff" />
    <path d={scarf} fill="#fff" />
    <path d="M40 186q80 22 160 0M44 194q76 20 152 0" fill="none" stroke={K} strokeWidth="3" strokeDasharray="7 7" />
    <path d="M154 206l18-4M157 216l18-4" stroke={K} strokeWidth="3" strokeDasharray="5 5" />
  </G>
);

const BowTie: Art = () => (
  <G>
    <path d="M120 196l-28-14v28zM120 196l28-14v28z" fill={P} />
    <circle cx="120" cy="196" r="7" fill={RED} />
  </G>
);

/** Balo hình củ măng, quai nắm ở tay trái */
const Bag: Art = () => (
  <G>
    <path d="M18 172q10-14 22 6" fill="none" strokeWidth="4" />
    <path d="M14 176c-4 6-20 22-20 34a20 14 0 0 0 40 0c0-12-14-28-20-34z" fill="#F6D27A" />
    <path d="M-6 206c8 4 14 10 20 18c6-8 12-14 20-18c-2 12-10 18-20 18s-18-6-20-18z" fill="#8CCB6E" />
    <path d="M6 196l8 6 8-6" fill="none" strokeWidth="2.5" />
    <circle cx="14" cy="212" r="3" fill={GOLD} />
  </G>
);

export const ACCESSORIES: Record<string, Art> = {
  'acc-nonla': NonLa, 'acc-tiger': TigerHat, 'acc-phones': Phones, 'acc-glasses': Glasses,
  'acc-scarf': Scarf, 'acc-khanran': KhanRan, 'acc-bowtie': BowTie, 'acc-bag': Bag,
};

/** Thứ tự vẽ: tay (sau) → cổ → mặt → đầu */
const ORDER = ['hand', 'neck', 'face', 'head'];
export function OutfitLayer({ outfit }: { outfit: Record<string, string> }) {
  return (
    <g>
      {ORDER.map((s) => {
        const A = outfit[s] ? ACCESSORIES[outfit[s]] : undefined;
        return A ? <A key={s} /> : null;
      })}
    </g>
  );
}
