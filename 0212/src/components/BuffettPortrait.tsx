import type { FC } from 'react';
import { Img, interpolate } from 'remotion';
import type { Shot } from '../config';
import type { Theme } from './UI';
import { CLAMP, mediaSource } from './UI';

export const BuffettPortrait: FC<{
  shot: Shot;
  theme: Theme;
  image: string;
  context: string;
  credit: string;
  frame: number;
}> = ({ shot, theme, image, context, credit, frame }) => (
  <div style={{ height: 440, display: 'flex', background: theme.panel, border: `2px solid ${theme.border}`, borderRadius: 28, overflow: 'hidden', boxSizing: 'border-box' }}>
    <div style={{ position: 'relative', width: '44%', flexShrink: 0, overflow: 'hidden', background: '#242126' }}>
      <Img src={mediaSource(image)} alt={shot.nodes[0]} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transform: `scale(${interpolate(frame,[0,180],[1,1.045],CLAMP)})`, transformOrigin: 'center 35%' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '35px 15px 14px', fontSize: 17, color: 'white', background: 'linear-gradient(transparent,#16111DD9)' }}>{context}</div>
    </div>
    <div style={{ padding: '30px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0, flex: 1 }}>
      <div style={{ width: 55, height: 5, background: theme.accent, borderRadius: 5, marginBottom: 25 }} />
      <div style={{ color: theme.accent, fontSize: 24, fontWeight: 800, letterSpacing: 1.5, lineHeight: 1.4 }}>{shot.nodes[0]}</div>
      <div style={{ color: theme.text, whiteSpace: 'pre-line', fontSize: (shot.nodes[1]?.length || 0) <= 3 ? 106 : 47, lineHeight: 1.16, fontWeight: 800, letterSpacing: -2, margin: '18px 0' }}>{shot.nodes[1]}</div>
      <div style={{ fontSize: 22, lineHeight: 1.5, color: theme.muted, fontWeight: 600 }}>{shot.nodes[2]}</div>
      <div style={{ marginTop: 25, fontSize: 15, color: theme.muted, lineHeight: 1.4 }}>{credit}</div>
    </div>
  </div>
);
