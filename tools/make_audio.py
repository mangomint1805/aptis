"""Tạo audio Listening + câu hỏi Speaking cho một đề bằng Kokoro TTS.
Dùng: python3 tools/make_audio.py <thư_mục_model_kokoro> t1 [t2 ...]
Chỉ tạo lại file khi lời thoại đổi (so mã băm trong audio/<t>/hash.json)."""
import sys, os, json, hashlib, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
md = sys.argv[1]
K = Kokoro(os.path.join(md, 'kokoro-v1.0.onnx'), os.path.join(md, 'voices-v1.0.bin'))
EXAMINER = 'bf_emma'

def say(lines, out, gap=0.55):
    parts, sr = [], 24000
    for v, t in lines:
        s, sr = K.create(t, voice=v, speed=0.95, lang='en-gb' if v.startswith('b') else 'en-us')
        parts += [s, np.zeros(int(sr * gap), dtype=s.dtype)]
    pad = np.zeros(int(sr * 0.4), dtype=parts[0].dtype)
    fd, wav = tempfile.mkstemp(suffix='.wav'); os.close(fd)  # Windows không mở lại được NamedTemporaryFile đang mở
    try:
        sf.write(wav, np.concatenate([pad] + parts), sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-b:a', '64k', out], check=True)
    finally:
        os.remove(wav)

for tid in sys.argv[2:]:
    T = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools/dump.js'), os.path.join(ROOT, 'tests', tid + '.js')]))
    L, S = T['listening'], T['speaking']
    jobs = {}
    for i, x in enumerate(L['p1']): jobs['l1-%02d' % (i + 1)] = x['script']
    for i, x in enumerate(L['p2']['speakers']): jobs['l2-%d' % (i + 1)] = x['script']
    jobs['l3'] = L['p3']['script']
    for i, x in enumerate(L['p4']): jobs['l4-%d' % (i + 1)] = x['script']
    for p in (1, 2, 3):
        for i, q in enumerate(S['p%d' % p]['qs']): jobs['s%d-%d' % (p, i + 1)] = [[EXAMINER, q]]
    jobs['s4-1'] = [[EXAMINER, q] for q in S['p4']['qs']]
    d = os.path.join(ROOT, 'audio', tid); os.makedirs(d, exist_ok=True)
    hp = os.path.join(d, 'hash.json'); H = json.load(open(hp)) if os.path.exists(hp) else {}
    for k, lines in jobs.items():
        h = hashlib.md5(json.dumps(lines).encode()).hexdigest()[:12]; out = os.path.join(d, k + '.mp3')
        if H.get(k) == h and os.path.exists(out): continue
        say(lines, out); H[k] = h; print(tid, k)
    json.dump(H, open(hp, 'w'), indent=0, sort_keys=True)
