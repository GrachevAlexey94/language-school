/* Сборка js/strokes/*.js: порядок черт кандзи по данным KanjiVG
   (© Ulrich Apel, CC BY-SA 3.0, https://kanjivg.tagaini.net).
   Запуск из корня репозитория, когда js/kanji.js уже собран:
     mkdir -p /tmp/kvg/svg && для каждого кандзи скачать
       https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/0XXXX.svg в /tmp/kvg/svg/
     node tools/kanji/strokes.js /tmp/kvg/svg
   На каждый набор кандзи — свой файл (js/strokes/n5-1.js …), сайт подгружает его, когда открывают карточку.
   Черта: [путь SVG, x и y номера черты]. Поле 109×109, как в KanjiVG. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const dir = process.argv[2];
if (!dir) { console.error('Usage: node tools/kanji/strokes.js svg-dir'); process.exit(1); }

global.window = {};
require(path.join(root, 'js', 'kanji.js'));
const NAMES = ['n5', 'n4', 'n3', 'n2', 'n1'];
const outDir = path.join(root, 'js', 'strokes');
fs.mkdirSync(outDir, { recursive: true });

function parse(ch) {
  const file = path.join(dir, ch.codePointAt(0).toString(16).padStart(5, '0') + '.svg');
  if (!fs.existsSync(file)) return null;
  const svg = fs.readFileSync(file, 'utf8');
  const paths = [];
  const re = /<path[^>]*\sid="kvg:[0-9a-f]+-s(\d+)"[^>]*\sd="([^"]+)"/g;
  let m;
  while ((m = re.exec(svg))) paths.push([+m[1], m[2].replace(/\s+/g, ' ').trim()]);
  paths.sort((a, b) => a[0] - b[0]);
  const nums = [];
  const nre = /<text transform="matrix\(1 0 0 1 ([\d.-]+) ([\d.-]+)\)">(\d+)<\/text>/g;
  while ((m = nre.exec(svg))) nums[+m[3]] = [+(+m[1]).toFixed(1), +(+m[2]).toFixed(1)];
  return paths.map(p => [p[1]].concat(nums[p[0]] || [0, 0]));
}

let total = 0, missing = [], mismatch = [];
window.KITSUNE_KANJI.forEach((level, lvl) => {
  level.forEach((group, g) => {
    const data = {};
    group.forEach(k => {
      const s = parse(k[0]);
      if (!s || !s.length) { missing.push(k[0]); return; }
      if (s.length !== k[4]) mismatch.push(k[0] + ' ' + s.length + '/' + k[4]);
      data[k[0]] = s;
      total++;
    });
    const name = NAMES[lvl] + '-' + (g + 1);
    fs.writeFileSync(path.join(outDir, name + '.js'),
      '/* Порядок черт: KanjiVG, © Ulrich Apel, CC BY-SA 3.0 (https://kanjivg.tagaini.net). Собрано tools/kanji/strokes.js. */\n' +
      'window.KitsuneStrokes && window.KitsuneStrokes.add(' + JSON.stringify(name) + ', ' + JSON.stringify(data) + ');\n');
  });
});
console.log('kanji with strokes:', total, 'missing:', missing.join('') || '—');
console.log('stroke count differs from KANJIDIC:', mismatch.length, mismatch.slice(0, 20).join(', '));
