import sys, json, os, time, subprocess, re
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
OUT = sys.argv[2]; part = int(sys.argv[3]) if len(sys.argv) > 3 else 0; parts = int(sys.argv[4]) if len(sys.argv) > 4 else 1
only = sys.argv[5] if len(sys.argv) > 5 else ''
items = [x for x in json.load(open(sys.argv[1])) if only in x['path']]
import onnxruntime as ort
_so = ort.SessionOptions(); _so.intra_op_num_threads = int(os.environ.get('TTS_THREADS', '1'))
MODEL = os.environ.get('TTS_MODEL', '/home/claude/tts/kokoro-f32.onnx'); VOICES = os.environ.get('TTS_VOICES', '/home/claude/tts/voices.bin')
k = Kokoro.from_session(ort.InferenceSession(MODEL, _so, providers=['CPUExecutionProvider']), VOICES); SR = 24000
def say(t, fr):
    t = re.sub(r'\s+', ' ', t).strip()
    if fr: t = t.replace('+', ' plus ').replace('=', ' égale ').replace('−', ' moins ')
    s, sr = k.create(t, voice='ff_siwis' if fr else 'af_heart', speed=0.92 if fr else 0.98, lang='fr-fr' if fr else 'en-us')
    return np.asarray(s, dtype=np.float32)
def chunks(t):                      # keep each call comfortably short
    out, cur = [], ''
    for s in re.findall(r'.+?(?:[.!?]+(?=\s|$)|$)', t):
        if len(cur) + len(s) > 380 and cur: out.append(cur); cur = ''
        cur += s
    if cur.strip(): out.append(cur)
    return out
t0 = time.time(); dur = 0; n = 0
for i, it in enumerate(items):
    if i % parts != part: continue
    mp3 = os.path.join(OUT, it['path'] + '.mp3')
    if os.path.exists(mp3): continue
    os.makedirs(os.path.dirname(mp3), exist_ok=True); buf = []
    for sg in it['segs']:
        txt = sg['t'].strip(' ,.') if sg.get('fr') else sg['t'].lstrip(' ,.')
        if not re.search(r'[A-Za-zÀ-ÿ0-9]', txt): continue
        for c in (chunks(txt) if not sg.get('fr') else [txt]):
            try: a = say(c, sg.get('fr'))
            except Exception as e: print('ERR', it['path'], repr(c[:60]), e, flush=True); continue
            buf.append(a); buf.append(np.zeros(int(SR * (0.16 if sg.get('fr') else 0.22)), dtype=np.float32))
    if not buf: continue
    a = np.concatenate(buf); dur += len(a) / SR; n += 1
    wav = mp3[:-4] + '.wav'; sf.write(wav, a, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '32k', mp3 + '.tmp.mp3'], check=True)
    os.rename(mp3 + '.tmp.mp3', mp3); os.remove(wav)
    if n % 10 == 0: print(part, n, 'files', round(dur / 60, 1), 'min audio in', round((time.time() - t0) / 60, 1), 'min', flush=True)
print('DONE part', part, n, 'files', round(dur / 60, 1), 'min audio in', round((time.time() - t0) / 60, 1), 'min', flush=True)
