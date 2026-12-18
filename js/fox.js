/* Живая лиса: моргает и иногда зевает.
   Картинка логотипа остаётся как есть, поверх неё кладётся SVG
   с веками и ртом в координатах исходного PNG (512×512). */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var FUR = '#ef6f01';
  var INK = '#16222c';

  function svgEl(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  // Левый глаз; правый получается зеркалом относительно оси морды (x = 257).
  function eye(svg, defs, id, mirror) {
    var clip = svgEl('clipPath', { id: id }, defs);
    svgEl('path', { d: 'M166 172 L216 170 L240 188 L240 213 L196 213 L166 196 Z' }, clip);
    var g = svgEl('g', { 'clip-path': 'url(#' + id + ')' }, svg);
    if (mirror) g.setAttribute('transform', 'matrix(-1 0 0 1 514 0)');
    var lid = svgEl('g', { 'class': 'fox-live__lid' }, g);
    svgEl('path', { d: 'M160 150 L246 150 L246 214 Q205 212 170 191 Z', fill: FUR }, lid);
    svgEl('path', {
      d: 'M172 190 Q205 211 238 211',
      fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round'
    }, lid);
  }

  function build(img) {
    var wrap = document.createElement('span');
    wrap.className = 'fox-live';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    var uid = 'fox' + Math.random().toString(36).slice(2, 8);
    var svg = svgEl('svg', { viewBox: '0 0 512 512', 'aria-hidden': 'true', focusable: 'false' });
    svg.setAttribute('class', 'fox-live__face');
    var defs = svgEl('defs', {}, svg);
    eye(svg, defs, uid + 'l', false);
    eye(svg, defs, uid + 'r', true);

    var mouth = svgEl('g', { 'class': 'fox-live__mouth' }, svg);
    svgEl('ellipse', { cx: 258, cy: 308, rx: 25, ry: 28, fill: INK }, mouth);
    svgEl('ellipse', { cx: 258, cy: 325, rx: 16, ry: 10, fill: '#f27d8c' }, mouth);
    wrap.appendChild(svg);
    return wrap;
  }

  function once(wrap, cls, ms) {
    if (wrap.classList.contains('is-yawning')) return;
    wrap.classList.add(cls);
    setTimeout(function () { wrap.classList.remove(cls); }, ms);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function live(wrap) {
    var blink = function () { once(wrap, 'is-blinking', 260); };

    (function loopBlink() {
      setTimeout(function () {
        if (!document.hidden) {
          blink();
          if (Math.random() < 0.1) setTimeout(blink, 380); // иногда моргает дважды
        }
        loopBlink();
      }, rand(7000, 13000));
    })();

    (function loopYawn() {
      setTimeout(function () {
        if (!document.hidden) once(wrap, 'is-yawning', 2600);
        loopYawn();
      }, rand(12000, 20000));
    })();

    // Лиса зевает, если её погладить мышкой или коснуться.
    var host = wrap.parentNode;
    host.addEventListener('click', function () { once(wrap, 'is-yawning', 2600); });
    host.addEventListener('mouseenter', function () { once(wrap, 'is-yawning', 2600); });
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var imgs = document.querySelectorAll('img.js-fox-live');
  for (var i = 0; i < imgs.length; i++) {
    var wrap = build(imgs[i]);
    if (!reduce) live(wrap);
  }
})();
