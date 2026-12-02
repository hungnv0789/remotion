import type { FC } from 'react';
import { interpolate } from 'remotion';
import type { VideoProps } from '../config';
import { CLAMP } from './UI';

type PanelProps = { theme: VideoProps['theme']; frame: number };
const panel = (theme: VideoProps['theme']) => ({ height: 440, borderRadius: 28, border: `2px solid ${theme.border}`, background: theme.panel, boxSizing: 'border-box' as const, overflow: 'hidden' });

export const FilterChecklist: FC<PanelProps & { filters: VideoProps['copy']['filters'] }> = ({ theme, frame, filters }) => (
  <div style={{ ...panel(theme), padding: 25, display: 'flex', flexDirection: 'column', gap: 10 }}>
    {filters.map((filter, i) => <div key={filter.id} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px', borderRadius: 14, background: `${theme.accent}08`, border: `1px solid ${theme.border}`, opacity: interpolate(frame,[i*3,i*3+10],[.25,1],CLAMP) }}>
      <span style={{ fontSize: 20, fontWeight: 800, color: theme.accent, width: 30 }}>{filter.number}</span>
      <span style={{ flex: 1, fontWeight: 600, fontSize: 24 }}>{filter.name}</span>
      <span style={{ fontSize: 30, fontWeight: 800, color: theme.accent }}>{filter.condition}</span>
    </div>)}
  </div>
);

export const SectorList: FC<PanelProps & { rows: VideoProps['copy']['sectors']; highlight?: number; note: string }> = ({ theme, frame, rows, highlight, note }) => (
  <div style={{ ...panel(theme), padding: '22px 24px 17px', display: 'flex', flexDirection: 'column', gap: 11 }}>
    {rows.map((row,i) => <div key={row.id} style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 15px', gap: 10, borderRadius: 14, border: `2px solid ${highlight===i?theme.accent:theme.border}`, background: highlight===i?`${theme.accent}0C`:theme.panel, opacity: interpolate(frame,[i*2,i*2+8],[.4,1],CLAMP) }}>
      <div style={{ width: 293, fontSize: 21, fontWeight: 700, lineHeight: 1.35, flexShrink: 0 }}>{row.name}</div>
      <div style={{ display: 'flex', gap: 8, flex: 1 }}>{row.tickers.map(ticker => <span key={ticker} style={{ fontSize: 26, fontWeight: 800, padding: '9px 11px', borderRadius: 10, background: highlight===i?theme.accent:`${theme.accent}10`, color: highlight===i?'#FFFFFF':theme.accent, minWidth: 57, textAlign: 'center' }}>{ticker}</span>)}</div>
    </div>)}
    <div style={{ fontSize: 17, fontWeight: 600, color: theme.muted, paddingTop: 2 }}>{note}</div>
  </div>
);

export const InvestmentNotice: FC<PanelProps & { notice: VideoProps['copy']['notice'] }> = ({ theme, notice }) => (
  <div style={{ ...panel(theme), padding: '30px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: `linear-gradient(135deg,#FFFFFF,${theme.accent}08)` }}>
    <div style={{ fontSize: 21, letterSpacing: 2, fontWeight: 800, color: theme.accent, marginBottom: 17 }}>{notice.label}</div>
    <div style={{ fontSize: 36, lineHeight: 1.2, fontWeight: 800, marginBottom: 19 }}>{notice.title}</div>
    <div style={{ fontSize: 30, lineHeight: 1.4, fontWeight: 700, marginBottom: 14 }}>{notice.lead}</div>
    <div style={{ fontSize: 29, lineHeight: 1.45, color: theme.muted, fontWeight: 500 }}>{notice.body}</div>
  </div>
);
