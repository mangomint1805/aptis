// Kiểm tra mỗi đề trong tests/list.js có đủ audio Listening + câu hỏi Speaking và ảnh Speaking
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
global.window = {}; eval(fs.readFileSync(path.join(R, 'tests/list.js'), 'utf8'));
let bad = 0;
for (const t of window.APTIS_LIST) {
  const need = [];
  for (let i = 1; i <= 13; i++) need.push('audio/' + t.id + '/l1-' + String(i).padStart(2, '0') + '.mp3');
  for (let i = 1; i <= 4; i++) need.push('audio/' + t.id + '/l2-' + i + '.mp3');
  need.push('audio/' + t.id + '/l3.mp3', 'audio/' + t.id + '/l4-1.mp3', 'audio/' + t.id + '/l4-2.mp3', 'audio/' + t.id + '/s4-1.mp3');
  for (const p of [1, 2, 3]) for (let i = 1; i <= 3; i++) need.push('audio/' + t.id + '/s' + p + '-' + i + '.mp3');
  for (const k of ['s2', 's3a', 's3b', 's4']) need.push('img/' + t.id + '/' + k + '.webp');
  for (const f of need) if (!fs.existsSync(path.join(R, f))) { console.log('Thiếu', f); bad++; }
}
console.log(bad ? bad + ' file thiếu' : 'Đủ file'); process.exit(bad ? 1 : 0);
