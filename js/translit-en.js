/* Транскрипция английского: международная (IPA, британский вариант) и русская.
   В словаре хранится только IPA, русская транскрипция строится из неё по правилам:
   - ударный слог отмечен знаком ударения: хэлóу;
   - звуки θ и ð передаются как «с» и «з» (кончик языка между зубами);
   - ə (нейтральный звук) передаётся как «э», w — как «у» (перед гласной) или «в» (после согласной).
   Новые слова курса нужно добавить в словарь IPA ниже. */
(function () {
  var IPA = {
    'a': 'ə', 'abroad': 'əˈbrɔːd', 'accept': 'əkˈsept', 'accurate': 'ˈækjərət', 'alleviate': 'əˈliːvieɪt',
    'already': 'ɔːlˈredi', 'am': 'æm', 'ambiguous': 'æmˈbɪɡjuəs', 'an': 'ən', 'and': 'ænd', 'anna': 'ˈænə',
    'any': 'ˈeni', 'apple': 'ˈæpl', 'apply': 'əˈplaɪ', 'are': 'ɑː', "aren't": 'ɑːnt', 'around': 'əˈraʊnd',
    'arrived': 'əˈraɪvd', 'arrogant': 'ˈærəɡənt', 'assume': 'əˈsjuːm', 'at': 'æt', 'audience': 'ˈɔːdiəns',
    'bank': 'bæŋk', 'be': 'biː', 'bean': 'biːn', 'beat': 'biːt', 'bed': 'bed', 'been': 'biːn', 'beer': 'bɪə',
    'better': 'ˈbetə', 'bias': 'ˈbaɪəs', 'blue': 'bluː', 'book': 'bʊk', 'bread': 'bred', 'break': 'breɪk',
    'bridge': 'brɪdʒ', 'broadcast': 'ˈbrɔːdkɑːst', 'brother': 'ˈbrʌðə', 'brothers': 'ˈbrʌðəz',
    'budget': 'ˈbʌdʒɪt', 'bush': 'bʊʃ', 'butter': 'ˈbʌtə', 'buy': 'baɪ', 'by': 'baɪ',
    'cake': 'keɪk', 'can': 'kæn', 'candid': 'ˈkændɪd', 'career': 'kəˈrɪə', 'censorship': 'ˈsensəʃɪp',
    'chair': 'tʃeə', 'cheap': 'tʃiːp', 'cheese': 'tʃiːz', 'child': 'tʃaɪld', 'cinema': 'ˈsɪnəmə',
    'citizen': 'ˈsɪtɪzn', 'climate': 'ˈklaɪmət', 'cloudy': 'ˈklaʊdi', 'coffee': 'ˈkɒfi',
    'coherent': 'kəʊˈhɪərənt', 'cold': 'kəʊld', 'colleague': 'ˈkɒliːɡ', 'community': 'kəˈmjuːnəti',
    'compelling': 'kəmˈpelɪŋ', 'competitor': 'kəmˈpetɪtə', 'comprehensive': 'ˌkɒmprɪˈhensɪv',
    'concede': 'kənˈsiːd', 'confident': 'ˈkɒnfɪdənt', 'consequence': 'ˈkɒnsɪkwəns',
    'corroborate': 'kəˈrɒbəreɪt', 'cost': 'kɒst',
    'daughter': 'ˈdɔːtə', 'deadline': 'ˈdedlaɪn', 'delay': 'dɪˈleɪ', "didn't": 'ˈdɪdnt', 'diligent': 'ˈdɪlɪdʒənt',
    'disappointed': 'ˌdɪsəˈpɔɪntɪd', 'discrepancy': 'dɪˈskrepənsi', 'doctor': 'ˈdɒktə', 'does': 'dʌz',
    "don't": 'dəʊnt', 'door': 'dɔː', 'down': 'daʊn', 'during': 'ˈdjʊərɪŋ',
    'eat': 'iːt', 'egg': 'eɡ', 'eggs': 'eɡz', 'eloquent': 'ˈeləkwənt', 'embarrassed': 'ɪmˈbærəst',
    'emphasize': 'ˈemfəsaɪz', 'entail': 'ɪnˈteɪl', 'environment': 'ɪnˈvaɪrənmənt', 'ever': 'ˈevə',
    'evidence': 'ˈevɪdəns', 'exacerbate': 'ɪɡˈzæsəbeɪt', 'expensive': 'ɪkˈspensɪv',
    'experience': 'ɪkˈspɪəriəns',
    'fallacy': 'ˈfæləsi', 'family': 'ˈfæməli', 'father': 'ˈfɑːðə', 'fever': 'ˈfiːvə', 'film': 'fɪlm',
    'flight': 'flaɪt', 'for': 'fɔː', 'forest': 'ˈfɒrɪst', 'forward': 'ˈfɔːwəd', 'fridge': 'frɪdʒ',
    'friend': 'frend', 'from': 'frɒm',
    'go': 'ɡəʊ', 'going': 'ˈɡəʊɪŋ', 'gone': 'ɡɒn', 'goodbye': 'ɡʊdˈbaɪ', 'grateful': 'ˈɡreɪtfl',
    'had': 'hæd', 'hardly': 'ˈhɑːdli', 'has': 'hæz', 'have': 'hæv', 'haves': 'hævz', 'having': 'ˈhævɪŋ',
    'headache': 'ˈhedeɪk', 'headline': 'ˈhedlaɪn', 'healthy': 'ˈhelθi', 'hello': 'həˈləʊ', 'here': 'hɪə',
    'hire': 'ˈhaɪə', 'home': 'həʊm', 'hospital': 'ˈhɒspɪtl', 'house': 'haʊs', 'how': 'haʊ',
    'hungry': 'ˈhʌŋɡri', 'hypothesis': 'haɪˈpɒθəsɪs',
    'i': 'aɪ', "i'd": 'aɪd', "i'm": 'aɪm', "i've": 'aɪv', 'ice': 'aɪs', 'if': 'ɪf', 'in': 'ɪn',
    'inequality': 'ˌɪnɪˈkwɒləti', 'inevitable': 'ɪnˈevɪtəbl', 'infer': 'ɪnˈfɜː', 'inherent': 'ɪnˈhɪərənt',
    'interesting': 'ˈɪntrəstɪŋ', 'interestinger': 'ˈɪntrəstɪŋə', 'interview': 'ˈɪntəvjuː',
    'investment': 'ɪnˈvestmənt', 'is': 'ɪz', 'it': 'ɪt',
    'japan': 'dʒəˈpæn', 'jealous': 'ˈdʒeləs', 'job': 'dʒɒb', 'journey': 'ˈdʒɜːni',
    'kitchen': 'ˈkɪtʃɪn',
    'late': 'leɪt', 'launch': 'lɔːntʃ', 'letter': 'ˈletə', 'library': 'ˈlaɪbrəri', 'like': 'laɪk',
    'likes': 'laɪks', 'lived': 'lɪvd', 'looking': 'ˈlʊkɪŋ', 'luggage': 'ˈlʌɡɪdʒ',
    'many': 'ˈmeni', 'me': 'miː', 'measure': 'ˈmeʒə', 'medicine': 'ˈmedsn', 'meet': 'miːt',
    'meeting': 'ˈmiːtɪŋ', 'met': 'met', 'meticulous': 'məˈtɪkjələs', 'milk': 'mɪlk',
    'misleading': 'ˌmɪsˈliːdɪŋ', 'mitigate': 'ˈmɪtɪɡeɪt', 'money': 'ˈmʌni', 'moon': 'muːn', 'more': 'mɔː',
    'most': 'məʊst', 'mother': 'ˈmʌðə', 'much': 'mʌtʃ', 'my': 'maɪ',
    'name': 'neɪm', 'negotiate': 'nɪˈɡəʊʃieɪt', 'never': 'ˈnevə', 'no': 'nəʊ', 'not': 'nɒt',
    'nuance': 'ˈnjuːɑːns',
    'obsolete': 'ˈɒbsəliːt', 'of': 'ɒv', 'offer': 'ˈɒfə', 'old': 'əʊld', 'on': 'ɒn', 'once': 'wʌns',
    'one': 'wʌn', 'orange': 'ˈɒrɪndʒ', 'outcome': 'ˈaʊtkʌm',
    'pain': 'peɪn', 'park': 'pɑːk', 'passport': 'ˈpɑːspɔːt', 'pay': 'peɪ', 'phone': 'fəʊn', 'piece': 'piːs',
    'plausible': 'ˈplɔːzəbl', 'please': 'pliːz', 'policy': 'ˈpɒləsi', 'pollution': 'pəˈluːʃn',
    'pragmatic': 'præɡˈmætɪk', 'premise': 'ˈpremɪs', 'price': 'praɪs', 'profit': 'ˈprɒfɪt',
    'project': 'ˈprɒdʒekt', 'protect': 'prəˈtekt', 'proud': 'praʊd',
    'rain': 'reɪn', 'rains': 'reɪnz', 'rang': 'ræŋ', 'rather': 'ˈrɑːðə', 'receipt': 'rɪˈsiːt',
    'recycle': 'ˌriːˈsaɪkl', 'refute': 'rɪˈfjuːt', 'reliable': 'rɪˈlaɪəbl', 'relieved': 'rɪˈliːvd',
    'research': 'rɪˈsɜːtʃ', 'resilient': 'rɪˈzɪliənt', 'responsible': 'rɪˈspɒnsəbl', 'revenue': 'ˈrevənjuː',
    'room': 'ruːm',
    'salary': 'ˈsæləri', 'sale': 'seɪl', 'sat': 'sæt', 'scrutinize': 'ˈskruːtənaɪz', 'seldom': 'ˈseldəm',
    'sending': 'ˈsendɪŋ', 'sent': 'sent', 'she': 'ʃiː', 'shop': 'ʃɒp', 'sightseeing': 'ˈsaɪtsiːɪŋ',
    'significant': 'sɪɡˈnɪfɪkənt', 'since': 'sɪns', 'sister': 'ˈsɪstə', 'skill': 'skɪl', 'sleep': 'sliːp',
    'smoke': 'sməʊk', 'snow': 'snəʊ', 'some': 'sʌm', 'son': 'sʌn', 'sooner': 'ˈsuːnə', 'source': 'sɔːs',
    'species': 'ˈspiːʃiːz', 'start': 'stɑːt', 'started': 'ˈstɑːtɪd', 'starts': 'stɑːts',
    'station': 'ˈsteɪʃn', 'stay': 'steɪ', 'stayed': 'steɪd', 'staying': 'ˈsteɪɪŋ', 'strategy': 'ˈstrætədʒi',
    'street': 'striːt', 'student': 'ˈstjuːdənt', 'suggested': 'səˈdʒestɪd', 'sun': 'sʌn',
    'table': 'ˈteɪbl', 'take': 'teɪk', 'taking': 'ˈteɪkɪŋ', 'taxi': 'ˈtæksi', 'tea': 'tiː',
    'tenacious': 'təˈneɪʃəs', 'than': 'ðæn', 'thank': 'θæŋk', 'that': 'ðæt', 'the': 'ðə', 'then': 'ðen',
    'there': 'ðeə', 'this': 'ðɪs', 'thrive': 'θraɪv', 'time': 'taɪm', 'tired': 'ˈtaɪəd', 'to': 'tuː',
    'tomorrow': 'təˈmɒrəʊ', 'took': 'tʊk', 'two': 'tuː',
    'ubiquitous': 'juːˈbɪkwɪtəs', 'undermine': 'ˌʌndəˈmaɪn', 'unprecedented': 'ʌnˈpresɪdentɪd',
    'vote': 'vəʊt',
    'warm': 'wɔːm', 'was': 'wɒz', 'waste': 'weɪst', 'water': 'ˈwɔːtə', 'we': 'wiː', 'weather': 'ˈweðə',
    'went': 'went', 'were': 'wɜː', 'when': 'wen', 'where': 'weə', 'who': 'huː', 'will': 'wɪl',
    'wind': 'wɪnd', 'window': 'ˈwɪndəʊ', "won't": 'wəʊnt', 'worried': 'ˈwʌrid', 'would': 'wʊd',
    'yes': 'jes', 'yesterday': 'ˈjestədeɪ', 'you': 'juː'
  };

  var ACUTE = '\u0301';
  // Сначала длинные сочетания (дифтонги), потом одиночные звуки
  var VOWELS = [
    ['aɪə', 'айэ'], ['aʊə', 'ауэ'],
    ['eɪ', 'эй'], ['aɪ', 'ай'], ['ɔɪ', 'ой'], ['əʊ', 'оу'], ['aʊ', 'ау'],
    ['ɪə', 'иэ'], ['eə', 'эа'], ['ʊə', 'уэ'],
    ['iː', 'и'], ['ɑː', 'а'], ['ɔː', 'о'], ['uː', 'у'], ['ɜː', 'ё'],
    ['ɪ', 'и'], ['i', 'и'], ['e', 'э'], ['æ', 'э'], ['ɒ', 'о'], ['ʊ', 'у'], ['ʌ', 'а'], ['ə', 'э'], ['u', 'у']
  ];
  var CONS = [
    ['tʃ', 'ч'], ['dʒ', 'дж'],
    ['p', 'п'], ['b', 'б'], ['t', 'т'], ['d', 'д'], ['k', 'к'], ['ɡ', 'г'], ['g', 'г'], ['f', 'ф'],
    ['v', 'в'], ['θ', 'с'], ['ð', 'з'], ['s', 'с'], ['z', 'з'], ['ʃ', 'ш'], ['ʒ', 'ж'], ['h', 'х'],
    ['m', 'м'], ['n', 'н'], ['ŋ', 'н'], ['l', 'л'], ['r', 'р']
  ];
  // й + гласная → йотированная буква
  var IOTA = { 'у': 'ю', 'э': 'е', 'а': 'я', 'о': 'ё' };

  function match(list, s, i) {
    for (var k = 0; k < list.length; k++) if (s.substr(i, list[k][0].length) === list[k][0]) return list[k];
    return null;
  }

  // IPA одного слова → русская транскрипция с ударением
  function ipaToRu(ipa) {
    var out = '';
    var stress = false;
    var prevCons = false;
    var vowelCount = (ipa.match(/eɪ|aɪ|ɔɪ|əʊ|aʊ|ɪə|eə|ʊə|[iɑɔuɜɪeæɒʊʌə]/g) || []).length;
    var i = 0;
    while (i < ipa.length) {
      var c = ipa.charAt(i);
      if (c === 'ˈ') { stress = vowelCount > 1; i++; continue; }
      if (c === 'ˌ' || c === 'ː') { i++; continue; }
      if (c === 'j') {
        var nv = match(VOWELS, ipa, i + 1);
        if (nv) {
          var first = nv[1].charAt(0);
          // после согласной: «стьюдэнт», «экьюрэт»; в начале слова: «ю», «йес»
          var letter = prevCons
            ? 'ь' + (first === 'э' && nv[0] === 'ə' ? 'ю' : (IOTA[first] === 'ю' ? 'ю' : first))
            : (first === 'у' ? 'ю' : first === 'э' ? 'йе' : 'й' + first);
          var rest = nv[1].slice(1);
          out += letter + (stress && letter.slice(-1) !== 'ё' ? ACUTE : '') + rest;
          stress = false; prevCons = false;
          i += 1 + nv[0].length;
          continue;
        }
        out += 'й'; prevCons = true; i++; continue;
      }
      if (c === 'w') {
        out += prevCons ? 'в' : 'у';
        prevCons = true; i++; continue;
      }
      var v = match(VOWELS, ipa, i);
      if (v) {
        var r = v[1];
        if (stress && r.charAt(0) !== 'ё') r = r.charAt(0) + ACUTE + r.slice(1);
        out += r;
        stress = false; prevCons = false;
        i += v[0].length;
        continue;
      }
      var cn = match(CONS, ipa, i);
      if (cn) { out += cn[1]; prevCons = true; i += cn[0].length; continue; }
      out += c; i++;
    }
    return out;
  }

  var WORD_RE = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
  var LATIN_RE = /[A-Za-z]/;
  var CYR_RE = /[А-Яа-яЁё]/;

  function ipaWord(w) { return IPA[w.toLowerCase()] || ''; }

  // Транскрипция фразы целиком: слова заменяются, знаки препинания и пропуски «___» остаются
  function convert(text, fn) {
    var missing = false;
    var res = text.replace(WORD_RE, function (w) {
      var ipa = ipaWord(w);
      if (!ipa) { missing = true; return w; }
      return fn(ipa);
    });
    return missing ? '' : res;
  }

  function toRu(text) { return convert(text, ipaToRu).toLowerCase(); }
  function toIpa(text) { return convert(text, function (ipa) { return ipa; }); }

  // Английские куски строки: в «Что значит «I'm hungry»?» берём только «I'm hungry»
  function englishParts(text) {
    if (!text || !LATIN_RE.test(text)) return [];
    if (!CYR_RE.test(text)) return [text.trim()];
    return (text.match(/[A-Za-z][A-Za-z' _?!.,]*/g) || []).map(function (p) { return p.replace(/[\s.,]+$/, ''); });
  }

  function ruFor(text) {
    return englishParts(text).map(toRu).filter(Boolean).join(' / ');
  }
  // IPA показываем только для коротких кусков (слово или выражение до трёх слов)
  function ipaFor(text) {
    var parts = englishParts(text);
    if (parts.length !== 1 || (parts[0].match(WORD_RE) || []).length > 3) return '';
    var ipa = toIpa(parts[0].replace(/[?!.,]+$/, ''));
    return ipa ? '[' + ipa + ']' : '';
  }

  // Другие разделы (например, «Времена») добавляют свои слова: add({ word: 'ipa' })
  function add(dict) {
    Object.keys(dict).forEach(function (w) { if (!IPA[w.toLowerCase()]) IPA[w.toLowerCase()] = dict[w]; });
  }

  window.KitsuneEn = { toRu: toRu, toIpa: toIpa, ruFor: ruFor, ipaFor: ipaFor, ipaToRu: ipaToRu, has: ipaWord, add: add };
})();
