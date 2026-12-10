"""Build contact sheets from composition stills or the actual encoded MP4."""
import json,math,subprocess,sys
from pathlib import Path
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1];out=ROOT/'out';encoded='--encoded' in sys.argv
frames=json.loads((out/'preview-frames.json').read_text());ff=ROOT/'node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg'
canvas=Image.new('RGB',(1080,math.ceil(len(frames)/4)*510),'#eee6f7');draw=ImageDraw.Draw(canvas)
for i,frame in enumerate(frames):
 path=out/f'{"encoded-" if encoded else ""}frame-{frame}.png'
 if encoded:subprocess.run([str(ff),'-v','error','-ss',str(frame/30),'-i',str(out/'1012.mp4'),'-frames:v','1','-vf','scale=540:960','-y',str(path)],check=True)
 im=Image.open(path).convert('RGB');im.thumbnail((270,480));x=i%4*270;y=i//4*510;canvas.paste(im,(x,y));draw.text((x+10,y+487),f'{"MP4" if encoded else "Preview"} | {frame/30:.2f}s',fill='#24143e')
path=out/('render-review.jpg' if encoded else 'contact-sheet.jpg');canvas.save(path,quality=90);print(path)
