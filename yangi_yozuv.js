/* Yangi yozuv qatlami: saytda körinadigan matnni ö ş ç ğ ʼ harflariga ötkazadi.
   Kod, fan nomi kalitlari va ma'lumotlar bazasiga TEGMAYDI: faqat ekrandagi matn (va title, placeholder,
   aria-label, alt) almaştiriladi. Qayta ishlatilsa ham natija özgarmaydi. */
(function () {
  'use strict';

  // Özbekça bölmagan (chet) sözlar: sh/ch juftligi almaştirilmaydi
  var PROTECT = {
    english: 1, chrome: 1, switch: 1, shift: 1, search: 1, touch: 1, flash: 1, share: 1, which: 1,
    such: 1, match: 1, batch: 1, catch: 1, fetch: 1, push: 1, hash: 1, church: 1, chat: 1, checkbox: 1,
    check: 1, chip: 1, chips: 1, scratch: 1, whatsapp: 1, telegram: 1, instagram: 1, facebook: 1,
    deutsch: 1, cheat: 1, cheating: 1, dashboard: 1, finish: 1, fresh: 1, matching: 1, school: 1, schools: 1,
    schedule: 1, sheet: 1, sheets: 1, teacher: 1, teachers: 1, archive: 1, attachment: 1, cache: 1, change: 1,
    child: 1, choice: 1, short: 1, sharp: 1, shadow: 1, shown: 1, switches: 1, tashkent: 1
  };
  // Pedagog ismlari (F.I.Sh.) shaxsiy bölgani uçun almaştirilmaydi: teachers_db dan lazy yig'iladi
  var NAMES = null;
  function names() {
    if (NAMES || !window.TEACHERS_DB) return NAMES;
    NAMES = {};
    try {
      Object.keys(window.TEACHERS_DB).forEach(function (k) {
        (window.TEACHERS_DB[k] || []).forEach(function (t) {
          (String(t.name || '').match(WORD) || []).forEach(function (w) { NAMES[w.toLowerCase()] = 1; });
        });
      });
    } catch (e) { NAMES = null; }
    return NAMES;
  }
  var SKIP_CHUNK = /:\/\/|@|\.(uz|com|me|org|html|js|json|css|png|jpg|jpeg|pdf|xlsx|csv)\b|^[\w.\-]+\/|_|^#/i;
  var WORD = /[A-Za-z]+(?:['\u02BB\u02BC\u2018\u2019`][A-Za-z]+)*/g;

  function word(w) {
    if (PROTECT[w.toLowerCase()]) return w;
    if (/[a-z][A-Z]/.test(w)) return w;            // kod nomlari (camelCase)
    var nm = names(); if (nm && nm[w.toLowerCase()]) return w;
    if (!/['\u02BB\u02BC\u2018\u2019`]|sh|ch|SH|CH|Sh|Ch/.test(w)) return w;
    // oʻ, gʻ  ->  ö, ğ  (tutuq belgisi o, g dan keyin kelsa)
    w = w.replace(/([oOgG])['\u02BB\u2018\u2019`\u02BC]/g, function (m, c) {
      return c === 'o' ? '\u00F6' : c === 'O' ? '\u00D6' : c === 'g' ? '\u011F' : '\u011E';
    });
    // qolgan tutuq belgilari: taʼlim, aʼlo, maʼlumot
    w = w.replace(/['\u02BB\u2018\u2019`]/g, '\u02BC');
    w = w.replace(/sh/g, '\u015F').replace(/Sh/g, '\u015E').replace(/SH/g, '\u015E')
         .replace(/ch/g, '\u00E7').replace(/Ch/g, '\u00C7').replace(/CH/g, '\u00C7');
    return w;
  }

  function conv(s) {
    if (typeof s !== 'string' || !s) return s;
    if (!/['\u02BB\u02BC\u2018\u2019`]|sh|ch|SH|CH|Sh|Ch/.test(s)) return s;
    return s.split(/(\s+)/).map(function (chunk) {
      if (!chunk || /^\s+$/.test(chunk) || SKIP_CHUNK.test(chunk)) return chunk;
      return chunk.replace(WORD, word);
    }).join('');
  }
  window.krsYangiYozuv = conv;

  var SKIP_TAG = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, TITLE: 0 };
  var ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

  function fixAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) { var c = conv(v); if (c !== v) el.setAttribute(ATTRS[i], c); }
    }
  }

  function fix(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (p && SKIP_TAG[p.nodeName]) return;
      var v = node.nodeValue, c = conv(v);
      if (c !== v) node.nodeValue = c;
      return;
    }
    if (node.nodeType !== 1 || SKIP_TAG[node.nodeName]) return;
    fixAttrs(node);
    for (var ch = node.firstChild; ch; ch = ch.nextSibling) fix(ch);
  }

  function start() {
    fix(document.documentElement);
    var obs = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) fix(m.addedNodes[j]);
        } else if (m.type === 'characterData') {
          fix(m.target);
        } else if (m.type === 'attributes') {
          fixAttrs(m.target);
        }
      }
    });
    obs.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }
  start();
  document.addEventListener('DOMContentLoaded', function () { fix(document.documentElement); });

  // Oynali xabarlar va nusxalanadigan matn ham yangi yozuvda bölsin
  ['alert', 'confirm'].forEach(function (k) {
    var f = window[k];
    window[k] = function (m) { return f.call(window, conv(m)); };
  });
  var pr = window.prompt;
  window.prompt = function (m, d) { return pr.call(window, conv(m), d); };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var wt = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = function (t) { return wt(conv(t)); };
    }
    if (navigator.share) {
      var sh = navigator.share.bind(navigator);
      navigator.share = function (d) {
        if (d) { d = Object.assign({}, d); if (d.title) d.title = conv(d.title); if (d.text) d.text = conv(d.text); }
        return sh(d);
      };
    }
  } catch (e) { /* ba'zi brauzerlarda o'zgartirib bo'lmaydi: matn eski yozuvda qoladi */ }
})();
