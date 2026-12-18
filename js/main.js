(function () {
  'use strict';

  var DATA = window.KITSUNE_DATA;
  var XP_PER_ANSWER = 10;
  var XP_PER_TAIL = 100;
  var MAX_TAILS = 9;

  /* ===================== Прогресс (localStorage) ===================== */
  var STORE_KEY = 'kitsune-progress';
  var state = load();

  function load() {
    var base = { xp: 0, streak: 0, lastDay: null, level: {}, prog: { en: {}, jp: {} }, today: { day: null, n: 0 }, known: {}, book: {}, tenses: {} };
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved) {
        base.xp = saved.xp || 0;
        base.streak = saved.streak || 0;
        base.lastDay = saved.lastDay || null;
        base.level = saved.level || {};
        base.known = saved.known || {};
        base.book = saved.book || {};
        base.tenses = saved.tenses || {};
        base.prog = { en: (saved.prog && saved.prog.en) || {}, jp: (saved.prog && saved.prog.jp) || {} };
        base.today = saved.today || base.today;
      }
    } catch (e) { /* нет доступа к хранилищу */ }
    return base;
  }
  var saveListeners = [];
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    saveListeners.forEach(function (cb) { cb(state); });
  }
  // Доступ к прогрессу для личного кабинета (js/account.js)
  window.KitsuneProgress = {
    get: function () { return JSON.parse(JSON.stringify(state)); },
    replace: function (data) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
    },
    onSave: function (cb) { saveListeners.push(cb); }
  };

  function dayKey(date) {
    var d = date || new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function yesterdayKey() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  }
  // Серия обнуляется, если пропущен день
  if (state.lastDay && state.lastDay !== dayKey() && state.lastDay !== yesterdayKey()) {
    state.streak = 0;
    save();
  }

  function tails() { return Math.min(MAX_TAILS, 1 + Math.floor(state.xp / XP_PER_TAIL)); }

  function renderStats(bump) {
    var values = { streak: state.streak, xp: state.xp, tails: tails() };
    Object.keys(values).forEach(function (key) {
      document.querySelectorAll('[data-stat="' + key + '"]').forEach(function (el) {
        if (bump && String(values[key]) !== el.textContent) {
          var item = el.closest('.stats__item');
          item.classList.remove('is-bump');
          void item.offsetWidth;
          item.classList.add('is-bump');
        }
        el.textContent = values[key];
      });
    });
  }

  function addXp(amount) {
    state.xp += amount;
    if (state.lastDay !== dayKey()) {
      state.streak = state.lastDay === yesterdayKey() ? state.streak + 1 : 1;
      state.lastDay = dayKey();
    }
    save();
    renderStats(true);
  }

  /* ===================== Шапка и меню ===================== */
  var header = document.querySelector('.header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) navObserver.observe(s);
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ===================== Лепестки сакуры ===================== */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sakura = document.querySelector('.sakura');
  if (sakura && !reduceMotion) {
    var count = window.innerWidth < 600 ? 10 : 20;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      var flower = Math.random() < 0.18; // иногда падает целый цветок
      var size = flower ? 28 + Math.random() * 14 : 22 + Math.random() * 16;
      p.className = 'petal';
      p.innerHTML = '<span class="petal__inner"><svg viewBox="0 0 10 10"><use href="#sakura-' +
        (flower ? 'flower' : 'petal') + '" width="10" height="10"/></svg></span>';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.setProperty('--sway', (30 + Math.random() * 70) * (Math.random() < 0.5 ? -1 : 1) + 'px');
      p.style.setProperty('--rot', Math.round(Math.random() * 360) + 'deg');
      p.style.animationDuration = 12 + Math.random() * 14 + 's';
      p.style.animationDelay = -Math.random() * 26 + 's';
      p.style.opacity = 0.55 + Math.random() * 0.4;
      var inner = p.firstChild;
      inner.style.animationDuration = 2 + Math.random() * 3 + 's';
      inner.style.animationDelay = -Math.random() * 3 + 's';
      sakura.appendChild(p);
    }
  }

  /* ===================== Вспомогательное ===================== */
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function setLangAttr(node, lang) { if (lang === 'jp') node.lang = 'ja'; }

  /* Озвучка: кнопка с динамиком (js/speech.js). Без поддержки в браузере кнопки нет */
  var SPEECH = window.KitsuneSpeech;
  function addSpeak(node, text, lang, cls) {
    var b = SPEECH && SPEECH.button(text, lang, cls);
    if (b) node.appendChild(b);
    return b;
  }
  var JP_CHARS = /[\u3040-\u30ff\u4e00-\u9faf]/;
  // Текст на изучаемом языке внутри вопроса урока: «…» или весь вопрос
  function lessonSpeechText(q, lang) {
    if (/^Как читается/.test(q) || /_{2,}/.test(q)) return '';
    var m = q.match(/«([^»]+)»/);
    var text = m ? m[1] : q;
    if (lang === 'jp') return JP_CHARS.test(text) ? text : '';
    if (lang === 'en') return /[A-Za-z]/.test(text) && !/[А-Яа-яЁё]/.test(text) ? text : '';
    return '';
  }

  /* Русская транскрипция под японским текстом */
  var RU = window.KitsuneRu;
  RU.addWords([].concat.apply([], window.KITSUNE_COURSE.jp.concat((window.KITSUNE_CARDS || {}).jp || []).map(function (lvl) {
    return [].concat.apply([], (lvl || []).map(function (t) { return t.words; }));
  })));
  function addRu(node, text, tag) {
    var ru = RU.ruFor(text);
    if (!ru) return;
    var span = el(tag || 'span', 'ru-tr', ru);
    span.lang = 'ru';
    span.title = 'Как произносится';
    node.appendChild(span);
  }

  /* Транскрипция под английским текстом: [IPA] для слов и коротких выражений + русская */
  var EN = window.KitsuneEn;
  function addEn(node, text, opts) {
    opts = opts || {};
    var ru = EN.ruFor(text);
    if (!ru) return;
    var ipa = opts.ipa === false ? '' : EN.ipaFor(text);
    var span = el(opts.tag || 'span', 'ru-tr en-tr');
    if (ipa) {
      var ip = el('span', 'en-tr__ipa', ipa);
      ip.title = 'Международная транскрипция';
      span.appendChild(ip);
    }
    var r = el('span', 'en-tr__ru', ru);
    r.lang = 'ru';
    r.title = 'Как произносится (ударение отмечено знаком ´)';
    span.appendChild(r);
    node.appendChild(span);
  }
  // Транскрипция для текста урока или теста на любом из языков
  function addTr(node, text, lang, opts) {
    if (lang === 'jp') addRu(node, text);
    else if (lang === 'en') addEn(node, text, opts);
  }

  /* ===================== Тест уровня ===================== */
  var quiz = document.getElementById('quiz');
  var quizLang = null;
  var quizIndex = 0;
  var quizCorrect = [];

  function showScreen(name) {
    quiz.querySelectorAll('.quiz__screen').forEach(function (s) {
      s.hidden = s.dataset.screen !== name;
    });
  }

  quiz.querySelectorAll('[data-quiz-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { startQuiz(btn.dataset.quizLang); });
  });

  function startQuiz(lang) {
    quizLang = lang;
    quizIndex = 0;
    quizCorrect = [0, 0, 0, 0, 0];
    showScreen('question');
    renderQuestion();
  }

  function renderQuestion() {
    var test = DATA.languages[quizLang].test;
    var item = test[quizIndex];
    document.getElementById('quiz-bar').style.width = (quizIndex / test.length * 100) + '%';
    document.getElementById('quiz-counter').textContent = 'Вопрос ' + (quizIndex + 1) + ' из ' + test.length;
    var q = document.getElementById('quiz-q');
    q.textContent = item.q;
    setLangAttr(q, quizLang);
    if (!/^Как читается/.test(item.q)) addTr(q, item.q, quizLang);
    var box = document.getElementById('quiz-options');
    box.innerHTML = '';
    item.options.forEach(function (text, idx) {
      var b = el('button', 'option', text);
      setLangAttr(b, quizLang);
      addTr(b, text, quizLang);
      b.addEventListener('click', function () { answerQuestion(idx); });
      box.appendChild(b);
    });
  }

  function answerQuestion(idx) {
    var item = DATA.languages[quizLang].test[quizIndex];
    if (idx === item.answer) quizCorrect[item.level]++;
    quizIndex++;
    if (quizIndex < DATA.languages[quizLang].test.length) renderQuestion();
    else finishQuiz();
  }
  document.getElementById('quiz-skip').addEventListener('click', function () { answerQuestion(-1); });

  // Уровень = самый высокий из идущих подряд, где верно хотя бы 2 из 3 ответов. -1 значит «с нуля».
  function computeLevel(correct) {
    var level = -1;
    for (var i = 0; i < correct.length; i++) {
      if (correct[i] >= 2) level = i; else break;
    }
    return level;
  }

  function finishQuiz() {
    var lang = DATA.languages[quizLang];
    var level = computeLevel(quizCorrect);
    var total = quizCorrect.reduce(function (a, b) { return a + b; }, 0);
    state.level[quizLang] = level;
    save();

    document.getElementById('quiz-bar').style.width = '100%';
    document.getElementById('result-lang').textContent = lang.name + ' · верных ответов: ' + total + ' из ' + lang.test.length;
    var levelText, desc;
    if (level < 0) {
      levelText = 'С нуля';
      desc = 'Отличная точка старта! Начните с первой темы уровня ' + lang.levels[0] + ', и уже через неделю вы удивитесь своему прогрессу.';
    } else {
      levelText = lang.levels[level] + ' · ' + lang.levelNames[level];
      desc = level === lang.levels.length - 1
        ? 'Впечатляет! Все темы открыты. Повторяйте сложные задания, чтобы держать язык в форме.'
        : 'Уровни до ' + lang.levels[level] + ' засчитаны. Продолжайте с уровня ' + lang.levels[level + 1] + ' в разделе «Уроки».';
    }
    document.getElementById('result-level').textContent = levelText;
    document.getElementById('result-desc').textContent = desc;
    showScreen('result');
    setPathLang(quizLang);
    setWordsLang(quizLang);
    renderBook();
  }

  document.getElementById('quiz-restart').addEventListener('click', function () { showScreen('start'); });

  /* ===================== Курс: темы и уроки ===================== */
  var COURSE = window.KITSUNE_COURSE;
  var GRAMMAR = window.KITSUNE_GRAMMAR;
  var KANA = window.KITSUNE_KANA;
  var LESSONS_PER_THEME = 5;   // 3 урока новых слов, закрепление, повторение с прошлыми темами
  var LESSONS_PER_GRAMMAR = 2;
  var THEMES_PER_BLOCK = 4;    // после каждых 4 тем идёт грамматика
  var EXAM_SIZE = 20;
  var EXAM_MAX_MISTAKES = 3;
  var DAILY_GOAL = 3;

  function wTerm(lang, w) { return w[0]; }
  function wReading(lang, w) { return lang === 'jp' ? w[1] : ''; }
  function wTr(lang, w) { return lang === 'jp' ? w[2] : w[1]; }

  // Грамматика уровня: практика из data.js + темы из grammar.js
  function levelGrammar(lang, lvl) {
    var practice = DATA.languages[lang].units[lvl];
    var list = [{ key: lvl + '-p', title: 'Практика: ' + practice.title, icon: practice.icon, tasks: practice.tasks }];
    ((GRAMMAR[lang] || [])[lvl] || []).forEach(function (g, i) {
      list.push({ key: lvl + '-g' + (i + 1), title: 'Грамматика: ' + g.title, icon: g.icon, tasks: g.tasks });
    });
    return list;
  }

  // Узлы уровня: темы, после каждых 4 тем грамматика, в конце экзамен
  var unitsCache = {};
  function levelUnits(lang, lvl) {
    var cacheKey = lang + lvl;
    if (unitsCache[cacheKey]) return unitsCache[cacheKey];
    var grammar = levelGrammar(lang, lvl);
    var units = [];
    COURSE[lang][lvl].forEach(function (theme, i) {
      units.push({ key: lvl + '-' + i, title: theme.title, icon: theme.icon, total: LESSONS_PER_THEME, theme: theme });
      var g = grammar[Math.floor(i / THEMES_PER_BLOCK)];
      if ((i + 1) % THEMES_PER_BLOCK === 0 && g) {
        units.push({ key: g.key, title: g.title, icon: g.icon, total: LESSONS_PER_GRAMMAR, grammar: g });
      }
    });
    units.push({ key: lvl + '-x', title: 'Экзамен уровня', icon: '🏆', total: 1, exam: true });
    unitsCache[cacheKey] = units;
    return units;
  }

  function progressOf(lang, key) { return (state.prog[lang] && state.prog[lang][key]) || 0; }
  function setProgress(lang, key, value) {
    if (!state.prog[lang]) state.prog[lang] = {};
    state.prog[lang][key] = value;
  }
  function unitDone(lang, unit) { return progressOf(lang, unit.key) >= unit.total; }
  function testLevel(lang) { return state.level[lang] == null ? -1 : state.level[lang]; }
  function levelComplete(lang, lvl) {
    return levelUnits(lang, lvl).every(function (u) { return unitDone(lang, u); });
  }
  // Уровень пройден, если засчитан по тесту или сдан экзамен
  function levelPassed(lang, lvl) { return lvl <= testLevel(lang) || progressOf(lang, lvl + '-x') >= 1; }
  function levelOpen(lang, lvl) { return lvl === 0 || levelPassed(lang, lvl - 1); }

  // Номер дня для одной попытки экзамена в день
  function dayNumber() { return Math.floor(new Date(dayKey().replace(/-/g, '/')).getTime() / 86400000); }
  function examTriedToday(lang, lvl) { return progressOf(lang, lvl + '-xt') === dayNumber(); }

  // Раньше уровень состоял из 4 тем по 3 урока и практики. Тем, кто его так прошёл, засчитываем уровень.
  // В старом курсе счётчик темы останавливался на 3, в новом до практики доходят только с 5 уроками в каждой теме.
  (function migrateOldCourse() {
    var changed = false;
    ['en', 'jp'].forEach(function (lang) {
      COURSE[lang].forEach(function (_, lvl) {
        if (progressOf(lang, lvl + '-x') >= 1 || progressOf(lang, lvl + '-p') < 1) return;
        for (var i = 0; i < 4; i++) if (progressOf(lang, lvl + '-' + i) !== 3) return;
        setProgress(lang, lvl + '-x', 1);
        changed = true;
      });
    });
    if (changed) save();
  })();

  function unitStatus(lang, lvl, idx) {
    var units = levelUnits(lang, lvl);
    var unit = units[idx];
    if (unitDone(lang, unit)) return 'done';
    if (!levelOpen(lang, lvl)) return 'locked';
    if (unit.exam) {
      if (levelPassed(lang, lvl)) return 'done';
      var ready = units.every(function (u) { return u.exam || unitDone(lang, u); });
      if (!ready) return 'locked';
      return examTriedToday(lang, lvl) ? 'wait' : 'current';
    }
    if (lvl <= testLevel(lang) || idx === 0 || unitDone(lang, units[idx - 1]) || progressOf(lang, unit.key) > 0) return 'current';
    return 'locked';
  }

  // Текущий уровень ученика: первый не пройденный
  function currentLevel(lang) {
    var n = DATA.languages[lang].levels.length;
    for (var i = 0; i < n; i++) if (!levelPassed(lang, i)) return i;
    return n - 1;
  }

  /* ---------- Генерация заданий ---------- */
  function pickDistractors(correct, pool, count) {
    var seen = {};
    seen[correct] = true;
    var out = [];
    shuffle(pool).forEach(function (v) {
      if (out.length < count && v && !seen[v]) { seen[v] = true; out.push(v); }
    });
    return out;
  }

  function makeChoice(q, correct, pool) {
    var options = shuffle([correct].concat(pickDistractors(correct, pool, 3)));
    return { type: 'choice', q: q, options: options, answer: options.indexOf(correct) };
  }

  // Перемешать варианты готового задания, чтобы правильный ответ не стоял на одном месте
  function shuffleTask(task) {
    if (task.type !== 'choice') return task;
    var right = task.options[task.answer];
    var options = shuffle(task.options);
    var copy = {};
    Object.keys(task).forEach(function (k) { copy[k] = task[k]; });
    copy.options = options;
    copy.answer = options.indexOf(right);
    return copy;
  }

  function termLabel(lang, w, withReading) {
    var r = wReading(lang, w);
    return withReading && r ? wTerm(lang, w) + ' (' + r + ')' : wTerm(lang, w);
  }

  // dir: 'tr' — что значит слово, 'term' — как сказать, 'reading' — как читается
  function wordTask(lang, w, dir, pool, withReading) {
    if (dir === 'tr') {
      return makeChoice('Что значит «' + termLabel(lang, w, withReading) + '»?', wTr(lang, w),
        pool.map(function (p) { return wTr(lang, p); }));
    }
    if (dir === 'reading') {
      return makeChoice('Как читается «' + wTerm(lang, w) + '»?', wReading(lang, w),
        pool.filter(function (p) { return wReading(lang, p); }).map(function (p) { return wReading(lang, p); }));
    }
    return makeChoice('Как сказать «' + wTr(lang, w) + '»?', termLabel(lang, w, withReading),
      pool.map(function (p) { return termLabel(lang, p, withReading); }));
  }

  function mixedTask(lang, w, i, pool) {
    var dir = i % 2 ? 'term' : 'tr';
    if (lang === 'jp' && wReading(lang, w) && i % 3 === 2) dir = 'reading';
    return wordTask(lang, w, dir, pool, false);
  }

  function levelWords(lang, lvl) {
    return COURSE[lang][lvl].reduce(function (all, t) { return all.concat(t.words); }, []);
  }

  function themeLessonTasks(lang, lvl, theme, lessonIdx) {
    var pool = levelWords(lang, lvl);
    var words = theme.words;
    var tasks = [];
    if (lessonIdx < 3) {
      // Уроки 1–3: по 4 новых слова с подсказкой чтения
      var part = words.slice(lessonIdx * 4, lessonIdx * 4 + 4);
      part.forEach(function (w) { tasks.push(wordTask(lang, w, 'tr', pool, true)); });
      shuffle(part).slice(0, 2).forEach(function (w) { tasks.push(wordTask(lang, w, 'term', pool, true)); });
    } else if (lessonIdx === 3) {
      // Урок 4: все слова темы без подсказок
      shuffle(words).forEach(function (w, i) { tasks.push(mixedTask(lang, w, i, pool)); });
    } else {
      // Урок 5: повторение темы вместе со словами прошлых тем
      var idx = COURSE[lang][lvl].indexOf(theme);
      var earlier = [];
      COURSE[lang][lvl].slice(0, idx).forEach(function (t) { earlier = earlier.concat(t.words); });
      if (!earlier.length && lvl > 0) earlier = levelWords(lang, lvl - 1);
      var list = shuffle(words).slice(0, 8).concat(shuffle(earlier).slice(0, 4));
      shuffle(list).forEach(function (w, i) { tasks.push(mixedTask(lang, w, i, pool.concat(earlier))); });
    }
    return tasks;
  }

  function examTasks(lang, lvl) {
    var pool = levelWords(lang, lvl);
    var grammar = [];
    levelGrammar(lang, lvl).forEach(function (g) { grammar = grammar.concat(g.tasks); });
    var tasks = shuffle(pool).slice(0, EXAM_SIZE - 6).map(function (w, i) { return mixedTask(lang, w, i, pool); });
    tasks = tasks.concat(shuffle(grammar).slice(0, 6).map(shuffleTask));
    return shuffle(tasks);
  }

  /* ---------- Путь ---------- */
  var pathLang = 'en';
  var pathEl = document.getElementById('path');
  var pathOpenLevel = { en: null, jp: null }; // какой уровень раскрыт (null — текущий)

  function setPathLang(lang) {
    pathLang = lang;
    renderPath();
  }

  function todayCount() { return state.today.day === dayKey() ? state.today.n : 0; }

  function lessonsLeft(lang, lvl) {
    return levelUnits(lang, lvl).reduce(function (sum, u) {
      return sum + Math.max(0, u.total - progressOf(lang, u.key));
    }, 0);
  }

  function renderPath() {
    var lang = DATA.languages[pathLang];
    var cur = currentLevel(pathLang);
    var tl = state.level[pathLang];
    var left = levelPassed(pathLang, cur) ? 0 : lessonsLeft(pathLang, cur);
    document.getElementById('path-level').textContent =
      'Сейчас вы на уровне ' + lang.levels[cur] + ' · ' + lang.levelNames[cur] +
      (left ? '. До экзамена уровня ' + left + ' ур., это примерно ' + Math.ceil(left / DAILY_GOAL) + ' дн. по цели дня.' : '.') +
      (tl == null ? ' Пройдите тест, чтобы пропустить знакомые уровни.' : '');

    var n = todayCount();
    var goal = document.getElementById('daily-goal');
    goal.querySelector('[data-goal-text]').textContent = n >= DAILY_GOAL
      ? 'Цель дня выполнена: ' + n + ' ур. Так держать!'
      : 'Цель дня: ' + n + ' из ' + DAILY_GOAL + ' уроков';
    goal.querySelector('.progress__bar').style.width = Math.min(100, n / DAILY_GOAL * 100) + '%';

    var openLvl = pathOpenLevel[pathLang] == null ? cur : pathOpenLevel[pathLang];
    pathEl.className = 'path path--' + pathLang;
    pathEl.innerHTML = '';
    lang.levels.forEach(function (levelName, lvl) {
      var units = levelUnits(pathLang, lvl);
      var themes = units.filter(function (u) { return !u.exam; });
      var doneCount = themes.filter(function (u) { return unitDone(pathLang, u); }).length;
      var open = levelOpen(pathLang, lvl);
      var expanded = lvl === openLvl;
      var head = el('li', 'path__head' + (open ? '' : ' is-locked') + (expanded ? ' is-open' : ''));
      var toggle = el('button', 'path__toggle');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.appendChild(el('b', null, (open ? '' : '🔒 ') + levelName + ' · ' + lang.levelNames[lvl]));
      var note;
      if (lvl <= testLevel(pathLang) && doneCount < themes.length) note = 'засчитан по тесту';
      else if (progressOf(pathLang, lvl + '-x') >= 1) note = 'экзамен сдан · тем пройдено: ' + doneCount + ' из ' + themes.length;
      else note = 'тем пройдено: ' + doneCount + ' из ' + themes.length;
      toggle.appendChild(el('small', null, note));
      toggle.addEventListener('click', function () {
        pathOpenLevel[pathLang] = expanded ? -1 : lvl;
        renderPath();
      });
      head.appendChild(toggle);
      pathEl.appendChild(head);
      if (!expanded) return;

      var prevStatus = null;
      units.forEach(function (unit, idx) {
        var status = unitStatus(pathLang, lvl, idx);
        if (idx > 0) pathEl.appendChild(foxTrail(ZIGZAG[(idx - 1) % 4], ZIGZAG[idx % 4], prevStatus, status));
        prevStatus = status;
        var count = progressOf(pathLang, unit.key);
        var li = el('li', 'node node--' + (status === 'wait' ? 'locked' : status) + (unit.grammar ? ' node--grammar' : '') + (unit.exam ? ' node--exam' : ''));
        li.style.setProperty('--x', ZIGZAG[idx % 4]);
        var btn = el('button', 'node__btn', status === 'locked' ? '🔒' : status === 'done' ? '✓' : unit.icon);
        btn.disabled = status === 'locked' || status === 'wait';
        btn.setAttribute('aria-label', unit.title + (status === 'locked' ? ' (закрыто)' : ', уроков пройдено ' + Math.min(count, unit.total) + ' из ' + unit.total));
        btn.addEventListener('click', function () { startUnitLesson(pathLang, lvl, unit); });
        var label = el('span', 'node__label', unit.title);
        var dots = '';
        if (unit.exam) {
          dots = status === 'wait' ? 'новая попытка завтра'
            : status === 'locked' ? 'после всех тем уровня'
            : status === 'done' ? 'сдан' : EXAM_SIZE + ' заданий, ошибок не больше ' + EXAM_MAX_MISTAKES;
        } else {
          for (var i = 0; i < unit.total; i++) dots += i < count ? '●' : '○';
        }
        label.appendChild(el('small', null, dots));
        li.appendChild(btn);
        li.appendChild(label);
        pathEl.appendChild(li);
      });
    });
  }

  // Смещение тем змейкой: по центру, вправо, по центру, влево
  var ZIGZAG = [0, 1, 0, -1];
  var PAWS_PER_TRAIL = 4;

  // Следы лисы от одной темы к другой. Пройденный отрезок — яркий,
  // отрезок к текущей теме — с анимацией, закрытый — бледный.
  function foxTrail(from, to, prevStatus, status) {
    var state = prevStatus !== 'done' ? 'locked' : status === 'done' ? 'done' : 'current';
    var li = el('li', 'path__trail path__trail--' + state);
    li.setAttribute('aria-hidden', 'true');
    li.style.setProperty('--from', from);
    li.style.setProperty('--to', to);
    for (var i = 0; i < PAWS_PER_TRAIL; i++) {
      var paw = el('span', 'paw' + (i % 2 ? ' paw--right' : ''));
      paw.style.setProperty('--t', (i + 0.5) / PAWS_PER_TRAIL);
      paw.style.setProperty('--i', i);
      li.appendChild(paw);
    }
    return li;
  }

  function startUnitLesson(lang, lvl, unit) {
    var count = progressOf(lang, unit.key);
    var lessonIdx = count >= unit.total ? Math.floor(Math.random() * unit.total) : count;
    var levels = DATA.languages[lang].levels;
    var tasks;
    if (unit.exam) tasks = examTasks(lang, lvl);
    else if (unit.grammar) tasks = (lessonIdx === 0 ? unit.grammar.tasks : shuffle(unit.grammar.tasks)).map(shuffleTask);
    else tasks = themeLessonTasks(lang, lvl, unit.theme, lessonIdx);
    var title = DATA.languages[lang].name + ' · ' + unit.title +
      (unit.total > 1 ? ' · урок ' + (lessonIdx + 1) + ' из ' + unit.total : '');
    openLesson({
      lang: lang,
      title: title,
      tasks: tasks,
      onFinish: function (result) {
        if (unit.exam) {
          setProgress(lang, lvl + '-xt', dayNumber());
          if (result.mistakes > EXAM_MAX_MISTAKES) {
            return {
              title: 'Экзамен не сдан',
              text: 'Ошибок: ' + result.mistakes + ', а можно не больше ' + EXAM_MAX_MISTAKES +
                '. Повторите темы уровня и попробуйте снова завтра.'
            };
          }
          setProgress(lang, lvl + '-x', 1);
          pathOpenLevel[lang] = null;
          return {
            title: 'Экзамен сдан!',
            text: lvl + 1 < levels.length
              ? '🎉 Уровень ' + levels[lvl] + ' пройден! Открыт уровень ' + levels[lvl + 1] + '.'
              : '🎉 Вы прошли весь курс! Вы настоящая кицунэ.'
          };
        }
        if (count < unit.total) setProgress(lang, unit.key, count + 1);
        var units = levelUnits(lang, lvl);
        var examReady = !levelPassed(lang, lvl) && units.every(function (u) { return u.exam || unitDone(lang, u); });
        return examReady ? 'Все темы уровня ' + levels[lvl] + ' пройдены. Можно сдавать экзамен!' : '';
      }
    });
  }

  // Тренировка дня: слова из уже открытых тем
  document.getElementById('daily-btn').addEventListener('click', function () {
    var lang = pathLang;
    var lvl = currentLevel(lang);
    var words = [];
    for (var l = 0; l <= lvl; l++) {
      levelUnits(lang, l).forEach(function (u) {
        if (u.theme && (progressOf(lang, u.key) > 0 || l < lvl)) words = words.concat(u.theme.words);
      });
    }
    if (words.length < 4) words = COURSE[lang][lvl][0].words.slice();
    var pool = levelWords(lang, lvl).concat(words);
    var tasks = shuffle(words).slice(0, 8).map(function (w, i) {
      var dir = i % 2 ? 'term' : 'tr';
      if (lang === 'jp' && wReading(lang, w) && i % 3 === 2) dir = 'reading';
      return wordTask(lang, w, dir, pool, false);
    });
    openLesson({ lang: lang, title: DATA.languages[lang].name + ' · тренировка дня', tasks: tasks });
  });

  /* ===================== Урок ===================== */
  var lessonEl = document.getElementById('lesson');
  var lessonBody = document.getElementById('lesson-body');
  var lessonFoot = document.getElementById('lesson-foot');
  var lessonCheck = document.getElementById('lesson-check');
  var lessonFeedback = document.getElementById('lesson-feedback');
  var lessonQ = document.getElementById('lesson-q');
  var lesson = null;
  var lastFocus = null;

  // spec: { lang, title, tasks, onFinish?, countsForGoal? }
  function openLesson(spec) {
    lesson = {
      lang: spec.lang, tasks: spec.tasks.slice(), index: 0, checked: false, mistakes: 0, earned: 0,
      onFinish: spec.onFinish, countsForGoal: spec.countsForGoal !== false
    };
    lastFocus = document.activeElement;
    document.getElementById('lesson-title').textContent = spec.title;
    lessonEl.hidden = false;
    document.body.classList.add('menu-open');
    renderTask();
    document.getElementById('lesson-close').focus();
  }

  function closeLesson() {
    lessonEl.hidden = true;
    document.body.classList.remove('menu-open');
    lesson = null;
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById('lesson-close').addEventListener('click', closeLesson);
  lessonEl.addEventListener('click', function (e) { if (e.target === lessonEl) closeLesson(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lessonEl.hidden) closeLesson(); else setMenu(false);
  });

  function setFoot(kind, text) {
    lessonFoot.classList.remove('is-good', 'is-bad');
    if (kind) lessonFoot.classList.add(kind);
    lessonFeedback.textContent = text || '';
  }

  function renderTask() {
    var task = lesson.tasks[lesson.index];
    lesson.checked = false;
    document.getElementById('lesson-bar').style.width = (lesson.index / lesson.tasks.length * 100) + '%';
    lessonQ.hidden = false;
    lessonQ.textContent = task.q;
    setLangAttr(lessonQ, lesson.lang);
    var say = lessonSpeechText(task.q, lesson.lang);
    if (say) addSpeak(lessonQ, say, lesson.lang, 'lesson__speak');
    if (!task.noRu && !/^Как читается/.test(task.q)) addTr(lessonQ, task.q, lesson.lang);
    lessonBody.innerHTML = '';
    lessonCheck.textContent = 'Проверить';
    lessonCheck.disabled = true;
    setFoot(null, '');

    if (task.type === 'choice') renderChoice(task);
    else renderBuild(task);
  }

  function renderChoice(task) {
    var box = el('div', 'options');
    var selected = -1;
    task.options.forEach(function (text, idx) {
      var b = el('button', 'option', text);
      setLangAttr(b, lesson.lang);
      if (!task.noRu) addTr(b, text, lesson.lang);
      b.addEventListener('click', function () {
        if (lesson.checked) return;
        selected = idx;
        box.querySelectorAll('.option').forEach(function (o, i) { o.classList.toggle('is-selected', i === idx); });
        lessonCheck.disabled = false;
      });
      box.appendChild(b);
    });
    lessonBody.appendChild(box);
    lesson.check = function () {
      var ok = selected === task.answer;
      box.querySelectorAll('.option').forEach(function (o, i) {
        o.disabled = true;
        o.classList.remove('is-selected');
        if (i === task.answer) o.classList.add('is-correct');
        else if (i === selected) o.classList.add('is-wrong');
      });
      return { ok: ok, right: task.options[task.answer] };
    };
  }

  function renderBuild(task) {
    var answerBox = el('div', 'build__answer');
    var bank = el('div', 'build__bank');
    var picked = [];
    var sep = lesson.lang === 'jp' ? '' : ' ';
    shuffle(task.answer.concat(task.extra || [])).forEach(function (word) {
      var chip = el('button', 'chip', word);
      setLangAttr(chip, lesson.lang);
      addTr(chip, word, lesson.lang, { ipa: false });
      chip.addEventListener('click', function () {
        if (lesson.checked) return;
        chip.disabled = true;
        var placed = el('button', 'chip', word);
        setLangAttr(placed, lesson.lang);
        addTr(placed, word, lesson.lang, { ipa: false });
        picked.push(word);
        placed.addEventListener('click', function () {
          if (lesson.checked) return;
          picked.splice(Array.prototype.indexOf.call(answerBox.children, placed), 1);
          placed.remove();
          chip.disabled = false;
          lessonCheck.disabled = picked.length === 0;
        });
        answerBox.appendChild(placed);
        lessonCheck.disabled = false;
      });
      bank.appendChild(chip);
    });
    lessonBody.appendChild(answerBox);
    lessonBody.appendChild(bank);
    lesson.check = function () {
      var ok = picked.join('|') === task.answer.join('|');
      return { ok: ok, right: task.answer.join(sep) };
    };
  }

  lessonCheck.addEventListener('click', function () {
    if (!lesson) return;
    if (lesson.done) { closeLesson(); return; }
    if (!lesson.checked) {
      var res = lesson.check();
      lesson.checked = true;
      if (res.ok) {
        lesson.earned += XP_PER_ANSWER;
        addXp(XP_PER_ANSWER);
        setFoot('is-good', 'Верно! +' + XP_PER_ANSWER + ' опыта');
      } else {
        lesson.mistakes++;
        // Ошибочное задание повторится в конце урока
        lesson.tasks.push(lesson.tasks[lesson.index]);
        setFoot('is-bad', 'Правильно: ' + res.right);
      }
      lessonCheck.textContent = 'Дальше';
      return;
    }
    lesson.index++;
    if (lesson.index < lesson.tasks.length) renderTask();
    else finishLesson();
  });

  function finishLesson() {
    var extra = lesson.onFinish ? lesson.onFinish({ mistakes: lesson.mistakes }) : '';
    var doneTitle = 'Урок пройден!';
    if (extra && typeof extra === 'object') { doneTitle = extra.title; extra = extra.text; }
    if (lesson.countsForGoal) {
      if (state.today.day !== dayKey()) state.today = { day: dayKey(), n: 0 };
      state.today.n++;
    }
    save();
    lesson.done = true;
    document.getElementById('lesson-bar').style.width = '100%';
    lessonQ.hidden = true;
    setFoot(null, '');
    lessonBody.innerHTML = '';
    var box = el('div', 'lesson__done');
    var fox = el('img');
    fox.src = 'img/logo.png';
    fox.alt = '';
    fox.className = 'quiz__fox';
    box.appendChild(fox);
    box.appendChild(el('strong', null, doneTitle));
    if (extra) box.appendChild(el('p', 'lesson__levelup', extra));
    box.appendChild(el('p', null, '+' + lesson.earned + ' опыта · ошибок: ' + lesson.mistakes + ' · серия: ' + state.streak + ' дн.'));
    if (lesson.countsForGoal) {
      var n = todayCount();
      box.appendChild(el('p', null, n >= DAILY_GOAL
        ? 'Цель дня выполнена! Уроков сегодня: ' + n
        : 'Цель дня: ' + n + ' из ' + DAILY_GOAL + ' уроков'));
    }
    var t = el('div', 'tails');
    t.setAttribute('aria-label', 'Хвостов у лисы: ' + tails() + ' из ' + MAX_TAILS);
    for (var i = 0; i < MAX_TAILS; i++) t.appendChild(el('span', i < tails() ? 'on' : '', '🦊'));
    box.appendChild(t);
    var left = XP_PER_TAIL - (state.xp % XP_PER_TAIL);
    box.appendChild(el('p', null, tails() >= MAX_TAILS
      ? 'Ваша лиса достигла девяти хвостов!'
      : 'До следующего хвоста: ' + left + ' опыта'));
    lessonBody.appendChild(box);
    lessonCheck.textContent = 'Продолжить';
    lessonCheck.disabled = false;
    renderPath();
    renderWords();
    renderKana();
  }

  /* ===================== Карточки слов ===================== */
  var REVIEW_URL = ''; // ссылка на форму отзывов; пока пусто, кнопка скрыта
  var wordsLang = 'en';
  var wordsLevel = 0;
  var wordsGrid = document.getElementById('words-grid');
  var wordsLevels = document.getElementById('words-levels');

  function setWordsLang(lang) {
    wordsLang = lang;
    wordsLevel = currentLevel(lang);
    renderWords();
  }

  // Карточка с переворотом и отметкой «знаю»
  function flipCard(opts) {
    var isKnown = state.known[opts.key] === 1;
    var card = el('div', 'word ' + opts.cls + (isKnown ? ' is-known' : ''));
    // div вместо button: в Safari на iPhone 3D-переворот внутри <button> не работает
    var inner = el('div', 'word__inner');
    inner.setAttribute('role', 'button');
    inner.tabIndex = 0;
    inner.setAttribute('aria-pressed', 'false');
    inner.setAttribute('aria-label', opts.front + ', перевернуть');
    var front = el('span', 'word__face word__face--front');
    var t = el('span', 'word__term', opts.front);
    if (opts.ja) t.lang = 'ja';
    front.appendChild(t);
    if (opts.sub) {
      var r = el('span', 'word__reading', opts.sub);
      if (opts.ja) r.lang = 'ja';
      front.appendChild(r);
    }
    if (opts.ja && opts.ru !== false) addRu(front, opts.sub || opts.front);
    if (opts.en) addEn(front, opts.front);
    if (opts.hint) front.appendChild(el('span', 'word__hint', opts.hint));
    var back = el('span', 'word__face word__face--back');
    back.appendChild(el('span', 'word__tr', opts.back));
    if (opts.backSub) back.appendChild(el('span', 'word__reading', opts.backSub));
    inner.appendChild(front);
    inner.appendChild(back);
    function flip() {
      var flipped = card.classList.toggle('is-flipped');
      inner.setAttribute('aria-pressed', String(flipped));
    }
    inner.addEventListener('click', flip);
    inner.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });

    var mark = el('button', 'word__known', '✓');
    mark.title = 'Я это знаю';
    mark.setAttribute('aria-pressed', String(isKnown));
    mark.addEventListener('click', function () {
      // 1 — знаю, -1 — отметку сняли (опыт уже начислен)
      if (state.known[opts.key] === 1) state.known[opts.key] = -1;
      else {
        if (state.known[opts.key] == null) addXp(1);
        state.known[opts.key] = 1;
      }
      save();
      var nowKnown = state.known[opts.key] === 1;
      card.classList.toggle('is-known', nowKnown);
      mark.setAttribute('aria-pressed', String(nowKnown));
      if (opts.onChange) opts.onChange();
    });
    card.appendChild(inner);
    card.appendChild(mark);
    if (opts.speak) addSpeak(card, opts.speak, opts.ja ? 'jp' : 'en', 'word__speak');
    return card;
  }

  var WORDS_PAGE = 10; // сколько карточек темы показывать за раз
  var wordsOpen = {}; // открытые темы: 'lang:level:index' → true
  var CARDS = window.KITSUNE_CARDS || {};

  // Карточки уровня: темы по 100 слов из cards.js, а если их ещё нет, темы курса
  function cardThemes(lang, lvl) {
    return (CARDS[lang] && CARDS[lang][lvl]) || COURSE[lang][lvl];
  }

  function topicKnown(theme) {
    return theme.words.filter(function (w) { return state.known[wordsLang + ':' + w[0]] === 1; }).length;
  }

  function renderWords() {
    var levels = DATA.languages[wordsLang].levels;
    wordsLevels.innerHTML = '';
    levels.forEach(function (name, idx) {
      var chip = el('button', 'level-chip' + (idx === wordsLevel ? ' is-active' : ''), name);
      chip.setAttribute('aria-pressed', String(idx === wordsLevel));
      chip.addEventListener('click', function () { wordsLevel = idx; renderWords(); });
      wordsLevels.appendChild(chip);
    });

    // Темы свёрнуты: карточки появляются только после нажатия на тему
    var themes = cardThemes(wordsLang, wordsLevel);
    wordsGrid.innerHTML = '';
    themes.forEach(function (theme, idx) {
      var key = wordsLang + ':' + wordsLevel + ':' + idx;
      var box = el('div', 'topic');
      var head = el('button', 'topic__head');
      head.type = 'button';
      head.appendChild(el('span', 'topic__icon', theme.icon));
      head.appendChild(el('span', 'topic__title', theme.title));
      var count = el('span', 'topic__count');
      head.appendChild(count);
      head.appendChild(el('span', 'topic__arrow', '▾'));
      var body = el('div', 'topic__body');
      var cards = el('div', 'words topic__cards');
      var foot = el('div', 'topic__foot');
      var progress = el('span', 'topic__progress');
      var next = el('button', 'btn btn--primary topic__next', 'Далее →');
      next.type = 'button';
      foot.appendChild(progress);
      foot.appendChild(next);
      body.appendChild(cards);
      body.appendChild(foot);

      // Слова темы идут порциями по WORDS_PAGE в случайном порядке
      var order = [];
      var pos = 0;

      function updateCount() {
        var k = topicKnown(theme);
        count.textContent = k + '/' + theme.words.length;
        box.classList.toggle('is-done', k === theme.words.length);
      }
      function showPage() {
        if (pos >= order.length) { order = shuffle(theme.words); pos = 0; }
        var page = order.slice(pos, pos + WORDS_PAGE);
        cards.innerHTML = '';
        page.forEach(function (w) {
          cards.appendChild(flipCard({
            key: wordsLang + ':' + wTerm(wordsLang, w),
            cls: 'word--' + wordsLang,
            front: wTerm(wordsLang, w),
            sub: wReading(wordsLang, w),
            back: wTr(wordsLang, w),
            ja: wordsLang === 'jp',
            en: wordsLang === 'en',
            speak: wordsLang === 'jp' ? (wReading(wordsLang, w) || wTerm(wordsLang, w)) : wTerm(wordsLang, w),
            hint: 'нажмите, чтобы перевернуть',
            onChange: function () { updateCount(); updateWordsCount(); }
          }));
        });
        pos += page.length;
        progress.textContent = 'Слова ' + (pos - page.length + 1) + '–' + pos + ' из ' + order.length;
        var last = pos >= order.length;
        next.textContent = last ? 'Заново, в новом порядке ↻' : 'Далее →';
        foot.hidden = order.length <= WORDS_PAGE;
      }
      next.addEventListener('click', function () {
        showPage();
        var top = box.getBoundingClientRect().top + window.pageYOffset - 90;
        if (box.getBoundingClientRect().top < 0) window.scrollTo({ top: top, behavior: 'smooth' });
      });
      function setOpen(open) {
        if (open && !order.length) showPage();
        body.hidden = !open;
        box.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', String(open));
        if (open) wordsOpen[key] = true; else delete wordsOpen[key];
      }
      head.addEventListener('click', function () { setOpen(!box.classList.contains('is-open')); });

      updateCount();
      box.appendChild(head);
      box.appendChild(body);
      wordsGrid.appendChild(box);
      setOpen(!!wordsOpen[key]);
    });
    updateWordsCount();
  }

  function updateWordsCount() {
    var list = cardThemes(wordsLang, wordsLevel).reduce(function (all, t) { return all.concat(t.words); }, []);
    var known = list.filter(function (w) { return state.known[wordsLang + ':' + w[0]] === 1; }).length;
    document.getElementById('words-count').textContent =
      'Уровень ' + DATA.languages[wordsLang].levels[wordsLevel] + ': знаю ' + known + ' из ' + list.length + ' слов';
  }

  /* ===================== Азбука: хирагана и катакана ===================== */
  var kanaScript = 'hiragana';
  var kanaGrid = document.getElementById('kana-grid');
  var KANA_NAMES = { hiragana: 'Хирагана', katakana: 'Катакана' };

  document.querySelectorAll('[data-kana]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      kanaScript = tab.dataset.kana;
      document.querySelectorAll('[data-kana]').forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderKana();
    });
  });

  function kanaKey(k) { return 'kana:' + k.ch; }

  function renderKana() {
    kanaGrid.innerHTML = '';
    KANA[kanaScript].forEach(function (k) {
      var card = flipCard({
        key: kanaKey(k),
        cls: 'word--kana',
        ru: false,
        front: k.ch,
        back: k.ru,
        backSub: k.ro,
        ja: true,
        speak: k.ch,
        onChange: updateKanaCount
      });
      card.style.gridColumn = String(k.col);
      kanaGrid.appendChild(card);
    });
    updateKanaCount();
  }

  function updateKanaCount() {
    var list = KANA[kanaScript];
    var known = list.filter(function (k) { return state.known[kanaKey(k)] === 1; }).length;
    document.getElementById('kana-count').textContent =
      KANA_NAMES[kanaScript] + ': знаю ' + known + ' из ' + list.length + ' знаков';
  }

  document.getElementById('kana-train').addEventListener('click', function () {
    var list = KANA[kanaScript];
    var unknown = list.filter(function (k) { return state.known[kanaKey(k)] !== 1; });
    var source = shuffle(unknown.length >= 10 ? unknown : list).slice(0, 10);
    var labels = list.map(function (k) { return k.ru + ' (' + k.ro + ')'; });
    var tasks = source.map(function (k) {
      return makeChoice('Как читается «' + k.ch + '»?', k.ru + ' (' + k.ro + ')', labels);
    });
    openLesson({ lang: 'jp', title: KANA_NAMES[kanaScript] + ' · тренировка', tasks: tasks });
  });

  /* ===================== Кандзи по уровням JLPT (js/kanji.js) ===================== */
  // Кандзи: [знак, значение, онъёми[], кунъёми[] («た.べる»), черт, примеры [[слово, чтение, перевод]], 1 — для имён]
  var KANJI = window.KITSUNE_KANJI || [];
  var kanjiLevel = 0;
  var kanjiOpen = {}; // открытые наборы: 'уровень:номер' → true
  var kanjiGrid = document.getElementById('kanji-grid');
  var kanjiLevelsEl = document.getElementById('kanji-levels');
  var kanjiCardEl = document.getElementById('kanji-card');
  var kanjiCardBody = document.getElementById('kanji-card-body');
  var kanjiKnownBtn = document.getElementById('kanji-known');
  var kanjiCard = null; // { list, index, onChange }
  var kanjiLastFocus = null;

  // Слова из примеров тоже в словарь транскрипции, чтобы под ними была русская запись
  KANJI.forEach(function (lvl) {
    lvl.forEach(function (group) { group.forEach(function (k) { RU.addWords(k[5]); }); });
  });

  function kanjiKey(k) { return 'kanji:' + k[0]; }
  function kanjiShort(k) { return k[1].split(';')[0]; }
  function kanjiLevelList(lvl) { return [].concat.apply([], KANJI[lvl] || []); }
  function kanjiKnownCount(list) {
    return list.filter(function (k) { return state.known[kanjiKey(k)] === 1; }).length;
  }
  function kunPlain(r) { return r.replace(/[.～]/g, ''); }
  function onLabel(k) { return k[2].join('、'); }

  function setKanjiKnown(k, on) {
    if (on) {
      if (state.known[kanjiKey(k)] == null) addXp(1);
      state.known[kanjiKey(k)] = 1;
    } else if (state.known[kanjiKey(k)] === 1) {
      state.known[kanjiKey(k)] = -1;
    }
    save();
  }

  function renderKanji() {
    if (!kanjiGrid || !KANJI.length) return;
    kanjiLevelsEl.innerHTML = '';
    DATA.languages.jp.levels.forEach(function (name, idx) {
      var chip = el('button', 'level-chip' + (idx === kanjiLevel ? ' is-active' : ''), name);
      chip.setAttribute('aria-pressed', String(idx === kanjiLevel));
      chip.addEventListener('click', function () { kanjiLevel = idx; renderKanji(); });
      kanjiLevelsEl.appendChild(chip);
    });

    kanjiGrid.innerHTML = '';
    var from = 1;
    (KANJI[kanjiLevel] || []).forEach(function (group, idx) {
      var key = kanjiLevel + ':' + idx;
      var box = el('div', 'topic');
      var head = el('button', 'topic__head');
      head.type = 'button';
      var icon = el('span', 'topic__icon kanji__icon', group[0][0]);
      icon.lang = 'ja';
      head.appendChild(icon);
      var title = 'Набор ' + (idx + 1) + ' · кандзи ' + from + '–' + (from + group.length - 1);
      from += group.length;
      head.appendChild(el('span', 'topic__title', title));
      var count = el('span', 'topic__count');
      head.appendChild(count);
      head.appendChild(el('span', 'topic__arrow', '▾'));
      var body = el('div', 'topic__body');
      var grid = el('div', 'kanji-tiles');
      grid.lang = 'ja';
      var foot = el('div', 'topic__foot');
      foot.appendChild(el('span', 'topic__progress', 'Нажмите на кандзи, чтобы открыть карточку'));
      var train = el('button', 'btn btn--primary', 'Тренировка по набору');
      train.type = 'button';
      train.addEventListener('click', function () { startKanjiTraining(group, title); });
      foot.appendChild(train);
      body.appendChild(grid);
      body.appendChild(foot);

      function updateCount() {
        var n = kanjiKnownCount(group);
        count.textContent = n + '/' + group.length;
        box.classList.toggle('is-done', n === group.length);
      }
      function fill() {
        grid.innerHTML = '';
        group.forEach(function (k, i) {
          var tile = el('button', 'kanji-tile' + (state.known[kanjiKey(k)] === 1 ? ' is-known' : ''));
          tile.type = 'button';
          tile.appendChild(el('span', 'kanji-tile__ch', k[0]));
          var m = el('span', 'kanji-tile__ru', kanjiShort(k));
          m.lang = 'ru';
          tile.appendChild(m);
          tile.setAttribute('aria-label', k[0] + ' — ' + kanjiShort(k) + (state.known[kanjiKey(k)] === 1 ? ', выучен' : ''));
          tile.addEventListener('click', function () {
            openKanjiCard(group, i, function () { fill(); updateCount(); updateKanjiCount(); });
          });
          grid.appendChild(tile);
        });
      }
      function setOpen(open) {
        if (open && !grid.childNodes.length) fill();
        body.hidden = !open;
        box.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', String(open));
        if (open) kanjiOpen[key] = true; else delete kanjiOpen[key];
      }
      head.addEventListener('click', function () { setOpen(!box.classList.contains('is-open')); });

      updateCount();
      box.appendChild(head);
      box.appendChild(body);
      kanjiGrid.appendChild(box);
      setOpen(!!kanjiOpen[key]);
    });
    updateKanjiCount();
  }

  function updateKanjiCount() {
    var list = kanjiLevelList(kanjiLevel);
    document.getElementById('kanji-count').textContent =
      'Уровень ' + DATA.languages.jp.levels[kanjiLevel] + ': знаю ' + kanjiKnownCount(list) + ' из ' + list.length + ' кандзи';
  }

  // Строка чтений: каждое чтение с транскрипцией, кнопка озвучивает все чтения подряд
  function kanjiReadings(label, hint, list, kun) {
    var row = el('div', 'kanji-card__row');
    var head = el('div', 'kanji-card__label');
    head.appendChild(el('b', null, label));
    head.appendChild(el('small', null, hint));
    row.appendChild(head);
    var box = el('div', 'kanji-card__readings');
    if (!list.length) box.appendChild(el('span', 'kanji-card__none', 'нет'));
    list.forEach(function (r) {
      var item = el('span', 'kanji-reading');
      var jp = el('span', 'kanji-reading__jp');
      jp.lang = 'ja';
      if (kun && r.indexOf('.') !== -1) {
        var parts = r.split('.');
        jp.appendChild(document.createTextNode(parts[0].replace('～', '')));
        jp.appendChild(el('span', 'kanji-reading__okuri', parts[1].replace('～', '')));
        if (/^～/.test(r)) jp.insertBefore(document.createTextNode('～'), jp.firstChild);
        if (/～$/.test(r)) jp.appendChild(document.createTextNode('～'));
      } else {
        jp.textContent = r;
      }
      item.appendChild(jp);
      addRu(item, kunPlain(r));
      box.appendChild(item);
    });
    row.appendChild(box);
    if (list.length) addSpeak(row, list.map(kunPlain).join('、'), 'jp', 'kanji-card__speak');
    return row;
  }

  /* Порядок черт (KanjiVG): файлы js/strokes/nX-N.js подгружаются по набору, когда открывают карточку */
  var STROKE_FILE = {}; // кандзи → имя файла набора
  var STROKE_NAMES = ['n5', 'n4', 'n3', 'n2', 'n1'];
  KANJI.forEach(function (lvl, li) {
    lvl.forEach(function (group, gi) {
      group.forEach(function (k) { STROKE_FILE[k[0]] = STROKE_NAMES[li] + '-' + (gi + 1); });
    });
  });
  var strokeData = {};
  var strokeWaiters = {};
  window.KitsuneStrokes = {
    add: function (name, data) {
      strokeData[name] = data;
      (strokeWaiters[name] || []).forEach(function (cb) { cb(); });
      delete strokeWaiters[name];
    }
  };
  function withStrokes(ch, cb) {
    var name = STROKE_FILE[ch];
    if (!name) { cb(null); return; }
    if (strokeData[name]) { cb(strokeData[name][ch] || null); return; }
    var first = !strokeWaiters[name];
    (strokeWaiters[name] = strokeWaiters[name] || []).push(function () { cb(strokeData[name] ? strokeData[name][ch] || null : null); });
    if (!first) return;
    var sc = document.createElement('script');
    sc.src = 'js/strokes/' + name + '.js?v=20261221a';
    sc.onerror = function () {
      var list = strokeWaiters[name] || [];
      delete strokeWaiters[name];
      sc.remove();
      list.forEach(function (fn) { fn(); });
    };
    document.head.appendChild(sc);
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (a) { n.setAttribute(a, attrs[a]); });
    return n;
  }
  function strokeSvg(cls) {
    var svg = svgEl('svg', { viewBox: '0 0 109 109', 'class': cls, 'aria-hidden': 'true', focusable: 'false' });
    // Направляющие крестом, как в прописях
    svg.appendChild(svgEl('path', { d: 'M54.5 0V109M0 54.5H109', 'class': 'kvg-grid' }));
    return svg;
  }

  // Анимация: черты рисуются по очереди, длительность зависит от длины черты.
  // Зациклена: готовый знак держится 1,5 с, и всё начинается заново, пока карточка открыта
  var strokeLoop = 0;
  function stopStrokeLoop() { clearTimeout(strokeLoop); strokeLoop = 0; }
  function animateStrokes(box, strokes) {
    stopStrokeLoop();
    box.innerHTML = '';
    var svg = strokeSvg('kvg-anim');
    strokes.forEach(function (s) { svg.appendChild(svgEl('path', { d: s[0], 'class': 'kvg-ghost' })); });
    var paths = strokes.map(function (s) { return svgEl('path', { d: s[0], 'class': 'kvg-stroke' }); });
    paths.forEach(function (p) { svg.appendChild(p); });
    box.appendChild(svg);
    if (reduceMotion) return;
    var delay = 0.2;
    paths.forEach(function (p) {
      var len = p.getTotalLength ? p.getTotalLength() : 100;
      var dur = Math.max(0.25, len / 110);
      p.style.strokeDasharray = len + ' ' + len;
      p.style.strokeDashoffset = len;
      p.style.animation = 'kvg-draw ' + dur.toFixed(2) + 's linear ' + delay.toFixed(2) + 's forwards';
      delay += dur + 0.12;
    });
    strokeLoop = setTimeout(function () {
      if (document.contains(box) && !kanjiCardEl.hidden) animateStrokes(box, strokes);
    }, (delay + 1.5) * 1000);
  }

  // Прописи: по кадру на черту, новая черта выделена цветом, точка — где начинать
  function strokeSteps(strokes) {
    var wrap = el('ol', 'kvg-steps');
    strokes.forEach(function (s, i) {
      var li = el('li', 'kvg-step');
      var svg = strokeSvg('kvg-step__svg');
      strokes.slice(0, i).forEach(function (p) { svg.appendChild(svgEl('path', { d: p[0], 'class': 'kvg-done' })); });
      svg.appendChild(svgEl('path', { d: s[0], 'class': 'kvg-now' }));
      var start = s[0].match(/^M\s*([\d.-]+)[ ,]*([\d.-]+)/);
      if (start) svg.appendChild(svgEl('circle', { cx: start[1], cy: start[2], r: 5, 'class': 'kvg-start' }));
      li.appendChild(svg);
      li.appendChild(el('span', 'kvg-step__n', String(i + 1)));
      wrap.appendChild(li);
    });
    return wrap;
  }

  function renderKanjiCard() {
    var c = kanjiCard;
    var k = c.list[c.index];
    var known = state.known[kanjiKey(k)] === 1;
    document.getElementById('kanji-card-pos').textContent =
      'Кандзи ' + DATA.languages.jp.levels[kanjiLevel] + ' · ' + (c.index + 1) + ' из ' + c.list.length;
    stopStrokeLoop();
    kanjiCardBody.innerHTML = '';
    var top = el('div', 'kanji-card__top');
    var big = el('div', 'kanji-card__ch' + (known ? ' is-known' : ''), k[0]);
    big.lang = 'ja';
    big.id = 'kanji-card-title';
    top.appendChild(big);
    // Рядом с готовым знаком — как его писать: анимация по чертам
    var write = el('div', 'kanji-write');
    var anim = el('button', 'kanji-write__box');
    anim.type = 'button';
    anim.title = 'Показать ещё раз';
    anim.setAttribute('aria-label', 'Порядок черт кандзи ' + k[0] + ', показать ещё раз');
    write.appendChild(anim);
    var again = el('span', 'kanji-write__label', 'Как писать');
    write.appendChild(again);
    top.appendChild(write);
    var info = el('div', 'kanji-card__info');
    info.appendChild(el('p', 'kanji-card__ru', k[1]));
    info.appendChild(el('p', 'kanji-card__meta', 'Черт: ' + k[4] + (known ? ' · ✓ выучен' : '')));
    top.appendChild(info);
    kanjiCardBody.appendChild(top);

    kanjiCardBody.appendChild(kanjiReadings('Онъёми', 'китайское чтение, в словах из нескольких кандзи', k[2], false));
    kanjiCardBody.appendChild(kanjiReadings('Кунъёми', 'японское чтение, обычно когда кандзи стоит один', k[3], true));

    var stepsHead = el('h4', 'chapter__h', 'Порядок черт');
    var steps = el('div', 'kvg-steps-box');
    kanjiCardBody.appendChild(stepsHead);
    kanjiCardBody.appendChild(steps);
    stepsHead.hidden = steps.hidden = true;
    write.hidden = true;
    withStrokes(k[0], function (strokes) {
      // Пока файл грузился, могли перелистнуть на другой кандзи
      if (!kanjiCard || kanjiCard.list[kanjiCard.index] !== k || !strokes) return;
      write.hidden = false;
      animateStrokes(anim, strokes);
      anim.onclick = function () { animateStrokes(anim, strokes); };
      steps.appendChild(strokeSteps(strokes));
      stepsHead.hidden = steps.hidden = false;
    });

    kanjiCardBody.appendChild(el('h4', 'chapter__h', 'Примеры слов'));
    if (k[5].length) {
      var ul = el('ul', 'kanji-examples');
      k[5].forEach(function (ex) {
        var li = el('li', 'kanji-example');
        var jp = el('div', 'kanji-example__jp');
        var w = el('span', 'kanji-example__word', ex[0]);
        w.lang = 'ja';
        jp.appendChild(w);
        var r = el('span', 'kanji-example__reading', ex[1]);
        r.lang = 'ja';
        jp.appendChild(r);
        addSpeak(jp, ex[1], 'jp', 'inline-speak');
        li.appendChild(jp);
        addRu(li, ex[1], 'div');
        li.appendChild(el('div', 'kanji-example__tr', ex[2]));
        ul.appendChild(li);
      });
      kanjiCardBody.appendChild(ul);
    } else {
      kanjiCardBody.appendChild(el('p', 'kanji-card__none', k[6]
        ? 'Это кандзи для имён (дзиммэйё): чаще всего встречается в именах людей и названиях мест.'
        : 'Примеров пока нет.'));
    }
    if (k[6] && k[5].length) kanjiCardBody.appendChild(el('p', 'kanji-card__note', 'Кандзи для имён (дзиммэйё): часто встречается в именах и названиях.'));

    kanjiKnownBtn.textContent = known ? '✓ Выучен' : 'Знаю';
    kanjiKnownBtn.classList.toggle('is-known', known);
    kanjiKnownBtn.setAttribute('aria-pressed', String(known));
    document.getElementById('kanji-prev').disabled = c.index === 0;
    document.getElementById('kanji-next').disabled = c.index === c.list.length - 1;
  }

  function openKanjiCard(list, index, onChange) {
    kanjiCard = { list: list, index: index, onChange: onChange };
    kanjiLastFocus = document.activeElement;
    kanjiCardEl.hidden = false;
    document.body.classList.add('menu-open');
    renderKanjiCard();
    document.getElementById('kanji-card-close').focus();
  }
  function closeKanjiCard() {
    if (kanjiCardEl.hidden) return;
    stopStrokeLoop();
    kanjiCardEl.hidden = true;
    document.body.classList.remove('menu-open');
    if (SPEECH && window.speechSynthesis) window.speechSynthesis.cancel();
    var cb = kanjiCard && kanjiCard.onChange;
    kanjiCard = null;
    if (cb) cb();
    if (kanjiLastFocus && document.contains(kanjiLastFocus)) kanjiLastFocus.focus();
  }
  function moveKanjiCard(step) {
    var i = kanjiCard.index + step;
    if (i < 0 || i >= kanjiCard.list.length) return;
    kanjiCard.index = i;
    renderKanjiCard();
  }
  document.getElementById('kanji-card-close').addEventListener('click', closeKanjiCard);
  kanjiCardEl.addEventListener('click', function (e) { if (e.target === kanjiCardEl) closeKanjiCard(); });
  document.getElementById('kanji-prev').addEventListener('click', function () { moveKanjiCard(-1); });
  document.getElementById('kanji-next').addEventListener('click', function () { moveKanjiCard(1); });
  kanjiKnownBtn.addEventListener('click', function () {
    var k = kanjiCard.list[kanjiCard.index];
    var nowKnown = state.known[kanjiKey(k)] !== 1;
    setKanjiKnown(k, nowKnown);
    // Отметили — сразу следующий кандзи, как в стопке карточек
    if (nowKnown && kanjiCard.index < kanjiCard.list.length - 1) moveKanjiCard(1);
    else renderKanjiCard();
  });
  document.addEventListener('keydown', function (e) {
    if (kanjiCardEl.hidden) return;
    if (e.key === 'Escape') closeKanjiCard();
    else if (e.key === 'ArrowLeft') moveKanjiCard(-1);
    else if (e.key === 'ArrowRight') moveKanjiCard(1);
  });

  // Тренировка: 10 кандзи (сначала невыученные), задания четырёх видов
  function kanjiTasks(source, pool) {
    var meanings = pool.map(function (k) { return k[1]; });
    var chars = pool.map(function (k) { return k[0]; });
    var exAll = [].concat.apply([], pool.map(function (k) { return k[5]; }));
    var readings = exAll.map(function (x) { return x[1]; });
    var trs = exAll.map(function (x) { return x[2]; });
    return shuffle(source).map(function (k, i) {
      var ex = k[5].length ? k[5][Math.floor(Math.random() * k[5].length)] : null;
      var kind = ex ? i % 4 : i % 2;
      var t;
      if (kind === 0) {
        t = makeChoice('Что значит кандзи «' + k[0] + '»?', k[1], meanings);
        t.noRu = true;
      } else if (kind === 1) {
        t = makeChoice('Какой кандзи значит «' + k[1] + '»?', k[0], chars);
        t.noRu = true;
      } else if (kind === 2) {
        t = makeChoice('Как читается «' + ex[0] + '»?', ex[1], readings);
      } else {
        t = makeChoice('Что значит «' + ex[0] + '» (' + ex[1] + ')?', ex[2], trs);
      }
      return t;
    });
  }

  function startKanjiTraining(list, title) {
    var unknown = list.filter(function (k) { return state.known[kanjiKey(k)] !== 1; });
    var source = shuffle(unknown.length >= 10 ? unknown : list).slice(0, 10);
    // Неверные варианты — из того же уровня, чтобы их было из чего выбрать
    var pool = list.length >= 20 ? list : kanjiLevelList(kanjiLevel);
    openLesson({ lang: 'jp', title: title + ' · тренировка', tasks: kanjiTasks(source, pool) });
  }

  document.getElementById('kanji-train').addEventListener('click', function () {
    startKanjiTraining(kanjiLevelList(kanjiLevel), 'Кандзи ' + DATA.languages.jp.levels[kanjiLevel]);
  });

  var reviewLink = document.getElementById('review-link');
  if (REVIEW_URL) {
    reviewLink.href = REVIEW_URL;
    reviewLink.hidden = false;
  }

  /* ===================== Учебник японского ===================== */
  var BOOK = window.KITSUNE_BOOK;
  var bookParts = document.getElementById('book-parts');
  var chapterEl = document.getElementById('chapter');
  var chapterDialog = document.getElementById('chapter-dialog');
  var currentChapter = -1;
  var chapterFocus = null;

  function chapterDone(i) { return !!state.book[i]; }
  function chapterOpen(i) {
    var tl = testLevel('jp');
    if (i === 0 || chapterDone(i) || chapterDone(i - 1)) return true;
    // Тест засчитал уровень: N5 открывает часть 1, N4 — части 1–2, N3 — части 1–3 и т. д.
    return tl >= BOOK[i].part - 1;
  }

  function bookTasks(ch) {
    return ch.t.map(function (t) {
      if (Array.isArray(t)) {
        var options = shuffle(t[1]);
        return { type: 'choice', q: t[0], options: options, answer: options.indexOf(t[1][0]) };
      }
      return { type: 'build', q: t.q, answer: t.b, extra: t.x };
    });
  }

  function renderBook() {
    bookParts.innerHTML = '';
    [[1, 'Часть 1 · N5', 'Главы 1–12: знакомство, покупки, глаголы, прилагательные, て-форма, простая речь.'],
     [2, 'Часть 2 · N4', 'Главы 13–23: потенциальная форма, просьбы, вежливая речь, залоги.'],
     [3, 'Часть 3 · Жизнь в Японии', 'Главы 24–35: время и даты, транспорт, дорога, квартира, ресторан, почта, погода, хобби, телефон, фестиваль, мэрия.'],
     [4, 'Часть 4 · N3', 'Главы 36–47: работа в японской компании — совещания, ошибки, командировки, советы, чувства и выражения уровня N3.']].forEach(function (part) {
      var box = el('div', 'book__part');
      box.appendChild(el('h3', null, part[1]));
      box.appendChild(el('p', null, part[2]));
      var list = el('ol', 'book__list');
      BOOK.forEach(function (ch, i) {
        if (ch.part !== part[0]) return;
        var open = chapterOpen(i);
        var done = chapterDone(i);
        var status = done ? 'done' : open ? 'current' : 'locked';
        var li = el('li');
        var btn = el('button', 'chap chap--' + status);
        btn.disabled = !open;
        btn.appendChild(el('span', 'chap__num', done ? '✓' : String(i + 1)));
        var text = el('span', 'chap__text');
        text.appendChild(el('b', null, (open ? '' : '🔒 ') + 'Глава ' + (i + 1) + '. ' + ch.title));
        var gs = el('small', null, ch.g.map(function (g) { return g[0]; }).join(' · '));
        gs.lang = 'ja';
        text.appendChild(gs);
        btn.appendChild(text);
        btn.addEventListener('click', function () { openChapter(i); });
        li.appendChild(btn);
        list.appendChild(li);
      });
      box.appendChild(list);
      bookParts.appendChild(box);
    });
  }

  function openChapter(i) {
    var ch = BOOK[i];
    currentChapter = i;
    chapterFocus = document.activeElement;
    document.getElementById('chapter-num').textContent = 'Глава ' + (i + 1) + ' из ' + BOOK.length + ' · Часть ' + ch.part;
    document.getElementById('chapter-title').textContent = ch.title;

    chapterDialog.innerHTML = '';
    chapterDialog.classList.remove('show-tr');
    document.getElementById('chapter-tr').textContent = 'Показать перевод';
    ch.d.forEach(function (line) {
      var row = el('div', 'dialog__line');
      var who = el('span', 'dialog__who', line[0]);
      who.lang = 'ru';
      row.appendChild(who);
      var txt = el('div');
      var jp = el('div', 'dialog__jp', line[1]);
      jp.lang = 'ja';
      addSpeak(jp, line[1], 'jp', 'inline-speak');
      txt.appendChild(jp);
      addRu(txt, line[1], 'div');
      var ru = el('div', 'dialog__ru', line[2]);
      ru.lang = 'ru';
      txt.appendChild(ru);
      row.appendChild(txt);
      chapterDialog.appendChild(row);
    });

    var gram = document.getElementById('chapter-grammar');
    gram.innerHTML = '';
    ch.g.forEach(function (g) {
      var card = el('div', 'gram');
      var title = el('b', null, g[0]);
      title.lang = 'ja';
      card.appendChild(title);
      card.appendChild(el('p', null, g[1]));
      var ex = el('div', 'gram__ex', g[2]);
      ex.lang = 'ja';
      addSpeak(ex, g[2], 'jp', 'inline-speak');
      addRu(ex, g[2], 'span');
      var exRu = el('small', null, g[3]);
      exRu.lang = 'ru';
      ex.appendChild(exRu);
      card.appendChild(ex);
      gram.appendChild(card);
    });

    document.getElementById('chapter-status').textContent = chapterDone(i)
      ? 'Глава пройдена. Можно повторить упражнения.'
      : 'Прочитайте диалог и грамматику, затем выполните упражнения.';
    chapterEl.hidden = false;
    document.body.classList.add('menu-open');
    chapterEl.querySelector('.lesson__box').scrollTop = 0;
    document.getElementById('chapter-close').focus();
  }

  function closeChapter() {
    chapterEl.hidden = true;
    document.body.classList.remove('menu-open');
    if (chapterFocus) chapterFocus.focus();
  }

  document.getElementById('chapter-close').addEventListener('click', closeChapter);
  chapterEl.addEventListener('click', function (e) { if (e.target === chapterEl) closeChapter(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !chapterEl.hidden) closeChapter();
  });
  document.getElementById('chapter-tr').addEventListener('click', function () {
    var on = chapterDialog.classList.toggle('show-tr');
    this.textContent = on ? 'Скрыть перевод' : 'Показать перевод';
  });
  document.getElementById('chapter-go').addEventListener('click', function () {
    var i = currentChapter;
    var ch = BOOK[i];
    closeChapter();
    openLesson({
      lang: 'jp',
      title: 'Учебник · глава ' + (i + 1) + '. ' + ch.title,
      tasks: bookTasks(ch),
      onFinish: function () {
        var first = !chapterDone(i);
        state.book[i] = 1;
        renderBook();
        if (!first) return '';
        return i + 1 < BOOK.length
          ? '🎉 Глава ' + (i + 1) + ' пройдена! Открыта глава ' + (i + 2) + '.'
          : '🎉 Вы прошли весь учебник! おめでとう！';
      }
    });
  });

  /* ===================== Времена английского ===================== */
  var TENSES = window.KITSUNE_TENSES;
  var tensesList = document.getElementById('tenses-list');
  var tenseEl = document.getElementById('tense');
  var currentTense = -1;
  var tenseFocus = null;

  function tenseDone(i) { return !!state.tenses[i]; }

  // Английская фраза: озвучка, транскрипция целиком ([IPA] · по-русски) и перевод
  function tenseExample(en, ru) {
    var box = el('div', 'tense-ex');
    var line = el('div', 'tense-ex__en', en);
    line.lang = 'en';
    addSpeak(line, en, 'en', 'inline-speak');
    box.appendChild(line);
    var ruTr = EN.toRu(en);
    if (ruTr) {
      var tr = el('div', 'ru-tr en-tr');
      var ipa = el('span', 'en-tr__ipa', '[' + EN.toIpa(en.replace(/[?!.,]+$/, '')) + ']');
      ipa.title = 'Международная транскрипция';
      tr.appendChild(ipa);
      var r = el('span', 'en-tr__ru', ruTr);
      r.lang = 'ru';
      r.title = 'Как произносится (ударение отмечено знаком ´)';
      tr.appendChild(r);
      box.appendChild(tr);
    }
    box.appendChild(el('div', 'tense-ex__ru', ru));
    return box;
  }

  function renderTenses() {
    tensesList.innerHTML = '';
    TENSES.groups.forEach(function (g) {
      var box = el('div', 'tenses__group');
      box.appendChild(el('h3', null, g.title));
      box.appendChild(el('p', null, g.text));
      var list = el('ol', 'tenses__list');
      TENSES.tenses.forEach(function (t, i) {
        if (t.group !== g.id) return;
        var done = tenseDone(i);
        var li = el('li');
        var btn = el('button', 'tense-card' + (done ? ' is-done' : ''));
        btn.type = 'button';
        var name = el('b', 'tense-card__name', t.name);
        name.lang = 'en';
        btn.appendChild(name);
        btn.appendChild(el('span', 'tense-card__ru', t.ru));
        var f = el('code', 'tense-card__f', t.f);
        f.lang = 'en';
        btn.appendChild(f);
        if (done) btn.appendChild(el('span', 'tense-card__done', '✓ пройдено'));
        btn.addEventListener('click', function () { openTense(i); });
        li.appendChild(btn);
        list.appendChild(li);
      });
      box.appendChild(list);
      tensesList.appendChild(box);
    });
    var n = TENSES.tenses.filter(function (t, i) { return tenseDone(i); }).length;
    document.getElementById('tenses-count').textContent = 'Пройдено тем: ' + n + ' из ' + TENSES.tenses.length;
  }

  function openTense(i) {
    var t = TENSES.tenses[i];
    currentTense = i;
    tenseFocus = document.activeElement;
    var group = TENSES.groups.filter(function (g) { return g.id === t.group; })[0];
    document.getElementById('tense-num').textContent = 'Тема ' + (i + 1) + ' из ' + TENSES.tenses.length + ' · ' + group.title;
    document.getElementById('tense-title').textContent = t.name;
    document.getElementById('tense-ru').textContent = t.ru + ' · ' + t.f;
    document.getElementById('tense-idea').textContent = t.idea;

    var use = document.getElementById('tense-use');
    use.innerHTML = '';
    t.use.forEach(function (u) {
      var card = el('div', 'gram tense-use');
      card.appendChild(el('b', null, u[0]));
      card.appendChild(tenseExample(u[1], u[2]));
      use.appendChild(card);
    });

    var form = document.getElementById('tense-form');
    form.innerHTML = '';
    var names = { '+': 'Утверждение', '−': 'Отрицание', '?': 'Вопрос' };
    t.form.forEach(function (row) {
      var r = el('div', 'tense-form__row');
      var sign = el('span', 'tense-form__sign', row[0]);
      sign.title = names[row[0]] || '';
      r.appendChild(sign);
      var txt = el('span', 'tense-form__text', row[1]);
      txt.lang = 'en';
      r.appendChild(txt);
      form.appendChild(r);
    });
    document.getElementById('tense-markers').textContent = t.markers;

    var ex = document.getElementById('tense-ex');
    ex.innerHTML = '';
    t.ex.forEach(function (e) { ex.appendChild(tenseExample(e[0], e[1])); });

    var tip = document.getElementById('tense-tip');
    tip.innerHTML = '';
    tip.appendChild(el('b', null, '⚠️ Частая ошибка'));
    tip.appendChild(el('p', null, t.tip));

    document.getElementById('tense-status').textContent = tenseDone(i)
      ? 'Тема пройдена. Можно повторить упражнения.'
      : 'Прочитайте объяснение и примеры, затем выполните 8 упражнений.';
    tenseEl.hidden = false;
    document.body.classList.add('menu-open');
    tenseEl.querySelector('.lesson__box').scrollTop = 0;
    document.getElementById('tense-close').focus();
  }

  function closeTense() {
    tenseEl.hidden = true;
    document.body.classList.remove('menu-open');
    if (tenseFocus) tenseFocus.focus();
  }

  // Задания перемешиваются: варианты ответа в случайном порядке
  function tenseTasks(list) {
    return list.map(function (t) {
      if (t.type !== 'choice') return t;
      var options = shuffle(t.options);
      return { type: 'choice', q: t.q, options: options, answer: options.indexOf(t.options[t.answer]) };
    });
  }

  document.getElementById('tense-close').addEventListener('click', closeTense);
  tenseEl.addEventListener('click', function (e) { if (e.target === tenseEl) closeTense(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !tenseEl.hidden) closeTense();
  });
  document.getElementById('tense-go').addEventListener('click', function () {
    var i = currentTense;
    var t = TENSES.tenses[i];
    closeTense();
    openLesson({
      lang: 'en',
      title: 'Времена · ' + t.name,
      tasks: tenseTasks(t.tasks),
      onFinish: function () {
        var first = !tenseDone(i);
        state.tenses[i] = 1;
        renderTenses();
        return first ? '🎉 Тема «' + t.name + '» пройдена!' : '';
      }
    });
  });
  document.getElementById('tenses-mix').addEventListener('click', function () {
    var all = [];
    TENSES.tenses.forEach(function (t) { all = all.concat(t.tasks); });
    openLesson({
      lang: 'en',
      title: 'Времена · проверка по всем временам',
      tasks: tenseTasks(shuffle(all).slice(0, 20))
    });
  });

  /* ===================== Разделы: английский / японский ===================== */
  // На сайте всегда показан один язык. Японское (учебник, азбука) видно только
  // в японском разделе, английское — только в английском.
  var LANG_KEY = 'kitsune-lang';
  var siteLang = null;

  function savedLang() {
    var fromHash = location.hash.replace('#', '');
    if (fromHash === 'en' || fromHash === 'jp') return fromHash;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'jp') return saved;
    } catch (e) { /* ignore */ }
    return 'en';
  }

  function setSiteLang(lang) {
    if (lang === siteLang) return;
    siteLang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    document.body.classList.remove('lang-en', 'lang-jp');
    document.body.classList.add('lang-' + lang);
    document.querySelectorAll('[data-site-lang]').forEach(function (tab) {
      var active = tab.dataset.siteLang === lang;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-lang-name]').forEach(function (node) {
      node.textContent = DATA.languages[lang].name;
    });
    if (quizLang !== lang) { quizLang = null; showScreen('start'); }
    setPathLang(lang);
    setWordsLang(lang);
  }

  document.querySelectorAll('[data-site-lang]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      setSiteLang(tab.dataset.siteLang);
      document.getElementById('how').scrollIntoView();
    });
  });
  document.querySelectorAll('[data-set-lang]').forEach(function (link) {
    link.addEventListener('click', function () { setSiteLang(link.dataset.setLang); });
  });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', '');
    if (h === 'en' || h === 'jp') {
      setSiteLang(h);
      document.getElementById('langbar').scrollIntoView();
    }
  });

  /* ===================== Старт ===================== */
  renderStats(false);
  setSiteLang(savedLang());
  renderKana();
  kanjiLevel = currentLevel('jp');
  renderKanji();
  renderBook();
  renderTenses();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
