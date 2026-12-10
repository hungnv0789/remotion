import { useEffect, useState, type FC } from 'react';
import { AbsoluteFill, Html5Audio, Sequence, continueRender, delayRender, cancelRender, interpolate, useCurrentFrame } from 'remotion';
import '@fontsource/be-vietnam-pro/latin-400.css';
import '@fontsource/be-vietnam-pro/vietnamese-400.css';
import '@fontsource/be-vietnam-pro/latin-600.css';
import '@fontsource/be-vietnam-pro/vietnamese-600.css';
import '@fontsource/be-vietnam-pro/latin-700.css';
import '@fontsource/be-vietnam-pro/vietnamese-700.css';
import '@fontsource/be-vietnam-pro/latin-800.css';
import '@fontsource/be-vietnam-pro/vietnamese-800.css';
import { staticFile } from 'remotion';
import type { VideoProps, Shot } from './config';
import { Scene } from './components/Scene';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const MainVideo: FC<VideoProps> = (props) => {
  const f = useCurrentFrame(); const { production: p, theme: t } = props;
  const [font] = useState(() => delayRender('Phông tiếng Việt'));
  useEffect(() => { Promise.all([400, 600, 700, 800].map(w => document.fonts.load(`${w} 32px "Be Vietnam Pro"`, 'Tài chính dòng vốn tỷ giá'))).then(() => continueRender(font)).catch(cancelRender); }, [font]);
  const cue = p.captions.find(c => f >= c.from && f < c.to);
  return <AbsoluteFill style={{ background: t.background, color: t.text, fontFamily: '"Be Vietnam Pro", sans-serif', overflow: 'hidden' }}>
    <AbsoluteFill style={{ backgroundImage: 'linear-gradient(#8229e306 1px, transparent 1px),linear-gradient(90deg,#8229e306 1px,transparent 1px)', backgroundSize: '108px 108px' }} />
    <div style={{ position: 'absolute', top: 94, left: 76, right: 124, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: t.accent }}><div style={{ borderLeft: `4px solid ${t.accent}`, padding: '13px 16px', fontSize: 23, fontWeight: 800, letterSpacing: 1.5 }}>{props.brand}</div><span style={{ fontSize: 19, color: t.muted }}>{props.issue}</span></div>
    {p.scenes.map((scene, i) => <Sequence key={scene.id} name={scene.section} from={scene.from} durationInFrames={scene.to - scene.from}>
      <AbsoluteFill style={{ opacity: interpolate(f - scene.from, [0, 5], [0, 1], clamp), transform: `scale(${interpolate(f - scene.from, [0, 9], [1.06, 1], clamp)})`, filter: `blur(${interpolate(f - scene.from, [0, 6], [5, 0], clamp)}px)` }}>
        <div style={{ position: 'absolute', top: 221, left: 76, right: 124, fontSize: 21, color: t.accent, fontWeight: 700, letterSpacing: 1 }}><span style={{ padding: '8px 12px', border: `1px solid ${t.accent}55`, borderRadius: 9, marginRight: 17 }}>{String(i + 1).padStart(2, '0')}</span>{scene.section}</div>
        <div style={{ position: 'absolute', top: 340, bottom: 500, left: 76, right: 124, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Scene shots={scene.shots as Shot[]} starts={scene.starts} props={props} speechTo={scene.speechTo - scene.from} /></div>
      </AbsoluteFill>
    </Sequence>)}
    {cue && <div style={{ position: 'absolute', bottom: 226, left: 76, right: 124, height: 211, padding: '25px 28px', boxSizing: 'border-box', background: '#24143EF5', border: `1px solid ${t.border}`, borderRadius: 19, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 37, lineHeight: 1.4, fontWeight: 600 }}><div>{cue.words.map((w, i) => <span key={i} style={{ color: f >= w.from && f < w.to ? '#E3CAFF' : '#FFFFFF' }}>{i ? ' ' : ''}{w.text}</span>)}</div></div>}
    <div style={{ position: 'absolute', bottom: 191, left: 76, right: 124, height: 4, background: t.border }}><div style={{ width: `${f / (p.durationInFrames - 1) * 100}%`, height: '100%', background: t.accent }} /></div>
    <div style={{ position: 'absolute', bottom: 145, left: 76, right: 124, fontSize: 17, color: t.muted, display: 'flex', justifyContent: 'space-between' }}><span>VỐN NGOẠI / TỶ GIÁ / TĂNG TRƯỞNG</span><span>{Math.floor(f / 1800)}:{String(Math.floor(f / 30) % 60).padStart(2, '0')} / {Math.floor(p.durationInFrames / 1800)}:{String(Math.floor(p.durationInFrames / 30) % 60).padStart(2, '0')}</span></div>
    <AbsoluteFill style={{ pointerEvents: 'none', background: 'white', opacity: interpolate(f, [0, 2, 10], [.9, .5, 0], clamp) }} />
    <Html5Audio src={staticFile(props.audio.music)} volume={frame => props.audio.musicVolume * interpolate(frame, [0, 24, p.durationInFrames - 36, p.durationInFrames], [0, 1, 1, 0], clamp) * (p.captions.some(c => frame >= c.from - 4 && frame <= c.to + 4) ? .65 : 1)} />
    <Sequence from={6}><Html5Audio src={staticFile(props.audio.source)} volume={props.audio.voiceVolume} /></Sequence>
  </AbsoluteFill>;
};
