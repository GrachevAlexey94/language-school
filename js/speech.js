/* Озвучка слов голосом, встроенным в браузер (Web Speech API, speechSynthesis).
   Ничего не скачивает и работает офлайн, но набор голосов зависит от устройства:
   если японского или английского голоса нет, кнопка покажет подсказку. */
(function () {
  var synth = window.speechSynthesis;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var LANGS = { jp: ['ja-JP', 'ja'], en: ['en-GB', 'en-US', 'en'] };
  var NAMES = { jp: 'японского', en: 'английского' };
  var voices = [];
  var voicesLoaded = false;
  var current = null; // кнопка, которая сейчас звучит

  function loadVoices() {
    if (!supported) return;
    var list = synth.getVoices() || [];
    if (list.length) { voices = list; voicesLoaded = true; }
  }
  if (supported) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
    else synth.onvoiceschanged = loadVoices;
  }

  function norm(tag) { return String(tag || '').replace('_', '-').toLowerCase(); }

  // Лучший голос для языка: сначала нужный регион, среди них качественные (Google, Natural, Enhanced…)
  var cache = {};
  function voiceFor(lang) {
    if (cache[lang] !== undefined && voicesLoaded) return cache[lang];
    var best = null, bestScore = -1;
    voices.forEach(function (v) {
      var tag = norm(v.lang);
      var score = -1;
      LANGS[lang].forEach(function (want, i) {
        want = want.toLowerCase();
        if (score < 0 && (tag === want || (want.length === 2 && tag.indexOf(want + '-') === 0))) score = (LANGS[lang].length - i) * 10;
      });
      if (score < 0) return;
      if (/google|natural|neural|enhanced|premium|siri/i.test(v.name)) score += 5;
      if (v.localService) score += 1;
      if (score > bestScore) { best = v; bestScore = score; }
    });
    if (voicesLoaded) cache[lang] = best;
    return best;
  }

  // Что произносить: без пометок в скобках, тильд и пропусков; для «漢字 (かんじ)» — чтение
  function cleanText(text, lang) {
    var s = String(text || '');
    if (lang === 'jp') {
      var m = s.match(/[(（]([^)）]+)[)）]/);
      if (m && /[\u3040-\u30ff]/.test(m[1])) s = m[1];
      s = s.replace(/[(（][^)）]*[)）]/g, '').replace(/[～〜~…]/g, '').replace(/_{2,}/g, '');
    } else {
      s = s.replace(/\([^)]*\)/g, '').replace(/[~…]/g, '').replace(/_{2,}/g, '').split(/\s*[\/;]\s*/)[0];
    }
    return s.replace(/\s+/g, ' ').trim();
  }

  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'speak-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3500);
  }

  function noVoiceMessage(lang) {
    return 'На этом устройстве нет ' + NAMES[lang] + ' голоса для озвучки. ' +
      'Его можно добавить в настройках системы (язык и речь) или открыть сайт в Chrome или Safari.';
  }

  function setPlaying(btn, on) {
    if (!btn) return;
    btn.classList.toggle('is-playing', on);
  }

  function speak(text, lang, btn) {
    if (!supported) { toast('Этот браузер не умеет озвучивать текст.'); return false; }
    var say = cleanText(text, lang);
    if (!say) return false;
    loadVoices();
    var voice = voiceFor(lang);
    // Голоса уже известны, а нужного нет — не говорим чужим голосом
    if (voicesLoaded && !voice) {
      if (btn) btn.classList.add('is-unavailable');
      toast(noVoiceMessage(lang));
      return false;
    }
    synth.cancel();
    setPlaying(current, false);
    var u = new SpeechSynthesisUtterance(say);
    u.lang = voice ? voice.lang : LANGS[lang][0];
    if (voice) u.voice = voice;
    u.rate = lang === 'jp' ? 0.85 : 0.9;
    current = btn || null;
    setPlaying(current, true);
    u.onend = function () { if (current === btn) { setPlaying(btn, false); current = null; } };
    u.onerror = function (e) {
      setPlaying(btn, false);
      if (current === btn) current = null;
      if (e && (e.error === 'language-unavailable' || e.error === 'voice-unavailable')) toast(noVoiceMessage(lang));
    };
    // Chrome иногда «засыпает» на паузе — будим перед новой фразой
    if (synth.paused) synth.resume();
    synth.speak(u);
    return true;
  }

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>' +
    '<path class="speak-btn__wave" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '</svg>';

  // Кнопка с динамиком; text — строка или функция, которая вернёт строку в момент нажатия
  function button(text, lang, cls) {
    if (!supported || !LANGS[lang]) return null;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'speak-btn' + (cls ? ' ' + cls : '');
    b.innerHTML = ICON;
    b.title = 'Послушать';
    b.setAttribute('aria-label', 'Послушать произношение');
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      speak(typeof text === 'function' ? text() : text, lang, b);
    });
    // Не даём нажатию «провалиться» в карточку или вариант ответа под кнопкой
    b.addEventListener('keydown', function (e) { e.stopPropagation(); });
    return b;
  }

  window.KitsuneSpeech = { supported: supported, speak: speak, button: button, clean: cleanText };
})();
