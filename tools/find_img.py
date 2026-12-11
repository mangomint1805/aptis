"""Tìm ảnh Speaking (giấy phép CC / CC0) qua Openverse.
  python3 tools/find_img.py search "<từ khoá>" <thư_mục_tạm>   → tải 8 ảnh nhỏ + sheet.jpg để chọn
  python3 tools/find_img.py pick <thư_mục_tạm> <số> <t1/s2>     → lưu img/t1/s2.webp + ghi nguồn vào shared/credits.js"""
import sys, os, json, re, subprocess, urllib.request, urllib.error, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def get(u, f=None):
    import time
    for k in range(5):
        try: r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'aptis-practice/1.0'}), timeout=30).read(); break
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == 4: raise
            time.sleep(20 * (k + 1))
    if f: open(f, 'wb').write(r)
    return r
if sys.argv[1] == 'search':
    q, d = sys.argv[2], sys.argv[3]; os.makedirs(d, exist_ok=True)
    u = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({'q': q, 'license': 'cc0,pdm,by,by-sa', 'page_size': 12, 'aspect_ratio': 'wide', 'mature': 'false'})
    R = [x for x in json.loads(get(u))['results'] if x.get('thumbnail')][:8]
    json.dump(R, open(os.path.join(d, 'res.json'), 'w'))
    ok = []
    for i, x in enumerate(R):
        try: get(x['thumbnail'], os.path.join(d, '%d.jpg' % i)); ok.append(i)
        except Exception as e: print(i, 'lỗi', e)
    ins = sum([['-i', os.path.join(d, '%d.jpg' % i)] for i in ok], [])
    fl = ''.join('[%d:v]scale=320:240:force_original_aspect_ratio=decrease,pad=320:240:(ow-iw)/2:(oh-ih)/2,drawtext=text=%d:fontsize=36:fontcolor=yellow:x=8:y=8:box=1:boxcolor=black[v%d];' % (k, i, k) for k, i in enumerate(ok))
    fl += ''.join('[v%d]' % k for k in range(len(ok))) + 'xstack=inputs=%d:layout=%s[o]' % (len(ok), '|'.join('%d_%d' % (320 * (k % 4), 240 * (k // 4)) for k in range(len(ok))))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + ins + ['-filter_complex', fl, '-map', '[o]', os.path.join(d, 'sheet.jpg')], check=True)
    for i in ok: print(i, R[i]['title'][:60], '|', R[i]['license'])
else:
    d, i, key = sys.argv[2], int(sys.argv[3]), sys.argv[4]; x = json.load(open(os.path.join(d, 'res.json')))[i]
    src = os.path.join(d, 'full.jpg')
    try: get(x['url'], src)
    except Exception: get(x['thumbnail'], src)
    out = os.path.join(ROOT, 'img', key + '.webp'); os.makedirs(os.path.dirname(out), exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-vf', 'scale=800:600:force_original_aspect_ratio=increase,crop=800:600', '-q:v', '72', out], check=True)
    lic = 'CC0' if x['license'] in ('cc0', 'pdm') else 'CC ' + x['license'].upper() + ' ' + (x.get('license_version') or '')
    credit = 'Ảnh: ' + (x.get('creator') or 'không rõ tác giả') + ' · ' + lic.strip() + ' · ' + (x.get('source') or '')
    cp = os.path.join(ROOT, 'shared/credits.js'); s = open(cp).read()
    m = re.search(r'window\.APTIS_CREDITS = (\{.*\});', s, re.S); C = json.loads(m.group(1)); C[key] = credit
    open(cp, 'w').write('/* Nguồn ảnh Speaking (Openverse, giấy phép CC). */\nwindow.APTIS_CREDITS = ' + json.dumps(C, ensure_ascii=False, indent=1) + ';\n')
    print(out, os.path.getsize(out), credit)
