// node tools/dump.js tests/t1.js → in JSON của đề (dùng cho make_audio.py, tìm ảnh)
const fs = require('fs'); let T; global.APTIS = { add: t => T = t };
eval(fs.readFileSync(process.argv[2], 'utf8')); process.stdout.write(JSON.stringify(T));
