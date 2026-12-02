import recording from './data/voiceover.json';
import editorial from './data/editorial.json';
import mix from '../public/audio/0212-1/mix-calibration.json';

export const VIDEO = { fps: 30, width: 1080, height: 1920 } as const;
export const SCENE_IDS = editorial.map(scene => scene.id);
export type SceneId = (typeof SCENE_IDS)[number];
export type GraphicKind = 'flow' | 'bars' | 'line' | 'cards' | 'timeline' | 'comparison' | 'chip' | 'globe' | 'factory' | 'donut' | 'gold' | 'quotes' | 'tariffs' | 'support' | 'portrait' | 'profitRun' | 'filterList' | 'sectorList' | 'notice';
export type Shot = {
  anchor: string;
  title: string;
  value: string;
  label: string;
  detail: string;
  graphic: GraphicKind;
  tone?: 'danger' | 'teal' | 'accent';
  focus?: string;
  highlight?: number;
  headers?: string[];
  nodes: string[];
  values: number[];
  metrics: string[];
  note: string;
};

export const defaultProps = {
  brand: 'ĐẦU TƯ • PHÂN TÍCH',
  issue: '5 TIÊU CHÍ',
  showCaptions: true,
  theme: {
    background: '#F8F3FD', panel: '#FFFFFF', text: '#2B163E',
    muted: '#7B6B89', accent: '#8229e3', teal: '#197D7B',
    border: '#E6D9F1', danger: '#CE4567',
  },
  audio: {
    voiceover: recording.audioSrc, playbackRate: 1, volume: .82,
    music: 'audio/0212-1/finance-news.wav', musicVolume: mix.musicVolume,
    musicDuck: mix.duckFactor, sting: 'audio/0212-1/news-sting.wav',
    stingVolume: .22, source: '0212-1.mp3',
  },
  timing: {
    voiceoverStartSeconds: .2, endingHoldSeconds: 1.2,
    audioDurationSeconds: recording.durationSeconds, recording,
  },
  production: { shotSeconds: 3 },
  images: { buffett: 'images/warren-buffett.jpg' },
  assets: [{
    id: 'news-graphics', source: 'src/components/NewsGraphics.tsx',
    license: 'Original SVG/React stock-screening illustrations',
  }, { id: 'buffett-portrait', source: 'public/images/warren-buffett.jpg', license: 'Public domain (PD-USGov), USA International Trade Administration / Wikimedia Commons' }],
  copy: {
    sections: editorial.map(scene => scene.section),
    sectionNumbers: ['5 BỘ LỌC','01','02','03','04','05','KẾT QUẢ','CTA'],
    photoContext: 'Ảnh tư liệu • 2015', photoCredit: 'ITA / Wikimedia Commons',
    filters: [
      { id: 'roe', number: '01', name: 'Sinh lời vốn chủ', condition: 'ROE > 15%' },
      { id: 'debt', number: '02', name: 'Nợ vay / Vốn chủ', condition: '< 0,5 lần' },
      { id: 'profit', number: '03', name: 'Có lãi liên tiếp', condition: '≥ 5 năm' },
      { id: 'cashflow', number: '04', name: 'CFO / LNST', condition: '≥ 0,8' },
      { id: 'valuation', number: '05', name: 'Định giá P/E', condition: '< 15' },
    ],
    sectors: [
      { id: 'food', name: 'THỰC PHẨM – ĐỒ UỐNG', tickers: ['VNM','SAB'] },
      { id: 'transport', name: 'VẬN TẢI', tickers: ['HAH'] },
      { id: 'chemicals', name: 'HÓA CHẤT', tickers: ['DCM'] },
      { id: 'electricity', name: 'ĐIỆN', tickers: ['NT2','QTP','TV1','TV2'] },
    ],
    screenNote: 'SÀNG LỌC SƠ BỘ • CẦN KIỂM CHỨNG DỮ LIỆU',
    notice: { label: 'LƯU Ý ĐẦU TƯ', title: 'SÀNG LỌC CHỈ LÀ BƯỚC ĐẦU', lead: 'Đây không phải là lời khuyên đầu tư.', body: 'Các mã cổ phiếu chỉ là kết quả sàng lọc sơ bộ, cần kiểm chứng dữ liệu và phân tích thêm trước khi ra quyết định.' },
    footer: 'BỘ LỌC / DOANH NGHIỆP / ĐỊNH GIÁ',
    keywords: ['ROE','15%','0,5','5','0,8','P/E','VNM','SAB','HAH','DCM','NT2','QTP','TV1','TV2','tiền','thật'],
    ticker: 'ROE  •  NỢ VAY  •  LỢI NHUẬN  •  DÒNG TIỀN THẬT  •  ĐỊNH GIÁ  •  ',
    scenes: editorial.map(scene => scene.shots) as Shot[][],
  },
};
export type VideoProps = typeof defaultProps;
