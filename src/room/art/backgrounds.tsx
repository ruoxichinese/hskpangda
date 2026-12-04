/** Phông nền: cảnh nhìn qua cửa sổ (ô 120×90) + màu tường. Ban đêm Room phủ màu tối + trăng sao. */
import type { ReactNode } from 'react';
import { G, GOLD, K, LEAF, LEAF2, P, PINK, RED, type ArtProps } from './common';

export interface Scene { Body: (p: ArtProps) => JSX.Element; wall: [string, string]; /** cảnh tự vẽ trời đêm (không phủ trăng sao chung) */ ownSky?: boolean }

const Sky = ({ c }: { c: string }) => <rect x="-10" y="-10" width="140" height="110" fill={c} />;
const Sun = () => <circle cx="98" cy="20" r="9" fill="#FFE07A" stroke={K} strokeWidth="2" />;
const Cloud = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}a6 6 0 0 1 10-4a7 7 0 0 1 13 2a5 5 0 0 1 1 10H${x + 2}a4 4 0 0 1-2-8z`} fill="#fff" stroke={K} strokeWidth="1.8" />;
const day = (n?: boolean) => (n ? '#2E3A6B' : '#BFE6FF');

const Study = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={day(n)} />{!n && <Sun />}<Cloud x={16} y={18} />
    <path d="M-10 64q30-20 60-6t80-4v40H-10z" fill="#A6DB8F" />
    <path d="M-10 74q40-12 70 0t70-2v30H-10z" fill={LEAF} />
    <rect x="62" y="44" width="22" height="20" fill="#FFE2C6" /><path d="M58 46l15-12 15 12z" fill={P} />
    <rect x="70" y="52" width="6" height="12" fill="#B97A45" />
    <circle cx="28" cy="58" r="9" fill={LEAF2} /><path d="M28 66v8" />
  </G>
);

const Bamboo = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={n ? '#2B3D5E' : '#D6F1E4'} />
    <path d="M-10 50q25-24 50-8t50-10t40 8v50H-10z" fill="#A8D8B9" />
    <path d="M-10 62q30-14 60-2t70-6v40H-10z" fill="#7CC39A" />
    {[8, 22, 44, 86, 104].map((x, i) => (
      <g key={x}>
        <path d={`M${x} 92V${-4 + (i % 2) * 10}`} stroke={LEAF2} strokeWidth="6" />
        <path d={`M${x} 92V${-4 + (i % 2) * 10}`} stroke={LEAF} strokeWidth="3" />
        <path d={`M${x - 3} 30h6M${x - 3} 56h6`} />
        <path d={`M${x} ${18 + i * 3}q10-6 14 0q-8 6-14 0z`} fill={LEAF} strokeWidth="1.5" />
      </g>
    ))}
    <ellipse cx="66" cy="80" rx="12" ry="8" fill="#fff" /><circle cx="60" cy="74" r="3" fill={K} /><circle cx="72" cy="74" r="3" fill={K} />
  </G>
);

const HoiAn = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={day(n)} />{!n && <Sun />}
    <rect x="-4" y="36" width="44" height="34" fill="#F6D365" /><path d="M-8 38l26-16 26 16z" fill="#C96B4B" />
    <rect x="44" y="42" width="40" height="28" fill="#F9E08B" /><path d="M40 44l24-14 24 14z" fill="#C96B4B" />
    <rect x="88" y="38" width="36" height="32" fill="#F6D365" /><path d="M84 40l22-14 22 14z" fill="#C96B4B" />
    <path d="M6 52h10v18H6zM56 54h12v16H56zM98 50h10v20H98z" fill="#3FA796" />
    <path d="M-10 70h140v30H-10z" fill="#7FC4E0" />
    <path d="M10 80h20M60 86h24M96 78h14" stroke="#fff" />
    <path d="M-4 26q64 18 128 0" fill="none" strokeWidth="1.2" />
    {[[14, RED], [36, GOLD], [58, P], [80, RED], [102, GOLD]].map(([x, c], i) => (
      <ellipse key={i} cx={x as number} cy={33 - Math.abs(2 - i) * 3} rx="4.5" ry="6" fill={n ? '#FFD27A' : (c as string)} />
    ))}
  </G>
);

const Terrace = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={day(n)} />{!n && <Sun />}<Cloud x={20} y={14} />
    <path d="M-10 40l30-22 26 18 28-20 34 26 22-10v60H-10z" fill="#9DBFA0" />
    {[44, 54, 64, 74, 84].map((y, i) => (
      <path key={y} d={`M-10 ${y}q35 ${-10 + i * 2} 70 -2t70 -4v${100 - y}H-10z`} fill={i % 2 ? '#B8E07A' : '#9CCF5E'} />
    ))}
    <path d="M20 46q20-4 40 0M60 66q20-4 40 0" fill="none" stroke="#fff" strokeWidth="1.5" />
  </G>
);

const GreatWall = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={day(n)} />{!n && <Sun />}<Cloud x={70} y={10} />
    <path d="M-10 60q30-30 60-10t80-12v62H-10z" fill="#A6DB8F" />
    <path d="M-10 66q30-30 60-10t80-12" fill="none" stroke="#E5C7A0" strokeWidth="10" />
    <path d="M-10 66q30-30 60-10t80-12" fill="none" stroke="#E5C7A0" strokeWidth="10" strokeDasharray="3 4" transform="translate(0 -6)" />
    <path d="M20 40h18v-8h-4v-4h-3v4h-4v-4h-3v4h-4z" fill="#E5C7A0" />
    <path d="M26 40v-6h6v6" fill="#B97A45" />
    <path d="M-10 80q40-10 70 0t70 0v20H-10z" fill={LEAF} />
  </G>
);

const Tet = ({ n }: ArtProps) => (
  <G w={2}>
    <Sky c={n ? '#3A2E6B' : '#FFE3EA'} />
    {[[28, 22, GOLD], [86, 16, PINK], [64, 34, P]].map(([x, y, c], i) => (
      <g key={i} stroke={c as string} strokeWidth="2.5">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d={`M${x} ${y}l0 -9`} transform={`rotate(${a} ${x} ${y})`} />)}
      </g>
    ))}
    <path d="M-10 70q40-14 70-4t70-4v40H-10z" fill="#F3C9B6" />
    <path d="M-6 92q30-30 64-44M20 72q-4-10 2-18M40 60q8-8 16-6" fill="none" stroke="#7A4A2E" strokeWidth="3" />
    {[[22, 54], [10, 76], [36, 66], [56, 54], [46, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={PINK} />)}
  </G>
);

const MidAutumn = () => (
  <G w={2}>
    <Sky c="#24305E" />
    <circle cx="60" cy="38" r="24" fill="#FFE9A8" />
    <circle cx="52" cy="32" r="4" fill="#F6D27A" stroke="none" /><circle cx="68" cy="46" r="3" fill="#F6D27A" stroke="none" />
    <path d="M10 22h1M100 14h1M104 60h1M18 50h1" stroke="#FFF6D0" strokeWidth="3" />
    <Cloud x={20} y={40} />
    <path d="M-10 76q40-12 70 0t70 0v30H-10z" fill="#3B4A7A" />
    {[[16, RED], [100, GOLD]].map(([x, c]) => (
      <g key={x as number}><path d={`M${x} 56v8`} /><ellipse cx={x as number} cy="72" rx="6" ry="8" fill={c as string} /></g>
    ))}
  </G>
);

export const SCENES: Record<string, Scene> = {
  'bg-study': { Body: Study, wall: ['#FCEBD8', '#5B4E6E'] },
  'bg-bamboo': { Body: Bamboo, wall: ['#E4F3E2', '#46566A'] },
  'bg-hoian': { Body: HoiAn, wall: ['#FCEFC7', '#5E5068'] },
  'bg-terrace': { Body: Terrace, wall: ['#EEF6DC', '#4A5468'] },
  'bg-wall': { Body: GreatWall, wall: ['#F6E6D2', '#55506A'] },
  'bg-tet': { Body: Tet, wall: ['#FFE6E8', '#5E4A6C'] },
  'bg-moon': { Body: MidAutumn, wall: ['#E9E6FA', '#3F4670'], ownSky: true },
};

/** Trăng + sao chung cho ban đêm */
export const NightSky = (): ReactNode => (
  <g>
    <rect x="-10" y="-10" width="140" height="110" fill="#1B2350" opacity=".35" />
    <circle cx="92" cy="20" r="10" fill="#FFF1B8" stroke={K} strokeWidth="2" />
    <circle cx="96" cy="17" r="8" fill="#2E3A6B" opacity=".55" />
    <path d="M18 14l1.5 3 3 .5-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.5zM60 10l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.3z" fill="#FFF6D0" />
    <path d="M40 24h1M76 34h1M8 34h1M106 40h1" stroke="#FFF6D0" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);
