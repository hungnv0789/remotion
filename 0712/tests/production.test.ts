import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaultProps, VIDEO, SCENE_IDS } from '../src/config';
import { at, buildTimeline, buildCaptionCues, totalFrames } from '../src/timing';
import manifest from '../public/audio/0712/production-manifest.json';
import mix from '../public/audio/0712/mix-calibration.json';
const source = () => readFileSync(new URL('../0712.mp3', import.meta.url));

test('0712: generated VieNeu MP3 is copied byte for byte and its identity is retained', () => {
  assert.deepEqual(source(),readFileSync(new URL('../public/audio/0712/0712.mp3',import.meta.url)));
  assert.equal(createHash('sha256').update(source()).digest('hex'),defaultProps.timing.recording.sourceSha256);
  assert.equal(manifest.sourceSha256,defaultProps.timing.recording.sourceSha256);
  assert.equal(defaultProps.audio.playbackRate,1);
});
test('0712: the timeline covers every scene and word without gaps or overflow', () => {
  const scenes=buildTimeline(defaultProps,VIDEO.fps);
  assert.deepEqual(scenes.map(s=>s.id),SCENE_IDS);
  let end=0;
  for (const scene of scenes) {
    assert.equal(scene.from,end);
    let last=0;
    for (const word of scene.words) {
      assert.ok(word.from>=last && word.to>word.from && word.to<=scene.durationInFrames);
      last=word.to;
    }
    end=scene.from+scene.durationInFrames;
  }
  assert.equal(end,totalFrames(defaultProps,VIDEO.fps));
});
test('0712: captions retain every transcript word once and never overlap', () => {
  const cues=buildCaptionCues(buildTimeline(defaultProps,VIDEO.fps));
  assert.equal(cues.flatMap(c=>c.words.map(w=>w.text)).join(' '),defaultProps.timing.recording.scenes.map(s=>s.text).join(' '));
  for(let i=0;i<cues.length;i++) {
    assert.ok(cues[i].end>cues[i].start);
    if(i)assert.ok(cues[i].start>=cues[i-1].end);
    assert.ok(cues[i].words.map(w=>w.text).join(' ').length<=66);
  }
});
test('0712: shot changes reference actual spoken phrases', () => {
  const scenes=buildTimeline(defaultProps,VIDEO.fps);
  defaultProps.copy.scenes.forEach((shots,i)=> {
    const starts=shots.map(shot => shot.anchor ? at(scenes[i],shot.anchor,-1) : 0);
    starts.forEach((start,j) => {
      assert.ok(start>=0,shots[j].anchor);
      if(j)assert.ok(start>starts[j-1],`Shot order in ${scenes[i].id}: ${shots[j].anchor}`);
    });
  });
});
test('0712: changing audio identity or invalid playback requires realignment', () => {
  const props=structuredClone(defaultProps);props.audio.voiceover='different.mp3';
  assert.throws(()=>buildTimeline(props,VIDEO.fps));
  props.audio.voiceover=defaultProps.audio.voiceover;props.audio.playbackRate=0;
  assert.throws(()=>buildTimeline(props,VIDEO.fps));
});
test('0712: duration follows generated audio at 1080 by 1920 and 30 fps', () => {
  assert.deepEqual(VIDEO,{fps:30,width:1080,height:1920});
  assert.equal(totalFrames(defaultProps,30),Math.ceil((defaultProps.timing.audioDurationSeconds+.2+.8)*30-1e-4));
  assert.ok(manifest.alignmentMatchRatio>.8);
});
test('0712: all local original visual and audio assets are present', () => {
  for(const a of defaultProps.assets)assert.ok(readFileSync(new URL(`../${a.source}`,import.meta.url)).length>0);
  for(const p of [defaultProps.audio.music,defaultProps.audio.sting])assert.ok(readFileSync(new URL(`../public/${p}`,import.meta.url)).length>0);
});
test('0712: original background music stays below narration and matches its manifest', () => {
  const ratio=mix.rawMusicMonoRms*defaultProps.audio.musicVolume*defaultProps.audio.musicDuck/(mix.activeVoiceRms*defaultProps.audio.volume);
  assert.ok(20*Math.log10(ratio)<-23);
  assert.equal(createHash('sha256').update(readFileSync(new URL('../public/audio/0712/finance-news.wav',import.meta.url))).digest('hex'),mix.musicSha256);
  assert.ok(mix.musicOrigin.includes('no third-party'));
});



test('0712: voice is the requested female Northern VieNeu preset and phonetics stay out of captions', () => {
  assert.equal(manifest.preset,'Ngọc Huyền');
  assert.equal(manifest.presetGender,'female');
  assert.ok(manifest.presetDescription.includes('Bắc'));
  assert.equal(manifest.voiceAlias,'female_north');
  assert.ok(manifest.engine.includes('VieNeu'));
  assert.equal(manifest.pronunciations['VN-Index'],'vi en in đếch');
  const display=defaultProps.timing.recording.scenes.map(scene => scene.text).join(' ');
  assert.ok(display.includes('VN-Index'));
  assert.ok(!display.includes('vi en in đếch'));
});

test('0712: LDR explanation and personal-view notice are spoken and captioned', () => {
  const script=JSON.parse(readFileSync(new URL('../src/data/script.json',import.meta.url),'utf8'));
  const display=script.map((s: {text: string})=>s.text).join(' ');
  const spoken=script.map((s: {speech: string})=>s.speech).join(' ');
  const definition='là tỷ lệ dư nợ cho vay trên tổng tiền gửi của ngân hàng.';
  const notice='Đây là quan điểm cá nhân, không phải khuyến nghị đầu tư.';
  assert.ok(display.includes('LDR '+definition));
  assert.ok(spoken.includes('Lờ Đê Rờ '+definition));
  assert.ok(display.includes(notice) && spoken.includes(notice));
  assert.ok(defaultProps.timing.recording.scenes.map(s=>s.text).join(' ').includes(notice));
});
test('0712: critical zones and conditional allocation survive the adaptation', () => {
  const text=defaultProps.timing.recording.scenes.map(s=>s.text).join(' ');
  for (const number of ['97.700','1.620','1.640','1.710','1.720','1.580','1.600','85%','95%','30 đến 50%']) assert.ok(text.includes(number),number);
  const duration=totalFrames(defaultProps,VIDEO.fps)/VIDEO.fps;
  assert.ok(duration>=75 && duration<=90);
});
