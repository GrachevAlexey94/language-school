/* Русская транскрипция японского (по системе Поливанова, с пометками для произношения):
   - ち пишем мягким «чи» (а не «ти» по Поливанову): ちゃ — «ча», ちゅ — «чу», ちょ — «чо», っち — «тчи»;
   - долгие гласные отмечены чертой: то̄кё̄, арӯ;
   - частицы は и へ читаются «ва» и «э», を — «о»;
   - в です / ます на конце «у» почти не слышно: дэс, мас.
   Кандзи переводятся в кану по словарю (чтения слов курса + слова из заданий). */
(function () {
  var MACRON = '\u0304';

  var BASE = {
    'あ': 'а', 'い': 'и', 'う': 'у', 'え': 'э', 'お': 'о',
    'か': 'ка', 'き': 'ки', 'く': 'ку', 'け': 'кэ', 'こ': 'ко',
    'が': 'га', 'ぎ': 'ги', 'ぐ': 'гу', 'げ': 'гэ', 'ご': 'го',
    'さ': 'са', 'し': 'си', 'す': 'су', 'せ': 'сэ', 'そ': 'со',
    'ざ': 'дза', 'じ': 'дзи', 'ず': 'дзу', 'ぜ': 'дзэ', 'ぞ': 'дзо',
    'た': 'та', 'ち': 'чи', 'つ': 'цу', 'て': 'тэ', 'と': 'то',
    'だ': 'да', 'ぢ': 'дзи', 'づ': 'дзу', 'で': 'дэ', 'ど': 'до',
    'な': 'на', 'に': 'ни', 'ぬ': 'ну', 'ね': 'нэ', 'の': 'но',
    'は': 'ха', 'ひ': 'хи', 'ふ': 'фу', 'へ': 'хэ', 'ほ': 'хо',
    'ば': 'ба', 'び': 'би', 'ぶ': 'бу', 'べ': 'бэ', 'ぼ': 'бо',
    'ぱ': 'па', 'ぴ': 'пи', 'ぷ': 'пу', 'ぺ': 'пэ', 'ぽ': 'по',
    'ま': 'ма', 'み': 'ми', 'む': 'му', 'め': 'мэ', 'も': 'мо',
    'や': 'я', 'ゆ': 'ю', 'よ': 'ё',
    'ら': 'ра', 'り': 'ри', 'る': 'ру', 'れ': 'рэ', 'ろ': 'ро',
    'わ': 'ва', 'を': 'о', 'ゔ': 'ву',
    'ぁ': 'а', 'ぃ': 'и', 'ぅ': 'у', 'ぇ': 'э', 'ぉ': 'о'
  };
  // Сочетания с маленькими ゃゅょ и звуки заимствований
  var COMBO = {
    'ゃ': 'я', 'ゅ': 'ю', 'ょ': 'ё'
  };
  var YOON_CONS = { 'き': 'к', 'し': 'с', 'ち': 'ч', 'に': 'н', 'ひ': 'х', 'み': 'м', 'り': 'р', 'ぎ': 'г', 'じ': 'дз', 'ぢ': 'дз', 'び': 'б', 'ぴ': 'п' };
  var FOREIGN = {
    'てぃ': 'ти', 'でぃ': 'ди', 'ふぁ': 'фа', 'ふぃ': 'фи', 'ふぇ': 'фэ', 'ふぉ': 'фо',
    'うぃ': 'ви', 'うぇ': 'вэ', 'うぉ': 'во', 'しぇ': 'сэ', 'じぇ': 'дзэ', 'ちぇ': 'чэ', 'とぅ': 'ту', 'どぅ': 'ду'
  };
  var PUNCT = { '。': '.', '、': ',', '？': '?', '！': '!', '「': '«', '」': '»', '・': ' ', '～': '~', '〜': '~', '（': '(', '）': ')', '　': ' ' };
  var O_ROW = 'おこごそぞとどのほぼぽもよろょ';
  var U_ROW = 'うくぐすずつづぬふぶぷむゆるゅ';
  var A_ROW = 'あかがさざただなはばぱまやらわゃ';
  var E_ROW = 'えけげせぜてでねへべぺめれ';
  var EXCEPT = {'こんにちは':'конничива','こんばんは':'комбанва', 'はは': 'хаха', 'おもう': 'омоу', 'いう': 'иу' };

  var DICT = {
    'Tシャツ': 'ティーシャツ',
    '余儀なく': 'よぎなく', '先生': 'せんせい', '本': 'ほん', '貸して': 'かして', '召し上がる': 'めしあがる',
    '右': 'みぎ', '山': 'やま', '忙しさ': 'いそがしさ', '違う': 'ちがう', '慣れて': 'なれて', '日本': 'にほん',
    '来た': 'きた', '明日': 'あした', '試験': 'しけん', '概ね': 'おおむね', '申す': 'もうす', 'お疲れ様': 'おつかれさま',
    '社長': 'しゃちょう', '経験': 'けいけん', '肉': 'にく', '行って': 'いって', '遊ぶ': 'あそぶ', '雨': 'あめ',
    '降り': 'ふり', '駅': 'えき'
  };
  var dictKeys = null;

  function addWords(list) {
    list.forEach(function (w) { if (w[1]) DICT[w[0]] = w[1]; });
    dictKeys = null;
  }

  function kataToHira(s) {
    return s.replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
  }

  function lastVowelMacron(out) {
    return out.length && /[аиуэояюё]$/.test(out) ? out + MACRON : out;
  }

  function convertToken(tok) {
    if (EXCEPT[tok]) return EXCEPT[tok];
    if (tok === 'は') return 'ва';
    if (tok === 'へ') return 'э';
    // Частицы は / へ в конце слова
    if (tok === 'を') return 'о';
    // «がくせいです» → «гакусэй дэс»
    var desu = tok.match(/^(.+?)(です[かねよが]?)$/);
    if (desu && !/[はへを]$/.test(desu[1])) return convertToken(desu[1]) + ' ' + convertWord(desu[2]);
    // Частицы は / へ / を в конце слова пишем отдельно: «ватаси ва», «хон о»
    if (/[はへを]$/.test(tok)) {
      var base = tok.slice(0, -1);
      var last = tok.slice(-1);
      return (EXCEPT[base] || convertWord(base)) + ' ' + (last === 'は' ? 'ва' : last === 'へ' ? 'э' : 'о');
    }
    return convertWord(tok);
  }

  function convertWord(tok) {

    var out = '';
    var gem = false;
    for (var i = 0; i < tok.length; i++) {
      var c = tok[i];
      var next = tok[i + 1] || '';
      var prev = tok[i - 1] || '';
      var piece = null;

      if (c === 'っ') { gem = true; continue; }
      if (c === 'ー') { out = lastVowelMacron(out); continue; }
      if (c === 'ん') {
        if (/[あいうえおやゆよ]/.test(next)) piece = 'нъ';
        else if (/[まみむめもばびぶべぼぱぴぷぺぽ]/.test(next)) piece = 'м';
        else piece = 'н';
      } else if (FOREIGN[c + next]) {
        piece = FOREIGN[c + next]; i++;
      } else if (YOON_CONS[c] && COMBO[next]) {
        // после «ч» гласные без йотации: ちゃ — «ча», ちゅ — «чу», ちょ — «чо»
        piece = YOON_CONS[c] === 'ч' ? 'ч' + { 'ゃ': 'а', 'ゅ': 'у', 'ょ': 'о' }[next] : YOON_CONS[c] + COMBO[next]; i++;
        // долгий звук после ょ/ゅ: ょう, ゅう
        var after = tok[i + 1] || '';
        if ((next === 'ょ' || next === 'ゅ') && after === 'う') { piece += MACRON; i++; }
      } else if (c === 'う' && (O_ROW.indexOf(prev) !== -1 || U_ROW.indexOf(prev) !== -1) && i > 0) {
        out = lastVowelMacron(out); continue;
      } else if ((c === 'あ' && A_ROW.indexOf(prev) !== -1 || c === 'え' && E_ROW.indexOf(prev) !== -1) && i > 0) {
        out = lastVowelMacron(out); continue;
      } else if (c === 'お' && O_ROW.indexOf(prev) !== -1 && i > 0) {
        out = lastVowelMacron(out); continue;
      } else if (c === 'す' && (prev === 'で' || prev === 'ま') && (!next || /[かねよが]/.test(next) && i === tok.length - 2)) {
        piece = 'с';
      } else if (c === 'い' && i > 0 && /[аэоуяюё]$/.test(out) && !gem) {
        piece = 'й';
      } else if (BASE[c]) {
        piece = BASE[c];
      } else {
        piece = c;
      }
      if (gem && piece) { piece = (piece.charAt(0) === 'ч' ? 'т' : piece.charAt(0)) + piece; gem = false; }
      out += piece;
    }
    return out;
  }

  function toRu(text) {
    if (!text) return '';
    if (!dictKeys) dictKeys = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
    var s = text;
    dictKeys.forEach(function (k) { if (s.indexOf(k) !== -1) s = s.split(k).join(DICT[k]); });
    s = kataToHira(s);
    // отделяем знаки препинания пробелами, чтобы частицы определялись правильно
    s = s.replace(/[。、？！「」・～〜（）　]/g, function (p) { return ' ' + PUNCT[p] + ' '; });
    return s.split(/\s+/).filter(Boolean).map(function (tok) {
      return /^[.,?!»)~]$/.test(tok) || /^[«(]$/.test(tok) ? tok : convertToken(tok);
    }).join(' ')
      .replace(/ ([.,?!»)])/g, '$1')
      .replace(/([«(]) /g, '$1')
      .replace(/ ~ /g, ' ~')
      .trim();
  }

  var JP_RE = /[\u3040-\u30ff\u4e00-\u9fff々]/;
  var CYR_RE = /[А-Яа-яЁё]/;

  // Транскрипция только японских кусков строки: «Что значит «母» (はは)?» → «хаха»
  function ruFor(text) {
    if (!text || !JP_RE.test(text)) return '';
    if (!CYR_RE.test(text)) return toRu(text);
    var parts = text.match(/[\u3040-\u30ff\u4e00-\u9fff々～〜ー・、。？！_ ]+/g) || [];
    var seen = {};
    return parts.filter(function (p) { return JP_RE.test(p); })
      .map(function (p) { return toRu(p.trim()); })
      .filter(function (p) { if (seen[p]) return false; seen[p] = true; return p; })
      .join(' / ');
  }

  window.KitsuneRu = { toRu: toRu, ruFor: ruFor, addWords: addWords, hasJp: function (t) { return JP_RE.test(t || ''); } };
})();
