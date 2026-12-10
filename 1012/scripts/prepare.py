"""Preserve supplied MP3, align reviewed transcript and synthesize a quiet original bed."""
from pathlib import Path
import hashlib,json,subprocess,sys,wave,math
import numpy as np
from alignment_utils import align
from sound_design import music
ROOT=Path(__file__).resolve().parents[1];audio=ROOT/'public/audio/1012';audio.mkdir(parents=True,exist_ok=True)
source=ROOT/'1012.mp3';sha=hashlib.sha256(source.read_bytes()).hexdigest();identity=json.loads((ROOT/'src/data/source-audio.json').read_text());assert identity['sha256']==sha
raw=json.loads((ROOT/'src/data/transcription.json').read_text());assert raw['sourceSha256']==sha
(audio/'1012.mp3').write_bytes(source.read_bytes());ff=ROOT/'node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg'
subprocess.run([str(ff),'-v','error','-i',str(source),'-ar','48000','-ac','1','-y',str(audio/'voiceover.wav')],check=True)
with wave.open(str(audio/'voiceover.wav')) as w:sr=w.getframerate();voice=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
seconds=len(voice)/sr;fps=30;total=math.ceil((seconds+1)*fps-1e-4)
segments=[];ratios=[]
for s in raw['segments']:
 words,ratio=align(s['reviewedText'],s['words'],0);segments.append(words);ratios.append(ratio)
assert np.mean(ratios)>.85,ratios
editorial=json.loads((ROOT/'src/data/editorial.json').read_text());scenes=[]
for item in editorial:
 words=[w for index in item['segmentIndices'] for w in segments[index]]
 framed=[];end=0
 for w in words:
  start=max(end,round((w['start']+.2)*30));end=max(start+1,round((w['end']+.2)*30));framed.append(dict(text=w['text'],**{'from':start,'to':end}))
 scenes.append({**item,'words':framed,'speechTo':framed[-1]['to']})
for i,s in enumerate(scenes):s['from']=0 if not i else round((scenes[i-1]['speechTo']+s['words'][0]['from'])/2)
for i,s in enumerate(scenes):
 s['to']=scenes[i+1]['from'] if i+1<len(scenes) else total
 s['starts']=[];full=s['text']
 for shot in s['shots']:
  if not shot['anchor']:s['starts'].append(0);continue
  pos=full.lower().index(shot['anchor'].lower());idx=len(full[:pos].split());s['starts'].append(s['words'][idx]['from']-s['from'])
captions=[]
for s in scenes:
 sentences=[];sentence=[]
 for w in s['words']:
  sentence.append(w)
  if w['text'][-1] in '.?!':sentences.append(sentence);sentence=[]
 if sentence:sentences.append(sentence)
 groups=[]
 for sentence in sentences:
  chunks=[];group=[]
  for w in sentence:
   if group and len(' '.join(x['text'] for x in group+[w]))>66:chunks.append(group);group=[]
   group.append(w)
  if group:chunks.append(group)
  if len(chunks)>1:
   while len(' '.join(w['text'] for w in chunks[-1]))<24 and len(chunks[-2])>4:
    if len(' '.join(w['text'] for w in chunks[-2][:-1]))<24:break
    chunks[-1].insert(0,chunks[-2].pop())
  groups.extend(chunks)
 for i,g in enumerate(groups):captions.append({'from':g[0]['from'],'to':groups[i+1][0]['from'] if i+1<len(groups) else min(s['to'],g[-1]['to']+6),'words':g})
music(seconds+1,audio/'finance-news.wav')
with wave.open(str(audio/'finance-news.wav')) as w:bed=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float).reshape(-1,w.getnchannels()).mean(axis=1)/32768
blocks=voice[:len(voice)//2400*2400].reshape(-1,2400);active=np.sqrt(np.mean(blocks**2,axis=1))>.018
vrms=float(np.sqrt(np.mean(blocks[active]**2)));brms=float(np.sqrt(np.mean(bed**2)));volume=vrms*.82*10**(-30/20)/brms/.65
production={'durationInFrames':total,'audioDurationSeconds':seconds,'sourceSha256':sha,'musicVolume':volume,'scenes':scenes,'captions':captions,'alignmentMatchRatio':float(np.mean(ratios))}
(ROOT/'src/data/production.json').write_text(json.dumps(production,ensure_ascii=False,indent=2)+'\n')
manifest={'sourceSha256':sha,'source':'1012.mp3','policy':'Original recording copied byte for byte; no TTS, no speed change.','sampleRate':sr,'durationSeconds':seconds,'musicOrigin':'Original procedural synthesis; no third-party recordings or samples.','musicVolume':volume,'musicTargetBelowVoiceDb':-30,'activeVoiceRms':vrms,'rawMusicMonoRms':brms,'alignmentRatios':ratios}
(audio/'production-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
def stamp(f):
 ms=round(f/30*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(ROOT/'out/1012.srt').write_text('\n'.join(f"{i+1}\n{stamp(c['from'])} --> {stamp(c['to'])}\n"+' '.join(w['text'] for w in c['words'])+'\n' for i,c in enumerate(captions)))
report={'fps':30,'width':1080,'height':1920,'durationInFrames':total,'audioDurationSeconds':seconds,'scenes':[{'id':s['id'],'from':s['from'],'to':s['to'],'speechFrom':s['words'][0]['from'],'speechTo':s['speechTo']} for s in scenes]}
(ROOT/'out/timing-report-1012.json').write_text(json.dumps(report,indent=2))
print(json.dumps({'seconds':seconds,'frames':total,'scenes':len(scenes),'captions':len(captions),'match':np.mean(ratios)}))
