import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { defaultProps, VIDEO } from '../src/config';
const p = defaultProps.production;
test('Original recording retained byte for byte', () => {
  const source = readFileSync(new URL('../1012.mp3', import.meta.url));
  assert.deepEqual(source, readFileSync(new URL('../public/audio/1012/1012.mp3', import.meta.url)));
  assert.equal(createHash('sha256').update(source).digest('hex'), p.sourceSha256);
});
test('Portrait composition duration follows the full supplied MP3', () => {
  assert.deepEqual(VIDEO, { fps: 30, width: 1080, height: 1920 });
  assert.equal(p.durationInFrames, Math.ceil((p.audioDurationSeconds + 1) * 30 - 1e-4));
  assert.ok(p.alignmentMatchRatio > .85);
});
test('Scenes cover timeline and retain every spoken word in order', () => {
  let end = 0;
  for (const s of p.scenes) {
    assert.equal(s.from, end); assert.ok(s.to > s.from);
    assert.equal(s.words.map(w => w.text).join(' '), s.text);
    let prior = s.from;
    for (const w of s.words) { assert.ok(w.from >= prior && w.to > w.from && w.to <= s.to); prior = w.to; }
    end = s.to;
  }
  assert.equal(end, p.durationInFrames);
});
test('Caption words are complete, bounded and nonoverlapping', () => {
  assert.equal(p.captions.flatMap(c => c.words.map(w => w.text)).join(' '), p.scenes.map(s => s.text).join(' '));
  p.captions.forEach((c, i) => { assert.ok(c.to > c.from); assert.ok(c.words.map(w => w.text).join(' ').length <= 66); if (i) assert.ok(c.from >= p.captions[i - 1].to); });
});
test('Visual changes are anchored to actual words', () => {
  for (const s of p.scenes) s.shots.forEach((shot, i) => {
    if (i) assert.ok(s.starts[i] > s.starts[i - 1]);
    if (shot.anchor) assert.ok(s.text.toLowerCase().includes(shot.anchor.toLowerCase()));
    assert.ok(s.starts[i] >= 0 && s.starts[i] < s.to - s.from);
  });
});
test('Music is original and calibrated well below voice', () => {
  const m = JSON.parse(readFileSync(new URL('../public/audio/1012/production-manifest.json', import.meta.url), 'utf8'));
  const ratio = m.rawMusicMonoRms * defaultProps.audio.musicVolume * .65 / (m.activeVoiceRms * .82);
  assert.ok(20 * Math.log10(ratio) < -24);
  assert.ok(m.musicOrigin.includes('no third-party'));
});
