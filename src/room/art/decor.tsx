/** Đồ trang trí Việt Nam 🇻🇳 và Trung Quốc 🇨🇳 (tự sáng tác). Ô vẽ 100×100. */
import { CREAM, G, Glow, GOLD, K, LEAF, LEAF2, P, PINK, RED, WOOD, WOOD2, type Art } from './common';

const Han = ({ x, y, s, c = K, t, r }: { x: number; y: number; s: number; c?: string; t: string; r?: number }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" fill={c} stroke="none" fontFamily="Noto Sans SC, serif" fontWeight="700" transform={r ? `rotate(${r} ${x} ${y - s * 0.35})` : undefined}>{t}</text>
);

// ===== Việt Nam =====
export const Phin: Art = () => (
  <G>
    <path d="M28 62h40l-4 32H32z" fill="#fff" />
    <path d="M34 72h28v18H34z" fill="#8A5A3B" stroke="none" />
    <path d="M22 58h52" strokeWidth="5" />
    <path d="M32 58V34h32v24" fill="#C9CDD6" />
    <path d="M28 34h40" strokeWidth="4" />
    <rect x="40" y="22" width="16" height="10" rx="3" fill="#C9CDD6" />
    <path d="M48 62v6" stroke="#5A3A22" strokeDasharray="2 3" />
  </G>
);

export const LanternHoiAn: Art = ({ n }) => (
  <G>
    <path d="M30 0v22M70 0v14" />
    {n && <Glow x={30} y={44} r={26} />}
    {n && <Glow x={70} y={34} r={24} />}
    <ellipse cx="30" cy="44" rx="16" ry="22" fill={n ? '#FFB86B' : '#FF8A5B'} />
    <path d="M30 22v44M18 30q12 14 0 28M42 30q-12 14 0 28" fill="none" strokeWidth="2" />
    <path d="M24 66h12v6H24zM30 72v10" fill={GOLD} />
    <ellipse cx="70" cy="34" rx="14" ry="20" fill={n ? '#FFE48A' : P} />
    <path d="M70 14v40M60 22q10 12 0 24M80 22q-10 12 0 24" fill="none" strokeWidth="2" />
    <path d="M64 54h12v6H64zM70 60v10" fill={GOLD} />
  </G>
);

/** Tranh dân gian kiểu Đông Hồ tự vẽ: "gấu trúc ôm măng" trên giấy điệp */
export const PaintingDongHo: Art = () => (
  <G>
    <rect x="10" y="8" width="80" height="84" rx="3" fill={WOOD2} />
    <rect x="17" y="15" width="66" height="70" fill="#F3E3C3" />
    <circle cx="36" cy="38" r="6" fill={K} /><circle cx="64" cy="38" r="6" fill={K} />
    <ellipse cx="50" cy="56" rx="22" ry="20" fill="#fff" />
    <ellipse cx="42" cy="52" rx="5" ry="6" fill={K} transform="rotate(25 42 52)" /><ellipse cx="58" cy="52" rx="5" ry="6" fill={K} transform="rotate(-25 58 52)" />
    <circle cx="36" cy="60" r="3.5" fill={RED} stroke="none" /><circle cx="64" cy="60" r="3.5" fill={RED} stroke="none" />
    <path d="M50 58q-10 10-2 22q10-4 12-14z" fill="#8CCB6E" />
    <path d="M50 58q-5 8-1 16" fill="none" strokeWidth="2" />
    <path d="M22 20q4 4 0 8M78 20q-4 4 0 8M22 80q4-4 8 0M78 80q-4-4-8 0" fill="none" stroke={RED} strokeWidth="2" />
  </G>
);

export const Bicycle: Art = () => (
  <G>
    <circle cx="24" cy="76" r="18" fill="none" strokeWidth="4" />
    <circle cx="78" cy="76" r="18" fill="none" strokeWidth="4" />
    <path d="M24 76l18-28h30l6 28M42 48l14 28h22M56 76l-2-38" fill="none" stroke={P} strokeWidth="5" />
    <path d="M24 76l18-28h30l6 28M42 48l14 28h22M56 76l-2-38" fill="none" strokeWidth="1.5" />
    <path d="M46 38h16" strokeWidth="5" />
    <path d="M72 48l4-14h10" fill="none" strokeWidth="4" />
    <path d="M8 40h30l-4 16H12z" fill={WOOD} />
    <circle cx="14" cy="34" r="7" fill={PINK} /><circle cx="25" cy="31" r="7" fill={GOLD} /><circle cx="35" cy="35" r="6" fill="#fff" />
    <path d="M18 40q2-8 8-10" fill="none" stroke={LEAF2} />
  </G>
);

export const Mat: Art = () => (
  <G>
    <path d="M6 14h88l-6 34H12z" fill="#F2D9A0" />
    <path d="M14 22h72M12 31h76M11 40h78" fill="none" stroke="#D9B26A" strokeWidth="2" />
    <path d="M30 18l8 9-8 9-8-9zM70 18l8 9-8 9-8-9z" fill={RED} strokeWidth="2" />
    <path d="M50 22l6 7-6 7-6-7z" fill={P} strokeWidth="2" />
  </G>
);

// ===== Trung Quốc =====
export const LanternRed: Art = ({ n }) => (
  <G>
    <path d="M50 0v14" />
    {n && <Glow x={50} y={42} r={36} />}
    <rect x="40" y="12" width="20" height="6" rx="2" fill={GOLD} />
    <ellipse cx="50" cy="42" rx="28" ry="24" fill={n ? '#FF7A6E' : RED} />
    <path d="M50 18v48M34 22q-10 20 0 40M66 22q10 20 0 40" fill="none" strokeWidth="2" />
    <rect x="40" y="64" width="20" height="6" rx="2" fill={GOLD} />
    <path d="M44 70v20M50 70v24M56 70v20" stroke={GOLD} strokeWidth="2.5" />
  </G>
);

/** Chữ 福 dán ngược ("福到了" – phúc đến) */
export const Fu: Art = () => (
  <G>
    <rect x="22" y="22" width="56" height="56" rx="4" fill={RED} transform="rotate(45 50 50)" />
    <rect x="30" y="30" width="40" height="40" rx="3" fill="none" stroke={GOLD} strokeWidth="2" transform="rotate(45 50 50)" />
    <Han x={50} y={62} s={34} c={GOLD} t="福" r={180} />
  </G>
);

export const Couplets: Art = () => (
  <G>
    <rect x="12" y="6" width="22" height="88" rx="2" fill={RED} />
    <rect x="66" y="6" width="22" height="88" rx="2" fill={RED} />
    {['学', '习', '快', '乐'].map((t, i) => <Han key={t} x={23} y={26 + i * 20} s={15} c={GOLD} t={t} />)}
    {['天', '天', '开', '心'].map((t, i) => <Han key={i} x={77} y={26 + i * 20} s={15} c={GOLD} t={t} />)}
  </G>
);

export const Fan: Art = () => (
  <G>
    <path d="M50 82L8 46a54 54 0 0 1 84 0z" fill={CREAM} />
    <path d="M50 82L22 34M50 82L50 26M50 82L78 34" fill="none" stroke={WOOD2} strokeWidth="2" />
    <path d="M8 46a54 54 0 0 1 84 0" fill="none" stroke={RED} strokeWidth="5" />
    <path d="M30 52q8-10 18-6" fill="none" stroke={K} strokeWidth="2" />
    <circle cx="34" cy="48" r="4" fill={PINK} strokeWidth="1.5" /><circle cx="44" cy="44" r="3.5" fill={PINK} strokeWidth="1.5" /><circle cx="62" cy="40" r="4" fill={PINK} strokeWidth="1.5" />
    <circle cx="50" cy="82" r="4" fill={WOOD2} />
    <path d="M50 86v8" stroke={RED} strokeWidth="3" />
  </G>
);

/** Tranh thuỷ mặc rừng trúc (cuộn treo) */
export const PaintingInk: Art = () => (
  <G>
    <rect x="22" y="4" width="56" height="8" rx="3" fill={WOOD2} />
    <rect x="26" y="12" width="48" height="76" fill="#F7F2E8" />
    <rect x="22" y="88" width="56" height="8" rx="3" fill={WOOD2} />
    <g stroke="#55505C" strokeWidth="3.5">
      <path d="M40 84V18M58 84V28" />
      <path d="M36 40h8M36 62h8M54 50h8M54 70h8" strokeWidth="5" stroke="#3E3A44" />
    </g>
    <g fill="#6E6876" stroke="none">
      <path d="M42 30q10-8 18-6q-8 8-18 6zM42 52q-10-8-14-4q6 8 14 4zM60 40q8-6 10-2q-6 6-10 2z" />
    </g>
    <rect x="62" y="74" width="7" height="7" fill={RED} stroke="none" />
  </G>
);

export const TeaSet: Art = () => (
  <G>
    <ellipse cx="40" cy="66" rx="24" ry="22" fill="#fff" />
    <path d="M20 60q-14-4-16-16" fill="none" strokeWidth="5" />
    <path d="M62 58q12 0 10 14t-12 6" fill="none" strokeWidth="5" />
    <ellipse cx="40" cy="46" rx="12" ry="4" fill="#fff" />
    <circle cx="40" cy="40" r="4" fill={P} />
    <path d="M24 70q16 8 32 0" fill="none" stroke={LEAF2} strokeWidth="2.5" />
    <path d="M70 80h22l-3 16H73z" fill="#fff" />
    <path d="M71 84h20" stroke={LEAF} strokeWidth="2" />
  </G>
);

export const Baozi: Art = () => (
  <G>
    <rect x="10" y="66" width="80" height="28" rx="6" fill={WOOD} />
    <path d="M10 76h80M10 86h80" fill="none" stroke={WOOD2} strokeWidth="2" />
    <path d="M18 66q0-22 16-22t16 22z" fill="#fff" />
    <path d="M50 66q0-22 16-22t16 22z" fill="#fff" />
    <path d="M34 46l-4 8M34 46l4 8M66 46l-4 8M66 46l4 8" fill="none" strokeWidth="2" />
    <path d="M38 34q-4-6 0-12M60 34q-4-6 0-12" fill="none" stroke="#C9C2D0" />
  </G>
);

export const BambooPot: Art = () => (
  <G>
    {[[36, 12], [50, 26], [64, 40]].map(([x, top]) => (
      <g key={x}>
        <path d={`M${x} 74V${top}`} stroke={LEAF2} strokeWidth="7" />
        <path d={`M${x} 74V${top}`} stroke={LEAF} strokeWidth="3.5" />
        <path d={`M${x - 4} ${top + 16}h8M${x - 4} ${top + 32}h8`} strokeWidth="2" />
        <path d={`M${x} ${top + 4}q12-8 16-2q-8 8-16 2z`} fill={LEAF} strokeWidth="2" />
      </g>
    ))}
    <path d="M28 60h44" stroke={GOLD} strokeWidth="5" />
    <path d="M24 74h52l-6 24H30z" fill="#7FB7E6" />
  </G>
);

