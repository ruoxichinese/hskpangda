/** Đồ thường: bàn, ghế, giường, sô pha, cây, mèo, chó, đồ trên kệ, thảm. Mỗi hình vẽ trong ô 100×100. */
import { CREAM, G, Glow, GOLD, K, LEAF, LEAF2, P, PINK, RED, Sleep, WOOD, WOOD2, type Art } from './common';

export const Desk: Art = () => (
  <G>
    <path d="M16 58v38M84 58v38" strokeWidth="5" />
    <rect x="6" y="46" width="88" height="12" rx="4" fill={WOOD} />
    <rect x="56" y="58" width="26" height="18" rx="3" fill={WOOD2} />
    <circle cx="69" cy="67" r="2" fill={K} />
  </G>
);

export const Chair: Art = () => (
  <G>
    <path d="M30 60v36M70 60v36M32 62V20" strokeWidth="5" />
    <rect x="22" y="14" width="22" height="46" rx="8" fill={WOOD} />
    <rect x="22" y="54" width="56" height="12" rx="5" fill={WOOD} />
    <rect x="26" y="46" width="44" height="10" rx="5" fill={P} />
  </G>
);

export const Bed: Art = () => (
  <G>
    <rect x="4" y="34" width="14" height="62" rx="5" fill={WOOD2} />
    <rect x="12" y="58" width="84" height="26" rx="6" fill={CREAM} />
    <rect x="20" y="46" width="26" height="16" rx="8" fill="#fff" />
    <path d="M44 56h52v24a6 6 0 0 1-6 6H44z" fill={P} />
    <path d="M58 64q8 6 16 0M76 70q8 6 16 0" fill="none" stroke="#fff" strokeWidth="2.5" />
    <path d="M18 84v12M90 86v10" strokeWidth="5" />
  </G>
);

export const Sofa: Art = () => (
  <G>
    <rect x="10" y="38" width="80" height="34" rx="12" fill="#F7B2A5" />
    <rect x="4" y="52" width="18" height="34" rx="8" fill="#F7B2A5" />
    <rect x="78" y="52" width="18" height="34" rx="8" fill="#F7B2A5" />
    <rect x="20" y="62" width="60" height="22" rx="6" fill="#FBCFC4" />
    <rect x="28" y="44" width="18" height="18" rx="6" fill={P} transform="rotate(-8 37 53)" />
    <path d="M14 86v10M86 86v10" strokeWidth="5" />
  </G>
);

export const Tree: Art = () => (
  <G>
    <path d="M50 70V40" strokeWidth="4" />
    <circle cx="36" cy="34" r="18" fill={LEAF} />
    <circle cx="64" cy="30" r="20" fill={LEAF} />
    <circle cx="50" cy="16" r="15" fill="#9AD78A" />
    <path d="M32 70h36l-5 28H37z" fill="#E59A6E" />
    <path d="M30 70h40" strokeWidth="4" />
  </G>
);

export const Cat: Art = () => (
  <G>
    <ellipse cx="50" cy="84" rx="36" ry="14" fill="#F4B860" />
    <path d="M84 84q12-2 6-14" fill="none" stroke={K} strokeWidth="7" />
    <path d="M84 84q12-2 6-14" fill="none" stroke="#F4B860" strokeWidth="3.5" />
    <circle cx="30" cy="76" r="15" fill="#F4B860" />
    <path d="M19 66l2-12 9 7M33 61l9-7 1 12" fill="#F4B860" />
    <Sleep x={25} y={77} /><Sleep x={36} y={77} />
    <ellipse cx="22" cy="83" rx="4" ry="2.5" fill={PINK} stroke="none" />
    <path d="M56 76q6 3 12 0M62 86q6 3 12 0" fill="none" stroke="#D98A30" />
  </G>
);

export const Dog: Art = () => (
  <G>
    <ellipse cx="52" cy="82" rx="24" ry="16" fill="#fff" />
    <circle cx="50" cy="52" r="20" fill="#fff" />
    <ellipse cx="31" cy="54" rx="7" ry="14" fill={WOOD2} transform="rotate(18 31 54)" />
    <ellipse cx="69" cy="54" rx="7" ry="14" fill={WOOD2} transform="rotate(-18 69 54)" />
    <circle cx="43" cy="50" r="2.6" fill={K} /><circle cx="57" cy="50" r="2.6" fill={K} />
    <ellipse cx="50" cy="58" rx="4" ry="3" fill={K} />
    <path d="M38 72h24" stroke={P} strokeWidth="5" />
    <ellipse cx="42" cy="96" rx="7" ry="4" fill="#fff" /><ellipse cx="62" cy="96" rx="7" ry="4" fill="#fff" />
    <circle cx="39" cy="57" r="3" fill={PINK} stroke="none" /><circle cx="61" cy="57" r="3" fill={PINK} stroke="none" />
  </G>
);

export const Cup: Art = () => (
  <G>
    <path d="M40 36q-6-8 0-16M52 34q-6-8 0-16" fill="none" stroke="#C9C2D0" />
    <path d="M24 46h46l-5 46H29z" fill="#fff" />
    <path d="M70 56q14 0 12 14t-15 8" fill="none" strokeWidth="5" />
    <path d="M30 64h34" stroke={P} strokeWidth="6" />
    <ellipse cx="47" cy="97" rx="30" ry="3" fill="#E8DFF0" />
  </G>
);

export const Books: Art = () => (
  <G>
    <rect x="14" y="78" width="72" height="18" rx="3" fill="#7FB7E6" />
    <rect x="20" y="60" width="62" height="18" rx="3" fill={GOLD} />
    <rect x="16" y="42" width="66" height="18" rx="3" fill={P} />
    <path d="M24 50h40M30 68h40M22 86h50" stroke="#fff" strokeWidth="2.5" />
    <path d="M60 42V26l8 6 8-6v16" fill={RED} />
  </G>
);

export const Computer: Art = () => (
  <G>
    <rect x="12" y="20" width="76" height="52" rx="6" fill="#ECE6F2" />
    <rect x="19" y="27" width="62" height="38" rx="3" fill="#8FD3E8" />
    <text x="50" y="54" textAnchor="middle" fontSize="20" fill="#fff" stroke="none" fontFamily="Noto Sans SC, sans-serif">你好</text>
    <path d="M42 72l-4 16h24l-4-16" fill="#D7CFE0" />
    <path d="M30 90h40" strokeWidth="5" />
  </G>
);

export const TV: Art = () => (
  <G>
    <path d="M38 22l12 12 12-12" fill="none" />
    <rect x="10" y="34" width="80" height="54" rx="10" fill={WOOD} />
    <rect x="18" y="41" width="52" height="40" rx="6" fill="#A9E2C9" />
    <circle cx="80" cy="50" r="4" fill={GOLD} /><circle cx="80" cy="64" r="4" fill={P} />
    <path d="M24 92l-4 6M76 92l4 6" strokeWidth="4" />
    <circle cx="44" cy="61" r="9" fill="#fff" />
  </G>
);

export const Lamp: Art = ({ n }) => (
  <G>
    {n && <Glow x={52} y={44} r={42} />}
    <path d="M30 96h40" strokeWidth="6" />
    <path d="M50 94V54" strokeWidth="5" />
    <path d="M28 56L38 20h28l10 36z" fill={n ? '#FFE48A' : P} />
    <path d="M44 56v8" />
  </G>
);

export const Fruit: Art = () => (
  <G>
    <path d="M10 78h80q-4 18-40 18T10 78z" fill="#fff" />
    <circle cx="34" cy="68" r="12" fill={RED} />
    <circle cx="60" cy="68" r="12" fill="#FFA94D" />
    <circle cx="47" cy="56" r="11" fill={GOLD} />
    <path d="M34 56q2-6 6-6M47 45q0-6 4-7" fill="none" stroke={LEAF2} />
    <ellipse cx="72" cy="60" rx="6" ry="4" fill={LEAF} transform="rotate(-30 72 60)" />
  </G>
);

export const RugRound: Art = () => (
  <G>
    <ellipse cx="50" cy="30" rx="48" ry="18" fill="#F8D9C4" />
    <ellipse cx="50" cy="30" rx="36" ry="12" fill="none" stroke={P} strokeWidth="3.5" strokeDasharray="6 5" />
    <ellipse cx="50" cy="30" rx="20" ry="6" fill="#FBE8DA" stroke="none" />
  </G>
);
