/* Личный кабинет: вход через Telegram и хранение прогресса в аккаунте.
   Сервер — функция из папки server/ (Yandex Cloud Functions).
   Пока api или bot не заданы, кнопка входа показывает, что вход скоро появится,
   а прогресс, как и раньше, хранится только в браузере. */
(function () {
  'use strict';

  var CONFIG = {
    api: '',  // адрес функции, например https://functions.yandexcloud.net/d4e...
    bot: ''   // имя Telegram-бота без @, например kitsunego_bot
  };

  var ACCOUNT_KEY = 'kitsune-account';
  var Progress = window.KitsuneProgress;
  var DATA = window.KITSUNE_DATA;
  var BOOK = window.KITSUNE_BOOK || [];

  var modal = document.getElementById('account');
  var btn = document.getElementById('account-btn');
  var body = document.getElementById('account-body');
  if (!modal || !btn || !body || !Progress) return;

  var account = readAccount();
  var lastFocus = null;
  var pushTimer = null;
  var syncing = false;

  function readAccount() {
    try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || null; } catch (e) { return null; }
  }
  function writeAccount(a) {
    account = a;
    try {
      if (a) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(a));
      else localStorage.removeItem(ACCOUNT_KEY);
    } catch (e) { /* ignore */ }
    renderButton();
  }
  function ready() { return !!(CONFIG.api && CONFIG.bot); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Сервер ---------- */
  function api(action, method, payload) {
    var headers = { 'Content-Type': 'application/json' };
    if (account && account.token) headers.Authorization = 'Bearer ' + account.token;
    return fetch(CONFIG.api + '?action=' + action, {
      method: method,
      headers: headers,
      body: payload ? JSON.stringify(payload) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (r.status === 401) { writeAccount(null); render(); }
        if (!r.ok) throw new Error(data.error || ('Ошибка ' + r.status));
        return data;
      });
    });
  }

  /* ---------- Объединение прогресса браузера и аккаунта ---------- */
  function dayNum(key) {
    if (!key) return 0;
    var p = String(key).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]).getTime() || 0;
  }
  function maxMap(a, b) {
    var out = {};
    Object.keys(a || {}).forEach(function (k) { out[k] = a[k]; });
    Object.keys(b || {}).forEach(function (k) { out[k] = Math.max(out[k] == null ? -Infinity : out[k], b[k]); });
    return out;
  }
  function merge(local, remote) {
    if (!remote || typeof remote !== 'object') return local;
    var newer = dayNum(remote.lastDay) > dayNum(local.lastDay) ? remote : local;
    var today = local.today || { day: null, n: 0 };
    if (remote.today && remote.today.day === today.day) today = { day: today.day, n: Math.max(today.n || 0, remote.today.n || 0) };
    else if (remote.today && dayNum(remote.today.day) > dayNum(today.day)) today = remote.today;
    var known = {};
    Object.keys(remote.known || {}).forEach(function (k) { known[k] = remote.known[k]; });
    Object.keys(local.known || {}).forEach(function (k) { known[k] = local.known[k]; });
    return {
      xp: Math.max(local.xp || 0, remote.xp || 0),
      streak: newer.streak || 0,
      lastDay: newer.lastDay || null,
      level: maxMap(local.level, remote.level),
      prog: {
        en: maxMap(local.prog && local.prog.en, remote.prog && remote.prog.en),
        jp: maxMap(local.prog && local.prog.jp, remote.prog && remote.prog.jp)
      },
      today: today,
      known: known,
      book: maxMap(local.book, remote.book),
      tenses: maxMap(local.tenses, remote.tenses)
    };
  }
  function same(a, b) {
    function norm(x) {
      if (x && typeof x === 'object' && !Array.isArray(x)) {
        var o = {};
        Object.keys(x).sort().forEach(function (k) { o[k] = norm(x[k]); });
        return o;
      }
      return x;
    }
    return JSON.stringify(norm(a)) === JSON.stringify(norm(b));
  }

  // Забрать прогресс из аккаунта, объединить с браузером и отправить обратно
  function sync() {
    if (!account || !ready()) return Promise.resolve();
    syncing = true;
    return api('progress', 'GET').then(function (data) {
      var local = Progress.get();
      var merged = merge(local, data.progress);
      return api('progress', 'PUT', { progress: merged }).then(function () {
        syncing = false;
        if (!same(local, merged)) {
          Progress.replace(merged);
          location.reload();
        }
      });
    }).catch(function () { syncing = false; });
  }

  Progress.onSave(function (state) {
    if (!account || !ready() || syncing) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      api('progress', 'PUT', { progress: state }).catch(function () { /* повторим при следующем сохранении */ });
    }, 1500);
  });

  /* ---------- Вход через Telegram ---------- */
  window.KitsuneTelegramAuth = function (user) {
    var status = document.getElementById('account-status');
    if (status) status.textContent = 'Входим…';
    api('auth', 'POST', { telegram: user }).then(function (data) {
      writeAccount({ token: data.token, user: data.user });
      render();
      return sync();
    }).catch(function (e) {
      if (status) status.textContent = 'Не получилось войти: ' + e.message;
    });
  };

  /* ---------- Отрисовка ---------- */
  function renderButton() {
    var label = btn.querySelector('.account-btn__text');
    var pic = btn.querySelector('.account-btn__pic');
    pic.textContent = '';
    if (account && account.user) {
      label.textContent = account.user.first_name || 'Кабинет';
      if (account.user.photo_url) {
        var img = el('img');
        img.src = account.user.photo_url;
        img.alt = '';
        pic.appendChild(img);
      } else {
        pic.textContent = (account.user.first_name || '?').charAt(0).toUpperCase();
      }
      btn.setAttribute('aria-label', 'Личный кабинет');
    } else {
      label.textContent = 'Войти';
      pic.textContent = '👤';
      btn.setAttribute('aria-label', 'Войти в личный кабинет');
    }
  }

  function summary() {
    var s = Progress.get();
    var wrap = el('div', 'acc__stats');
    function stat(icon, value, name) {
      var box = el('div', 'acc__stat');
      box.appendChild(el('span', 'acc__icon', icon));
      box.appendChild(el('b', null, String(value)));
      box.appendChild(el('small', null, name));
      wrap.appendChild(box);
    }
    var lessons = 0;
    ['en', 'jp'].forEach(function (l) {
      Object.keys(s.prog[l] || {}).forEach(function (k) { if (!/-xt$/.test(k)) lessons += s.prog[l][k] || 0; });
    });
    var chapters = Object.keys(s.book || {}).filter(function (k) { return s.book[k]; }).length;
    var words = Object.keys(s.known || {}).filter(function (k) { return s.known[k] === 1; }).length;
    stat('⭐', s.xp, 'опыта');
    stat('🔥', s.streak, 'дней подряд');
    stat('📘', lessons, 'уроков пройдено');
    stat('📖', chapters + ' из ' + BOOK.length, 'глав учебника');
    stat('🃏', words, 'слов выучено');

    var levels = el('ul', 'acc__levels');
    ['en', 'jp'].forEach(function (l) {
      var lang = DATA.languages[l];
      var lv = s.level[l];
      var li = el('li', 'acc__level acc__level--' + l);
      li.appendChild(el('span', null, lang.name));
      li.appendChild(el('b', null, lv == null ? 'тест не пройден' : lang.levels[lv] + ' · ' + lang.levelNames[lv]));
      levels.appendChild(li);
    });

    var frag = document.createDocumentFragment();
    frag.appendChild(wrap);
    frag.appendChild(el('h4', 'chapter__h', 'Уровень'));
    frag.appendChild(levels);
    return frag;
  }

  function render() {
    body.textContent = '';
    if (account && account.user) {
      var u = account.user;
      var head = el('div', 'acc__user');
      var pic = el('div', 'acc__pic');
      if (u.photo_url) { var img = el('img'); img.src = u.photo_url; img.alt = ''; pic.appendChild(img); }
      else pic.textContent = (u.first_name || '?').charAt(0).toUpperCase();
      head.appendChild(pic);
      var who = el('div');
      who.appendChild(el('b', 'acc__name', [u.first_name, u.last_name].filter(Boolean).join(' ')));
      if (u.username) who.appendChild(el('small', null, '@' + u.username + ' · вход через Telegram'));
      else who.appendChild(el('small', null, 'Вход через Telegram'));
      head.appendChild(who);
      body.appendChild(head);
      body.appendChild(el('p', 'acc__note', 'Прогресс сохраняется в аккаунте. Войдите с другого устройства, и он подтянется.'));
      body.appendChild(summary());
      var out = el('button', 'btn btn--ghost acc__logout', 'Выйти');
      out.type = 'button';
      out.addEventListener('click', function () {
        api('logout', 'POST').catch(function () {});
        writeAccount(null);
        render();
      });
      body.appendChild(out);
      return;
    }

    body.appendChild(el('p', 'acc__lead', 'Войдите, чтобы прогресс сохранялся в аккаунте и был доступен на любом устройстве.'));
    body.appendChild(summary());
    var box = el('div', 'acc__login');
    if (ready()) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://telegram.org/js/telegram-widget.js?22';
      s.setAttribute('data-telegram-login', CONFIG.bot);
      s.setAttribute('data-size', 'large');
      s.setAttribute('data-radius', '12');
      s.setAttribute('data-request-access', 'write');
      s.setAttribute('data-onauth', 'KitsuneTelegramAuth(user)');
      box.appendChild(s);
    } else {
      var soon = el('button', 'btn btn--tg', 'Войти через Telegram');
      soon.type = 'button';
      soon.disabled = true;
      box.appendChild(soon);
      box.appendChild(el('p', 'acc__note', 'Вход скоро заработает. Пока прогресс сохраняется в этом браузере.'));
    }
    var status = el('p', 'acc__note');
    status.id = 'account-status';
    status.setAttribute('aria-live', 'polite');
    box.appendChild(status);
    body.appendChild(box);
  }

  function open() {
    lastFocus = document.activeElement;
    render();
    modal.hidden = false;
    document.body.classList.add('menu-open');
    document.getElementById('account-close').focus();
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove('menu-open');
    if (lastFocus) lastFocus.focus();
  }
  btn.addEventListener('click', open);
  document.getElementById('account-close').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });

  renderButton();
  if (location.hash === '#account') open();
  sync();
})();
