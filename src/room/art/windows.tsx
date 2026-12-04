/** Cửa sổ: khung vẽ đè lên cảnh (phông nền) nhìn qua ô cửa. Ô 100×100. */
import type { ReactNode } from 'react';
import { G, GOLD, LEAF, P, PINK, WOOD, WOOD2, type Art } from './common';

export interface WindowStyle { Frame: Art; clip: ReactNode; box: [number, number, number, number] }

const DefaultFrame: Art = () => (
  <G>
    <rect x="12" y="6" width="76" height="74" rx="4" fill="none" stroke={WOOD2} strokeWidth="6" />
    <rect x="12" y="6" width="76" height="74" rx="4" fill="none" />
    <path d="M50 8v70M14 43h72" stroke="#fff" strokeWidth="4" />
    <rect x="6" y="78" width="88" height="8" rx="3" fill={WOOD} />
    <path d="M10 2h28q-6 40 0 70H10z" fill={P} opacity=".9" />
    <path d="M90 2H62q6 40 0 70h28z" fill={P} opacity=".9" />
    <path d="M4 2h92" strokeWidth="4" />
  </G>
);

const ShutterFrame: Art = () => (
  <G>
    <rect x="24" y="10" width="52" height="66" fill="none" stroke={WOOD2} strokeWidth="5" />
    <path d="M50 10v66" stroke="#fff" strokeWidth="3" />
    {[4, 76].map((x) => (
      <g key={x}>
        <rect x={x} y="8" width="20" height="70" rx="2" fill="#3FA796" />
        <path d={`M${x + 3} 18h14M${x + 3} 28h14M${x + 3} 38h14M${x + 3} 48h14M${x + 3} 58h14M${x + 3} 68h14`} strokeWidth="2" />
      </g>
    ))}
    <rect x="18" y="76" width="64" height="12" rx="3" fill={WOOD} />
    <circle cx="30" cy="74" r="5" fill={PINK} /><circle cx="42" cy="72" r="5" fill="#fff" /><circle cx="58" cy="73" r="5" fill={PINK} /><circle cx="70" cy="74" r="5" fill={GOLD} />
    <path d="M36 78q2-6 6-6M64 78q-2-6-6-6" fill="none" stroke={LEAF} />
  </G>
);

const MoonFrame: Art = () => (
  <G>
    <circle cx="50" cy="46" r="40" fill="none" stroke={WOOD2} strokeWidth="8" />
    <circle cx="50" cy="46" r="44" fill="none" />
    <circle cx="50" cy="46" r="36" fill="none" />
    <path d="M14 46h8M78 46h8M50 10v-2" strokeWidth="2" />
    <rect x="12" y="88" width="76" height="8" rx="3" fill={WOOD} />
  </G>
);

export const WINDOWS: Record<string, WindowStyle> = {
  'window-default': { Frame: DefaultFrame, clip: <rect x="12" y="6" width="76" height="74" rx="4" />, box: [12, 6, 76, 74] },
  'window-shutter': { Frame: ShutterFrame, clip: <rect x="24" y="10" width="52" height="66" />, box: [24, 10, 52, 66] },
  'window-moon': { Frame: MoonFrame, clip: <circle cx="50" cy="46" r="38" />, box: [12, 8, 76, 76] },
};
