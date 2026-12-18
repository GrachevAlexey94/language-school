/* Сборка js/kanji.js: кандзи JLPT N5–N1 с чтениями, русскими значениями и примерами слов.
   Запуск из корня репозитория:
     curl -L -o /tmp/kanji.json https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json
     node tools/kanji/build.js /tmp/kanji.json
   Из kanji.json берутся только поля KANJIDIC (чтения, число черт, частотность) и уровень JLPT
   (списки Jonathan Waller, tanos.co.uk). Русские значения — tools/kanji/nX.txt («字 значение»).
   Примеры — слова карточек сайта (js/cards.js, js/course.js), где встречается этот кандзи. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const src = process.argv[2];
if (!src) { console.error('Usage: node tools/kanji/build.js kanji.json'); process.exit(1); }
const KD = JSON.parse(fs.readFileSync(src, 'utf8'));

global.window = {};
require(path.join(root, 'js', 'cards.js'));
require(path.join(root, 'js', 'course.js'));

const LEVELS = [5, 4, 3, 2, 1]; // индекс уровня на сайте: 0 — N5 … 4 — N1
const GROUP = 50; // кандзи в одной теме (примерно)
const KANJI_RE = /[\u4e00-\u9fff々]/g;

const levelOf = {};
LEVELS.forEach((n, i) => {
  Object.keys(KD).forEach(k => { if (KD[k].jlpt_new === n) levelOf[k] = i; });
});

// Все слова сайта с уровнем: [слово, чтение, перевод, уровень]
const words = [];
const seen = {};
function toHira(s) { return s.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)); }
// Чтение должно подходить к написанию: кана слова на своих местах («食事» — не «しょくじする»)
function fits(word, reading) {
  const re = new RegExp('^' + toHira(word).split('').map(c => /[\u3041-\u3096ー]/.test(c) ? c : '.+?').join('') + '$');
  return re.test(toHira(reading));
}
function addWord(w, lvl) {
  if (!w[1] || !w[0].match(KANJI_RE)) return;
  const word = w[0].replace(/[～〜]/g, '').trim();
  let reading = w[1].replace(/[～〜]/g, '').trim();
  // «食事 / しょくじする»: в чтении карточки бывает する, которого нет в написании
  if (/する$/.test(reading) && !/する$/.test(word)) reading = reading.slice(0, -2);
  if (!word || !reading || seen[word] || !fits(word, reading)) return;
  seen[word] = true;
  words.push([word, reading, w[2], lvl]);
}
[window.KITSUNE_CARDS.jp, window.KITSUNE_COURSE.jp].forEach(levels => {
  levels.forEach((topics, lvl) => (topics || []).forEach(t => t.words.forEach(w => addWord(w, lvl))));
});

// Свои примеры для кандзи, которых нет в словах карточек (tools/kanji/examples.txt)
const extra = {};
fs.readFileSync(path.join(__dirname, 'examples.txt'), 'utf8').split('\n').forEach(line => {
  const m = line.match(/^(\S)\s+(.+)$/);
  if (!m || line[0] === '#') return;
  extra[m[1]] = m[2].split(/;\s*/).map(x => x.split('=')).filter(x => x.length === 3 && x[0].indexOf(m[1]) !== -1)
    .map(x => [x[0].trim(), x[1].trim(), x[2].trim()]);
});

function toKata(s) { return s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)); }

function readingsOn(k) {
  return (k.readings_on || []).slice(0, 3).map(toKata);
}
function readingsKun(k) {
  const all = (k.readings_kun || []).map(r => r.replace(/^-/, '～').replace(/-$/, '～'));
  const plain = all.filter(r => r.indexOf('～') === -1);
  const list = plain.length ? plain : all;
  const out = [];
  const stems = {};
  list.forEach(r => {
    if (out.length < 4 && !stems[r]) { stems[r] = true; out.push(r); }
  });
  return out;
}

// Примеры: слова с этим кандзи, сначала с уровня не выше уровня кандзи и с уже знакомыми кандзи
function examples(ch, lvl) {
  return words
    .filter(w => w[0].indexOf(ch) !== -1)
    .map(w => {
      const hard = (w[0].match(KANJI_RE) || []).filter(c => c !== ch && (levelOf[c] == null || levelOf[c] > lvl)).length;
      return { w, key: [Math.max(0, w[3] - lvl), hard, w[0].length === 1 ? 1 : 0, w[0].length] };
    })
    .sort((a, b) => {
      for (let i = 0; i < a.key.length; i++) if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
      return 0;
    })
    .slice(0, 3)
    .map(x => [x.w[0], x.w[1], x.w[2]])
    .concat(extra[ch] || [])
    .slice(0, 3);
}

const out = [];
let total = 0, withEx = 0;
LEVELS.forEach((n, lvl) => {
  const ru = {};
  fs.readFileSync(path.join(__dirname, 'n' + n + '.txt'), 'utf8').split('\n').forEach(line => {
    const m = line.match(/^(\S)\s+(.+)$/);
    if (m) ru[m[1]] = m[2].trim().replace(/;\s*/g, '; ');
  });
  const list = Object.keys(levelOf).filter(k => levelOf[k] === lvl)
    .sort((a, b) => ((KD[a].freq || 9999) - (KD[b].freq || 9999)) || (KD[a].strokes - KD[b].strokes));
  const items = list.map(ch => {
    if (!ru[ch]) throw new Error('Нет русского значения: ' + ch + ' (N' + n + ')');
    const ex = examples(ch, lvl);
    total++; if (ex.length) withEx++;
    const item = [ch, ru[ch], readingsOn(KD[ch]), readingsKun(KD[ch]), KD[ch].strokes, ex];
    if (KD[ch].grade === 9 || KD[ch].grade === 10) item.push(1); // кандзи для имён (дзиммэйё)
    return item;
  });
  const groups = Math.ceil(items.length / GROUP);
  const size = Math.ceil(items.length / groups);
  const level = [];
  for (let g = 0; g < groups; g++) level.push(items.slice(g * size, (g + 1) * size));
  out.push(level);
});

const header = '/* Кандзи JLPT N5–N1 для раздела «Кандзи» (собрано tools/kanji/build.js, не править вручную).\n' +
  '   Чтения и число черт — KANJIDIC (© EDRDG, CC BY-SA 4.0, https://www.edrdg.org/edrdg/licence.html)\n' +
  '   через https://github.com/davidluzgouveia/kanji-data (MIT); уровни JLPT — списки Jonathan Waller\n' +
  '   (https://www.tanos.co.uk/jlpt/, CC BY). Русские значения написаны для сайта; этот файл\n' +
  '   распространяется на условиях CC BY-SA 4.0. Примеры — слова из карточек сайта.\n' +
  '   Уровень → темы → [кандзи, значение, онъёми, кунъёми («た.べる»: после точки — окончание), черт, примеры [слово, чтение, перевод], 1 — кандзи для имён]. */\n';
const body = 'window.KITSUNE_KANJI = [\n' + out.map(level =>
  '  [\n' + level.map(group => '    [\n' + group.map(it => '      ' + JSON.stringify(it)).join(',\n') + '\n    ]').join(',\n') + '\n  ]'
).join(',\n') + '\n];\n';
fs.writeFileSync(path.join(root, 'js', 'kanji.js'), header + body);
console.log('kanji:', total, 'with examples:', withEx, 'groups:', out.map(l => l.length).join('/'));
