import recording from './data/voiceover.json';
import editorial from './data/editorial.json';
import mix from '../public/audio/0712/mix-calibration.json';

export const VIDEO = { fps: 30, width: 1080, height: 1920 } as const;
export const SCENE_IDS = editorial.map(scene => scene.id);
export type SceneId = (typeof SCENE_IDS)[number];
export type GraphicKind = 'flow' | 'bars' | 'line' | 'cards' | 'timeline' | 'comparison' | 'chip' | 'globe' | 'factory' | 'donut' | 'gold' | 'quotes' | 'tariffs' | 'support' | 'bank' | 'zones' | 'ldr';
export type Shot = {
  counter?: { target: number; suffix: string; decimals?: number };
  anchor: string;
  title: string;
  value: string;
  label: string;
  detail: string;
  graphic: GraphicKind;
  tone?: 'danger' | 'teal' | 'accent';
  focus?: string;
  headers?: string[];
  nodes: string[];
  values: number[];
  metrics: string[];
  note: string;
};

export const defaultProps = {
  brand: 'TÀI CHÍNH • CHỨNG KHOÁN',
  issue: 'THÁNG 12 / 2026',
  showCaptions: true,
  theme: {
    background: '#F8F3FD', panel: '#FFFFFF', text: '#2B163E',
    muted: '#7B6B89', accent: '#8229e3', teal: '#197D7B',
    border: '#E6D9F1', danger: '#CE4567',
  },
  audio: {
    voiceover: recording.audioSrc, playbackRate: 1, volume: .82,
    music: 'audio/0712/finance-news.wav', musicVolume: mix.musicVolume,
    musicDuck: mix.duckFactor, sting: 'audio/0712/news-sting.wav',
    stingVolume: .22, whoosh: 'audio/0712/whoosh.wav', whooshVolume: .12, source: '0712.mp3',
  },
  timing: {
    voiceoverStartSeconds: .2, endingHoldSeconds: .8,
    audioDurationSeconds: recording.durationSeconds, recording,
  },
  production: { shotSeconds: 2 },
  assets: [{
    id: 'news-graphics', source: 'src/components/NewsGraphics.tsx',
    license: 'Original SVG/React stock-market news illustrations',
  }],
  copy: {
    sections: editorial.map(scene => scene.section),
    footer: 'VN-INDEX / THANH KHOẢN / KỊCH BẢN',
    keywords: ['VN-Index', 'LDR', 'Fed', '97.700', '1.640', '1.720', 'thanh', 'khoản', 'dòng', 'tiền'],
    ticker: 'VN-INDEX  •  THÁNG 12 / 2026  •  THANH KHOẢN  •  VÙNG HỖ TRỢ  •  DÒNG TIỀN  •  ',
    scenes: editorial.map(scene => scene.shots) as Shot[][],
  },
};
export type VideoProps = typeof defaultProps;
