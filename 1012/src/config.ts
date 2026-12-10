import production from './data/production.json';
export type Shot = { anchor: string; title: string; value: string; label: string; detail: string; graphic: 'bars' | 'comparison' | 'flow' | 'bank' | 'globe' | 'trend' | 'cards'; nodes: string[]; metrics: string[]; values: number[]; note: string; tone?: 'accent' | 'teal' | 'danger' };
export const VIDEO = { fps: 30, width: 1080, height: 1920 } as const;
export const defaultProps = {
  brand: 'TÀI CHÍNH • DÒNG VỐN', issue: 'THỊ TRƯỜNG / VĨ MÔ',
  theme: { background: '#F8F3FD', panel: '#FFFFFF', text: '#2B163E', muted: '#7B6B89', accent: '#8229e3', teal: '#197D7B', danger: '#CE4567', border: '#E6D9F1' },
  audio: { source: 'audio/1012/1012.mp3', music: 'audio/1012/finance-news.wav', musicVolume: production.musicVolume, voiceVolume: .82 },
  introSeconds: .2, endingHoldSeconds: .8, production,
};
export type VideoProps = typeof defaultProps;
