import recording from './data/voiceover.json';
import editorial from './data/editorial.json';
import mix from '../public/audio/2911/mix-calibration.json';

export const VIDEO = { fps: 30, width: 1080, height: 1920 } as const;
export const SCENE_IDS = editorial.map(scene => scene.id);
export type SceneId = (typeof SCENE_IDS)[number];
export type GraphicKind = 'flow' | 'bars' | 'line' | 'cards' | 'timeline' | 'comparison' | 'chip' | 'globe' | 'factory' | 'donut' | 'gold' | 'quotes' | 'tariffs' | 'support';
export type Shot = {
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
  issue: '29 / 11',
  showCaptions: true,
  theme: {
    background: '#F8F3FD', panel: '#FFFFFF', text: '#2B163E',
    muted: '#7B6B89', accent: '#8229e3', teal: '#197D7B',
    border: '#E6D9F1', danger: '#CE4567',
  },
  audio: {
    voiceover: recording.audioSrc, playbackRate: 1, volume: .82,
    music: 'audio/2911/finance-news.wav', musicVolume: mix.musicVolume,
    musicDuck: mix.duckFactor, sting: 'audio/2911/news-sting.wav',
    stingVolume: .22, source: '2911.mp3',
  },
  timing: {
    voiceoverStartSeconds: .2, endingHoldSeconds: .8,
    audioDurationSeconds: recording.durationSeconds, recording,
  },
  production: { shotSeconds: 3 },
  assets: [{
    id: 'news-graphics', source: 'src/components/NewsGraphics.tsx',
    license: 'Original SVG/React stock-market news illustrations',
  }],
  copy: {
    sections: editorial.map(scene => scene.section),
    footer: 'VN-INDEX / THUẾ QUAN / DÒNG TIỀN',
    keywords: ['VN-Index', '3,42%', '1,49%', '35%', '20%', '1.600', 'thuế', 'đàm', 'phán', 'dòng', 'tiền'],
    ticker: 'VN-INDEX  •  THUẾ QUAN  •  ĐÀM PHÁN  •  VÙNG HỖ TRỢ  •  DÒNG TIỀN  •  ',
    scenes: editorial.map(scene => scene.shots) as Shot[][],
  },
};
export type VideoProps = typeof defaultProps;
