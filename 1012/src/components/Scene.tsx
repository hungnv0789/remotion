import type { FC } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Shot, VideoProps } from '../config';
import { Graphics } from './Graphics';
export const Scene: FC<{ shots: Shot[]; starts: number[]; props: VideoProps; speechTo: number }> = ({ shots, starts, props, speechTo }) => {
  const raw = useCurrentFrame();
  const frame = Math.min(raw, Math.max(0, speechTo - 1));
  const { fps } = useVideoConfig();
  const phase = starts.reduce((n, start, i) => frame >= start ? i : n, 0);
  const shot = shots[phase]; const local = frame - starts[phase]; const theme = props.theme; const color = theme[shot.tone || 'accent'];
  const entry = spring({ frame: local, fps, config: { damping: 24, stiffness: 180 } });
  const beat = raw >= speechTo ? 50 : local % 60;
  const zoom = interpolate(beat, [0, 8, 59], [1.025, 1, 1.015], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ transform: `translateY(${(1 - entry) * 25}px)`, opacity: Math.min(1, entry) }}>
    <h1 style={{ fontSize: 64, letterSpacing: -2.5, lineHeight: 1.23, fontWeight: 800, whiteSpace: 'pre-line', margin: '0 0 25px' }}>{shot.title}</h1>
    <div style={{ transform: `scale(${zoom})` }}><Graphics shot={shot} color={color} frame={local} /></div>
    <div style={{ marginTop: 24, padding: '24px 28px', border: `2px solid ${color}35`, borderLeft: `7px solid ${color}`, borderRadius: 22, background: theme.panel }}>
      <div style={{ fontSize: shot.value.length > 18 ? 43 : shot.value.length > 12 ? 60 : shot.value.length > 9 ? 73 : 105, letterSpacing: -3, lineHeight: 1.15, whiteSpace: 'nowrap', fontWeight: 800, color }}>{shot.value}</div>
      <div style={{ color: theme.muted, fontSize: 22, fontWeight: 700, lineHeight: 1.5, marginTop: 13 }}>{shot.label}</div>
    </div>
    <div style={{ marginTop: 24, fontSize: 29, fontWeight: 600, lineHeight: 1.45 }}>{shot.detail}</div>
    <div style={{ marginTop: 27, borderTop: `2px solid ${theme.border}`, borderBottom: `2px solid ${theme.border}`, padding: '15px 0', overflow: 'hidden', whiteSpace: 'nowrap', fontSize: 20, fontWeight: 800, color: theme.accent }}><div style={{ width: 5000, transform: `translateX(${-frame * 1.5 % 1500}px)` }}>{'VỐN NGOẠI  •  LÃI SUẤT MỸ  •  TỶ GIÁ  •  DÒNG TIỀN  •  '.repeat(6)}</div></div>
  </div>;
};
