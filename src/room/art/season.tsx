/** Đồ theo mùa: Tết Nguyên Đán và Trung Thu. Ô 100×100. */
import { G, Glow, GOLD, LEAF, LEAF2, PINK, RED, type Art } from './common';

const Blossoms = ({ pts, c, core }: { pts: [number, number][]; c: string; core: string }) => (
  <>
    {pts.map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r="6.5" fill={c} strokeWidth="2" />
        <circle cx={x} cy={y} r="2" fill={core} stroke="none" />
      </g>
    ))}
  </>
);

const Branches = () => <path d="M50 72V40M50 52L30 30M50 46l22-24M38 40l-14 2M64 30l14 4M50 40l-4-24" fill="none" stroke="#7A4A2E" strokeWidth="4" />;

export const Peach: Art = () => (
  <G>
    <Branches />
    <Blossoms c={PINK} core="#E8507A" pts={[[30, 30], [24, 42], [72, 22], [78, 34], [46, 16], [58, 40], [40, 50], [62, 52]]} />
    <path d="M30 72h40l-6 26H36z" fill="#E8B04C" />
    <path d="M34 80h32" stroke={RED} strokeWidth="4" />
  </G>
);

export const Apricot: Art = () => (
  <G>
    <Branches />
    <Blossoms c={GOLD} core="#E08A1E" pts={[[30, 30], [24, 42], [72, 22], [78, 34], [46, 16], [58, 40], [40, 50], [62, 52]]} />
    <path d="M30 72h40l-6 26H36z" fill="#3E7CC4" />
    <path d="M38 82q12 6 24 0" fill="none" stroke="#fff" strokeWidth="2.5" />
    <rect x="62" y="44" width="10" height="16" rx="2" fill={RED} strokeWidth="2" />
  </G>
);

/** Bánh chưng gói lá dong, buộc lạt */
export const BanhChung: Art = () => (
  <G>
    <rect x="18" y="38" width="64" height="56" rx="6" fill={LEAF} />
    <path d="M18 54h64M18 78h64M40 38v56M60 38v56" fill="none" stroke="#E6D3A3" strokeWidth="4" />
    <path d="M18 54h64M18 78h64M40 38v56M60 38v56" fill="none" strokeWidth="1.2" />
    <path d="M24 44l10 8M66 86l10-6" fill="none" stroke={LEAF2} strokeWidth="2" />
  </G>
);

export const Mooncake: Art = () => (
  <G>
    <path d="M10 84h80q-4 12-40 12T10 84z" fill="#fff" />
    <circle cx="50" cy="62" r="26" fill="#E3A257" />
    <circle cx="50" cy="62" r="18" fill="none" stroke="#B9732E" strokeWidth="2.5" />
    <path d="M50 50v24M38 62h24M42 54l16 16M58 54L42 70" stroke="#B9732E" strokeWidth="2" />
    <circle cx="80" cy="74" r="10" fill="#E3A257" />
  </G>
);

/** Đèn ông sao (năm cánh) */
export const StarLantern: Art = ({ n }) => (
  <G>
    <path d="M50 0v18" />
    {n && <Glow x={50} y={48} r={34} />}
    <path d="M50 18l8 20h22l-18 13 7 21-19-13-19 13 7-21-18-13h22z" fill={n ? '#FF8A7A' : RED} />
    <circle cx="50" cy="48" r="5" fill={GOLD} />
    <path d="M44 72v16M56 72v16" stroke={GOLD} strokeWidth="3" />
  </G>
);
