import recording from './data/voiceover.json';
import editorial from './data/editorial.json';
import mix from '../public/audio/0212/mix-calibration.json';

export const VIDEO = { fps: 30, width: 1080, height: 1920 } as const;
export const SCENE_IDS = editorial.map(scene => scene.id);
export type SceneId = (typeof SCENE_IDS)[number];
export type GraphicKind = 'flow' | 'bars' | 'line' | 'cards' | 'timeline' | 'comparison' | 'chip' | 'globe' | 'factory' | 'donut' | 'gold' | 'quotes' | 'tariffs' | 'support' | 'portrait';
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
  brand: 'TÀI CHÍNH • NHÂN VẬT',
  issue: '02 / 12',
  showCaptions: true,
  theme: {
    background: '#F8F3FD', panel: '#FFFFFF', text: '#2B163E',
    muted: '#7B6B89', accent: '#8229e3', teal: '#197D7B',
    border: '#E6D9F1', danger: '#CE4567',
  },
  audio: {
    voiceover: recording.audioSrc, playbackRate: 1, volume: .82,
    music: 'audio/0212/finance-news.wav', musicVolume: mix.musicVolume,
    musicDuck: mix.duckFactor, sting: 'audio/0212/news-sting.wav',
    stingVolume: .22, source: '0212.mp3',
  },
  timing: {
    voiceoverStartSeconds: .2, endingHoldSeconds: .8,
    audioDurationSeconds: recording.durationSeconds, recording,
  },
  production: { shotSeconds: 3 },
  images: { buffett: 'images/warren-buffett.jpg' },
  assets: [{
    id: 'news-graphics', source: 'src/components/NewsGraphics.tsx',
    license: 'Original SVG/React financial news illustrations',
  }, {
    id: 'buffett-portrait', source: 'public/images/warren-buffett.jpg',
    license: 'Public domain (PD-USGov), USA International Trade Administration / Wikimedia Commons',
  }],
  copy: {
    sections: editorial.map(scene => scene.section),
    footer: 'WARREN BUFFETT / ĐẦU TƯ / DI SẢN',
    keywords: ['Warren', 'Buffett', 'Berkshire', 'Hathaway', '96', '1.000', '200', '76', 'tỷ', 'USD', 'giá', 'trị', 'thiện', 'nguyện'],
    photoContext: 'Ảnh tư liệu • 2015',
    photoCredit: 'ITA / Wikimedia Commons',
    ticker: 'WARREN BUFFETT  •  BERKSHIRE HATHAWAY  •  ĐẦU TƯ GIÁ TRỊ  •  DI SẢN CHO ĐI  •  ',
    scenes: editorial.map(scene => scene.shots) as Shot[][],
  },
};
export type VideoProps = typeof defaultProps;
