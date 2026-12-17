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
    var base = { xp: 0, streak: 0, lastDay: null, level: {}, done: { en: [], jp: [] }, known: {} };
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved) {
        base.xp = saved.xp || 0;
        base.streak = saved.streak || 0;
        base.lastDay = saved.lastDay || null;
        base.level = saved.level || {};
        base.known = saved.known || {};
        base.done = { en: (saved.done && saved.done.en) || [], jp: (saved.done && saved.done.jp) || [] };
      }
    } catch (e) { /* нет доступа к хранилищу */ }
    return base;
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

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
    var count = window.innerWidth < 600 ? 8 : 16;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      var size = 8 + Math.random() * 10;
      p.className = 'petal';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.width = size + 'px';
      p.style.height = size * 0.8 + 'px';
      p.style.animationDuration = 10 + Math.random() * 12 + 's';
      p.style.animationDelay = -Math.random() * 20 + 's';
      p.style.opacity = 0.35 + Math.random() * 0.45;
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
    var box = document.getElementById('quiz-options');
    box.innerHTML = '';
    item.options.forEach(function (text, idx) {
      var b = el('button', 'option', text);
      setLangAttr(b, quizLang);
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
      desc = 'Отличная точка старта! Начните с первой темы, и уже через неделю вы удивитесь своему прогрессу.';
    } else {
      levelText = lang.levels[level] + ' · ' + lang.levelNames[level];
      desc = level === lang.levels.length - 1
        ? 'Впечатляет! Все темы открыты. Повторяйте сложные задания, чтобы держать язык в форме.'
        : 'Темы до вашего уровня уже открыты. Продолжайте с темы «' + lang.units[level + 1].title + '».';
    }
    document.getElementById('result-level').textContent = levelText;
    document.getElementById('result-desc').textContent = desc;
    showScreen('result');
    setPathLang(quizLang);
    setWordsLang(quizLang);
  }

  document.getElementById('quiz-restart').addEventListener('click', function () { showScreen('start'); });

  /* ===================== Путь обучения ===================== */
  var pathLang = 'en';
  var pathEl = document.getElementById('path');

  document.querySelectorAll('[data-path-lang]').forEach(function (tab) {
    tab.addEventListener('click', function () { setPathLang(tab.dataset.pathLang); });
  });

  function setPathLang(lang) {
    pathLang = lang;
    document.querySelectorAll('[data-path-lang]').forEach(function (tab) {
      var active = tab.dataset.pathLang === lang;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderPath();
  }

  function unitStatus(lang, idx) {
    var done = state.done[lang];
    var level = state.level[lang] == null ? -1 : state.level[lang];
    if (done.indexOf(idx) !== -1 || idx <= level) return 'done';
    if (idx === 0 || done.indexOf(idx - 1) !== -1 || idx - 1 <= level) return 'current';
    return 'locked';
  }

  function renderPath() {
    var lang = DATA.languages[pathLang];
    var level = state.level[pathLang];
    document.getElementById('path-level').textContent = level == null
      ? 'Пройдите тест, чтобы открыть темы по своему уровню, или начните с первой.'
      : 'Ваш уровень по тесту: ' + (level < 0 ? 'с нуля' : lang.levels[level]);

    pathEl.className = 'path path--' + pathLang;
    pathEl.innerHTML = '';
    lang.units.forEach(function (unit, idx) {
      var status = unitStatus(pathLang, idx);
      var li = el('li', 'node node--' + status);
      var btn = el('button', 'node__btn', status === 'locked' ? '🔒' : status === 'done' ? '✓' : unit.icon);
      setLangAttr(btn, pathLang);
      btn.disabled = status === 'locked';
      btn.setAttribute('aria-label', unit.title + (status === 'locked' ? ' (закрыто)' : status === 'done' ? ' (пройдено, повторить)' : ''));
      btn.addEventListener('click', function () { openLesson(pathLang, idx); });
      var label = el('span', 'node__label', unit.title);
      label.appendChild(el('small', null, lang.levels[unit.level]));
      li.appendChild(btn);
      li.appendChild(label);
      pathEl.appendChild(li);
    });
  }

  /* ===================== Урок ===================== */
  var lessonEl = document.getElementById('lesson');
  var lessonBody = document.getElementById('lesson-body');
  var lessonFoot = document.getElementById('lesson-foot');
  var lessonCheck = document.getElementById('lesson-check');
  var lessonFeedback = document.getElementById('lesson-feedback');
  var lessonQ = document.getElementById('lesson-q');
  var lesson = null; // { lang, unitIdx, tasks, index, checked, mistakes, getAnswer }
  var lastFocus = null;

  function openLesson(lang, unitIdx) {
    var unit = DATA.languages[lang].units[unitIdx];
    lesson = { lang: lang, unitIdx: unitIdx, tasks: unit.tasks, index: 0, checked: false, mistakes: 0, earned: 0 };
    lastFocus = document.activeElement;
    document.getElementById('lesson-title').textContent = DATA.languages[lang].name + ' · ' + unit.title;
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
      chip.addEventListener('click', function () {
        if (lesson.checked) return;
        chip.disabled = true;
        var placed = el('button', 'chip', word);
        setLangAttr(placed, lesson.lang);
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
        lesson.tasks = lesson.tasks.concat([lesson.tasks[lesson.index]]);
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
    var lang = lesson.lang;
    if (state.done[lang].indexOf(lesson.unitIdx) === -1) state.done[lang].push(lesson.unitIdx);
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
    box.appendChild(el('strong', null, 'Урок пройден!'));
    box.appendChild(el('p', null, '+' + lesson.earned + ' опыта · ошибок: ' + lesson.mistakes + ' · серия: ' + state.streak + ' дн.'));
    var t = el('div', 'tails');
    t.setAttribute('aria-label', 'Хвостов у лисы: ' + tails() + ' из ' + MAX_TAILS);
    for (var i = 0; i < MAX_TAILS; i++) t.appendChild(el('span', i < tails() ? 'on' : '', '🦊'));
    box.appendChild(t);
    var left = XP_PER_TAIL - (state.xp % XP_PER_TAIL);
    box.appendChild(el('p', null, tails() >= MAX_TAILS
      ? 'Ваша лиса достигла девяти хвостов. Вы настоящая кицунэ!'
      : 'До следующего хвоста: ' + left + ' опыта'));
    lessonBody.appendChild(box);
    lessonCheck.textContent = 'Продолжить';
    lessonCheck.disabled = false;
    renderPath();
  }


  /* ===================== Карточки слов ===================== */
  var WORDS = window.KITSUNE_WORDS;
  var REVIEW_URL = ''; // ссылка на форму отзывов; пока пусто, кнопка скрыта
  var wordsLang = 'en';
  var wordsLevel = null;
  var wordsGrid = document.getElementById('words-grid');
  var wordsLevels = document.getElementById('words-levels');

  document.querySelectorAll('[data-words-lang]').forEach(function (tab) {
    tab.addEventListener('click', function () { setWordsLang(tab.dataset.wordsLang); });
  });

  function setWordsLang(lang) {
    wordsLang = lang;
    var lvl = state.level[lang];
    wordsLevel = lvl == null ? 0 : Math.min(Math.max(lvl + 1, 0), DATA.languages[lang].levels.length - 1);
    document.querySelectorAll('[data-words-lang]').forEach(function (tab) {
      var active = tab.dataset.wordsLang === lang;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderWords();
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

    var list = WORDS[wordsLang][wordsLevel];
    wordsGrid.innerHTML = '';
    list.forEach(function (w) {
      var term = w[0];
      var reading = wordsLang === 'jp' ? w[1] : null;
      var tr = wordsLang === 'jp' ? w[2] : w[1];
      var key = wordsLang + ':' + term;
      var isKnown = state.known[key] === 1;

      var card = el('div', 'word word--' + wordsLang + (isKnown ? ' is-known' : ''));
      var inner = el('button', 'word__inner');
      inner.setAttribute('aria-label', term + ', показать перевод');
      var front = el('span', 'word__face word__face--front');
      var t = el('span', 'word__term', term);
      setLangAttr(t, wordsLang);
      front.appendChild(t);
      if (reading) {
        var r = el('span', 'word__reading', reading);
        setLangAttr(r, wordsLang);
        front.appendChild(r);
      }
      front.appendChild(el('span', 'word__hint', 'нажмите, чтобы перевернуть'));
      var back = el('span', 'word__face word__face--back');
      back.appendChild(el('span', 'word__tr', tr));
      inner.appendChild(front);
      inner.appendChild(back);
      inner.addEventListener('click', function () { card.classList.toggle('is-flipped'); });

      var mark = el('button', 'word__known', '✓');
      mark.title = 'Я знаю это слово';
      mark.setAttribute('aria-pressed', String(isKnown));
      mark.addEventListener('click', function () {
        // 1 — знаю, -1 — отметку сняли (опыт за слово уже начислен)
        if (state.known[key] === 1) state.known[key] = -1;
        else {
          if (state.known[key] == null) addXp(1);
          state.known[key] = 1;
        }
        save();
        var nowKnown = state.known[key] === 1;
        card.classList.toggle('is-known', nowKnown);
        mark.setAttribute('aria-pressed', String(nowKnown));
        updateWordsCount();
      });

      card.appendChild(inner);
      card.appendChild(mark);
      wordsGrid.appendChild(card);
    });
    updateWordsCount();
  }

  function updateWordsCount() {
    var list = WORDS[wordsLang][wordsLevel];
    var known = list.filter(function (w) { return state.known[wordsLang + ':' + w[0]] === 1; }).length;
    document.getElementById('words-count').textContent =
      'Уровень ' + DATA.languages[wordsLang].levels[wordsLevel] + ': знаю ' + known + ' из ' + list.length + ' слов';
  }

  var reviewLink = document.getElementById('review-link');
  if (REVIEW_URL) {
    reviewLink.href = REVIEW_URL;
    reviewLink.hidden = false;
  }

  /* ===================== Старт ===================== */
  renderStats(false);
  renderPath();
  setWordsLang('en');
  document.getElementById('year').textContent = new Date().getFullYear();
})();
