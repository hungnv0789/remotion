import type { FC } from 'react';
import { interpolate } from 'remotion';
import type { Shot } from '../config';
export const Graphics: FC<{ shot: Shot; frame: number; color: string }> = ({ shot, frame, color }) => {
  const p = interpolate(frame, [0, 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const L = ({ x, y, text, size = 25, fill = '#2B163E' }: { x: number; y: number; text: string; size?: number; fill?: string }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={fill}>{text}</text>;
  const Panel = ({ x, y, w = 330, h = 250 }: { x: number; y: number; w?: number; h?: number }) => <rect x={x} y={y} width={w} height={h} rx={22} fill="white" stroke="#E6D9F1" strokeWidth={2} />;
  return <svg viewBox="0 0 880 430" style={{ width: '100%', height: 420 }} role="img" aria-label={shot.nodes.join(' — ')}>
    <defs><linearGradient id="news-bg"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#EFE3FC" /></linearGradient></defs>
    <rect x={2} y={2} width={876} height={426} rx={30} fill="url(#news-bg)" stroke="#E6D9F1" strokeWidth={2} />
    {shot.graphic === 'bars' && <g>
      {[0, 1, 2, 3].map(i => <path key={i} d={`M75 ${80 + i * 80}H805`} stroke="#E6D9F1" />)}
      {shot.values.map((v, i) => { const step = 700 / shot.values.length; const x = 95 + step * i; const h = v / Math.max(1, ...shot.values) * 220 * p; return <g key={i}><rect x={x} y={330 - h} width={step - 50} height={h} rx={12} fill={i % 2 ? '#197D7B' : color} /><L x={x + (step - 50) / 2} y={310 - h} text={shot.metrics[i]} size={30} fill={color} /><L x={x + (step - 50) / 2} y={375} text={shot.nodes[i]} size={22} /></g>; })}
    </g>}
    {shot.graphic === 'comparison' && <g>{shot.nodes.slice(0, 2).map((n, i) => <g key={i}><Panel x={65 + 400 * i} y={65} h={285} /><L x={230 + 400 * i} y={128} text={n} size={25} /><L x={230 + 400 * i} y={240} text={shot.metrics[i]} size={shot.metrics[i].length > 9 ? 32 : 44} fill={i ? '#197D7B' : color} /><path d={`M${120 + 400 * i} 290h220`} stroke={i ? '#197D7B' : color} strokeWidth={6} /></g>)}</g>}
    {shot.graphic === 'flow' && <g>
      <path d="M240 135H640M440 135V280M190 280H690" fill="none" stroke={color} strokeWidth={6} opacity={.2} />
      {[0, 1, 2, 3].map(i => <circle key={i} cx={250 + ((frame * 3 + i * 96) % 385)} cy={135} r={8} fill={color} />)}
      {shot.nodes.slice(0, 5).map((n, i) => { const x = i < 2 ? 60 + i * 500 : 55 + (i - 2) * 275; const y = i < 2 ? 85 : 280; const w = i < 2 ? 260 : 220; return <g key={i}><Panel x={x} y={y} w={w} h={90} /><L x={x + w / 2} y={y + 56} text={n} size={22} fill={color} /></g>; })}
    </g>}
    {shot.graphic === 'bank' && <g>
      <path d="M200 140L440 47L680 140Z" fill={`${color}15`} stroke={color} strokeWidth={4} /><L x={440} y={115} text={shot.nodes[0]} size={33} fill={color} />
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={220 + i * 90} y={162} width={40} height={130} rx={7} fill={color} opacity={.65 + .2 * Math.sin(frame / 16 + i)} />)}
      <path d="M185 315H695M170 337H710" stroke={color} strokeWidth={12} strokeLinecap="round" /><L x={440} y={385} text={shot.nodes[1] || ''} size={26} />
    </g>}
    {shot.graphic === 'globe' && <g>
      <circle cx={440} cy={205} r={135} fill={`${color}09`} stroke={color} strokeWidth={3} /><ellipse cx={440} cy={205} rx={70} ry={135} fill="none" stroke={color} strokeWidth={2} opacity={.35} />
      {[-65, 0, 65].map(y => <path key={y} d={`M${440 - Math.sqrt(135 ** 2 - y ** 2)} ${205 + y}H${440 + Math.sqrt(135 ** 2 - y ** 2)}`} stroke={color} opacity={.3} strokeWidth={2} />)}
      <ellipse cx={440} cy={205} rx={180} ry={42} fill="none" stroke={color} strokeWidth={3} transform={`rotate(${frame / 4} 440 205)`} opacity={.6} />
      {shot.nodes.slice(0, 4).map((n, i) => <g key={i}><Panel x={i % 2 ? 625 : 25} y={i < 2 ? 65 : 290} w={230} h={65} /><L x={i % 2 ? 740 : 140} y={(i < 2 ? 65 : 290) + 42} text={n} size={21} /></g>)}
    </g>}
    {shot.graphic === 'trend' && <g>
      {[0, 1, 2, 3].map(i => <path key={i} d={`M80 ${90 + i * 75}H800`} stroke="#E6D9F1" />)}
      <polyline points={shot.values.map((v, i) => `${85 + i * 710 / Math.max(1, shot.values.length - 1)},${330 - v / Math.max(1, ...shot.values) * 220}`).join(' ')} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <L x={440} y={65} text={shot.nodes[0]} size={27} /><L x={440} y={385} text={shot.nodes[1] || ''} size={22} />
    </g>}
    {shot.graphic === 'cards' && <g>{shot.nodes.slice(0, 3).map((n, i) => <g key={i} opacity={interpolate(frame, [i * 5, i * 5 + 12], [.15, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}><Panel x={65} y={43 + 110 * i} w={750} h={94} /><circle cx={116} cy={90 + i * 110} r={24} fill={color} /><L x={116} y={98 + 110 * i} text={String(i + 1).padStart(2, '0')} size={20} fill="white" /><text x={165} y={100 + 110 * i} fontWeight={700} fontSize={29} fill="#2B163E">{n}</text></g>)}</g>}
    <path d="M25 407h43" stroke={color} strokeWidth={4} /><text x={81} y={412} fontSize={12} letterSpacing={1} fill="#7B6B89">{shot.note}</text>
  </svg>;
};
