import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaultProps, VIDEO, SCENE_IDS } from '../src/config';
import { at, buildTimeline, buildCaptionCues, totalFrames } from '../src/timing';
import manifest from '../public/audio/0212-1/production-manifest.json';
import mix from '../public/audio/0212-1/mix-calibration.json';
const source = () => readFileSync(new URL('../0212-1.mp3', import.meta.url));

test('0212-1: generated VieNeu MP3 is copied byte for byte and its identity is retained', () => {
  assert.deepEqual(source(),readFileSync(new URL('../public/audio/0212-1/0212-1.mp3',import.meta.url)));
  assert.equal(createHash('sha256').update(source()).digest('hex'),defaultProps.timing.recording.sourceSha256);
  assert.equal(manifest.sourceSha256,defaultProps.timing.recording.sourceSha256);
  assert.equal(defaultProps.audio.playbackRate,1);
});
test('0212-1: the timeline covers every scene and word without gaps or overflow', () => {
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
test('0212-1: captions retain every transcript word once and never overlap', () => {
  const cues=buildCaptionCues(buildTimeline(defaultProps,VIDEO.fps));
  assert.equal(cues.flatMap(c=>c.words.map(w=>w.text)).join(' '),defaultProps.timing.recording.scenes.map(s=>s.text).join(' '));
  for(let i=0;i<cues.length;i++) {
    assert.ok(cues[i].end>cues[i].start);
    if(i)assert.ok(cues[i].start>=cues[i-1].end);
    assert.ok(cues[i].words.map(w=>w.text).join(' ').length<=66);
  }
});
test('0212-1: shot changes reference actual spoken phrases', () => {
  const scenes=buildTimeline(defaultProps,VIDEO.fps);
  defaultProps.copy.scenes.forEach((shots,i)=> {
    const starts=shots.map(shot => shot.anchor ? at(scenes[i],shot.anchor,-1) : 0);
    starts.forEach((start,j) => {
      assert.ok(start>=0,shots[j].anchor);
      if(j)assert.ok(start>starts[j-1],`Shot order in ${scenes[i].id}: ${shots[j].anchor}`);
    });
  });
});
test('0212-1: changing audio identity or invalid playback requires realignment', () => {
  const props=structuredClone(defaultProps);props.audio.voiceover='different.mp3';
  assert.throws(()=>buildTimeline(props,VIDEO.fps));
  props.audio.voiceover=defaultProps.audio.voiceover;props.audio.playbackRate=0;
  assert.throws(()=>buildTimeline(props,VIDEO.fps));
});
test('0212-1: duration follows generated audio at 1080 by 1920 and 30 fps', () => {
  assert.deepEqual(VIDEO,{fps:30,width:1080,height:1920});
  assert.equal(totalFrames(defaultProps,30),Math.ceil((defaultProps.timing.audioDurationSeconds+.2+1.2)*30-1e-4));
  assert.ok(manifest.alignmentMatchRatio>.8);
});
test('0212-1: all local original visual and audio assets are present', () => {
  for(const a of defaultProps.assets)assert.ok(readFileSync(new URL(`../${a.source}`,import.meta.url)).length>0);
  for(const p of [defaultProps.audio.music,defaultProps.audio.sting])assert.ok(readFileSync(new URL(`../public/${p}`,import.meta.url)).length>0);
});
test('0212-1: original background music stays below narration and matches its manifest', () => {
  const ratio=mix.rawMusicMonoRms*defaultProps.audio.musicVolume*defaultProps.audio.musicDuck/(mix.activeVoiceRms*defaultProps.audio.volume);
  assert.ok(20*Math.log10(ratio)<-23);
  assert.equal(createHash('sha256').update(readFileSync(new URL('../public/audio/0212-1/finance-news.wav',import.meta.url))).digest('hex'),mix.musicSha256);
  assert.ok(mix.musicOrigin.includes('no third-party'));
});



test('0212-1: voice is the requested female Northern VieNeu preset and phonetics stay out of captions', () => {
  assert.equal(manifest.preset,'Ngọc Huyền');
  assert.equal(manifest.presetGender,'female');
  assert.ok(manifest.presetDescription.includes('Bắc'));
  assert.equal(manifest.voiceAlias,'female_north');
  assert.ok(manifest.engine.includes('VieNeu'));
  assert.equal(manifest.pronunciations['Warren Buffett'],'Wa Ren Búp Phét');
  assert.equal(manifest.pronunciations['VNM'],'Vê Nờ Mờ');
  assert.equal(manifest.pronunciations['ROE'],'Rờ o e');
  assert.equal(manifest.pronunciations['P/E'],'pê e');
  const display=defaultProps.timing.recording.scenes.map(scene => scene.text).join(' ');
  assert.ok(display.includes('ROE'));
  assert.ok(display.includes('VNM'));
  for(const spoken of Object.values(manifest.pronunciations))assert.ok(!display.includes(spoken));
});

test('0212-1: screening thresholds preserve the requested strict and inclusive operators', () => {
  assert.deepEqual(defaultProps.copy.filters.map(f=>f.condition),['ROE > 15%','< 0,5 lần','≥ 5 năm','≥ 0,8','< 15']);
});
test('0212-1: eight supplied tickers stay in the supplied sectors with a visible screening notice', () => {
  assert.deepEqual(defaultProps.copy.sectors.map(s=>s.tickers),[['VNM','SAB'],['HAH'],['DCM'],['NT2','QTP','TV1','TV2']]);
  assert.ok(defaultProps.copy.screenNote.includes('SƠ BỘ'));
  assert.ok(defaultProps.copy.notice.body.includes('kiểm chứng dữ liệu'));
});
test('0212-1: Buffett portrait provenance is bundled and the file matches its recorded hash', () => {
  const photo=JSON.parse(readFileSync(new URL('../public/images/photo-credit.json',import.meta.url),'utf8'));
  const bytes=readFileSync(new URL('../public/images/warren-buffett.jpg',import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),photo.sha256);
  assert.equal(defaultProps.images.buffett,photo.file);
});

test('0212-1: the rendered voice source matches the user-approved pronunciation-v3 MP3', () => {
  const approval=JSON.parse(readFileSync(new URL('../src/data/approved-voice.json',import.meta.url),'utf8'));
  assert.equal(approval.approved,true);
  assert.equal(createHash('sha256').update(source()).digest('hex'),approval.sourceSha256);
  assert.equal(defaultProps.timing.recording.sourceSha256,approval.sourceSha256);
});
