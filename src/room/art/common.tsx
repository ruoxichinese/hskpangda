import type { ReactNode } from 'react';

/** Màu chung cho mọi hình vẽ trong Phòng (bám phong cách PandaMascot) */
export const K = '#2B2730';
export const P = 'rgb(var(--c-primary))';
export const S2 = 'rgb(var(--c-secondary))';
export const WOOD = '#D9A066';
export const WOOD2 = '#B97A45';
export const LEAF = '#7CC36A';
export const LEAF2 = '#4E9A3E';
export const RED = '#E8505B';
export const GOLD = '#F6C85F';
export const CREAM = '#FFF6E6';
export const PINK = '#FF9DB8';

export type ArtProps = { n?: boolean };
export type Art = (p: ArtProps) => JSX.Element;

/** Nhóm có viền mực chuẩn: nét 3, bo tròn */
export function G({ children, w = 3, ...rest }: { children: ReactNode; w?: number } & React.SVGProps<SVGGElement>) {
  return <g stroke={K} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" {...rest}>{children}</g>;
}

/** Quầng sáng nhẹ (đèn ban đêm) – gradient duy nhất của Phòng, khai báo bằng <GlowDef /> trong mỗi khung SVG */
export const Glow = ({ x, y, r }: { x: number; y: number; r: number }) => <circle cx={x} cy={y} r={r} fill="url(#pd-glow)" stroke="none" />;
export const GlowDef = () => (
  <defs>
    <radialGradient id="pd-glow"><stop offset="0" stopColor="#FFE6A0" stopOpacity=".75" /><stop offset="1" stopColor="#FFE6A0" stopOpacity="0" /></radialGradient>
  </defs>
);

/** Mắt nhắm cong (thú cưng ngủ) */
export const Sleep = ({ x, y }: { x: number; y: number }) => <path d={`M${x - 4} ${y}q4 3 8 0`} fill="none" stroke={K} strokeWidth="2.2" />;
