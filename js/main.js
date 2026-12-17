(function () {
  'use strict';

  var header = document.querySelector('.header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  /* --- Шапка при прокрутке --- */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Мобильное меню --- */
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setMenu(false);
  });

  /* --- Подсветка активного пункта меню --- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* --- Появление блоков --- */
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

  /* --- Лепестки сакуры --- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sakura = document.querySelector('.sakura');
  if (sakura && !reduceMotion) {
    var count = window.innerWidth < 600 ? 8 : 16;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      var size = 8 + Math.random() * 10;
      p.style.left = Math.random() * 100 + 'vw';
      p.style.width = size + 'px';
      p.style.height = size * 0.8 + 'px';
      p.style.animationDuration = 10 + Math.random() * 12 + 's';
      p.style.animationDelay = -Math.random() * 20 + 's';
      p.style.opacity = 0.35 + Math.random() * 0.45;
      sakura.appendChild(p);
    }
  }

  /* --- Форма записи --- */
  var form = document.getElementById('signup-form');
  var phone = document.getElementById('phone');
  var planInput = document.getElementById('plan');

  // Кнопки курсов выбирают язык, кнопки тарифов запоминают тариф
  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.lang === 'jp' ? 'Японский' : 'Английский';
      var radio = form.querySelector('input[name="language"][value="' + value + '"]');
      if (radio) radio.checked = true;
    });
  });
  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () { planInput.value = btn.dataset.plan; });
  });

  // Маска телефона +7 (XXX) XXX-XX-XX
  phone.addEventListener('input', function () {
    var digits = phone.value.replace(/\D/g, '');
    if (digits.charAt(0) === '8') digits = '7' + digits.slice(1);
    if (digits && digits.charAt(0) !== '7') digits = '7' + digits;
    digits = digits.slice(0, 11);
    var out = '';
    if (digits.length > 0) out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) out += ')';
    if (digits.length > 4) out += ' ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    phone.value = out;
  });

  function setError(field, message) {
    var wrap = field.closest('.form__field');
    wrap.classList.toggle('is-invalid', !!message);
    wrap.querySelector('.form__error').textContent = message || '';
    return !message;
  }

  function validate() {
    var ok = true;
    var name = form.elements.name;
    ok = setError(name, name.value.trim().length < 2 ? 'Введите имя' : '') && ok;
    ok = setError(phone, phone.value.replace(/\D/g, '').length !== 11 ? 'Введите телефон полностью' : '') && ok;
    var lang = form.querySelector('input[name="language"]');
    ok = setError(lang, form.elements.language.value ? '' : 'Выберите язык') && ok;
    var time = form.elements.time;
    ok = setError(time, time.value ? '' : 'Выберите удобное время') && ok;
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstInvalid = form.querySelector('.is-invalid input, .is-invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    // Здесь можно подключить отправку на сервер, в Telegram-бот или CRM.
    var data = Object.fromEntries(new FormData(form).entries());
    console.log('Заявка на пробный урок:', data);
    form.querySelector('.form__success').hidden = false;
    form.reset();
  });

  form.addEventListener('change', function (e) {
    if (e.target.closest('.is-invalid')) setError(e.target, '');
  });

  /* --- Год в подвале --- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
