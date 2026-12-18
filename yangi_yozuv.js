/* Yangi yozuv (ö ş ç ğ): saytning körinadigan matnini ko'rsatish paytida o'tkazadi.
   Kod, kalitlar, fan nomlari va bazadagi qiymatlar o'zgarmaydi. */
(function () {
  'use strict';
  var KEEP = /^(english|chrome|google|sheets?|whatsapp|telegram|excel|instagram|facebook|github|gmail|android|windows|chatgpt|gemini|claude|flash|dashboard|search|check|refresh|finish|push|publish|cache|fetch|match|batch|touch|each|which|should|chat|mash|shift|wish|fish|dish|cash|wash|push|html|pdf)$/i;
  var AP = "['ʻ‘’ʼ`′]";
  var RE_OG = new RegExp('([OoGg])' + AP, 'g');
  // Tutuq belgisi: sahifa şriftida (Plus Jakarta Sans) ʼ (U+02BC) yo'q, brauzer uni begona şriftdan oladi.
  // Shuning uchun ekranda ’ (U+2019) ko'rsatiladi; bazadagi ʼ o'zgarmaydi.
  var RE_TUTUQ = new RegExp('([A-Za-zÖöŞşÇçĞğ])' + AP + '(?=[A-Za-zÖöŞşÇçĞğ])', 'g');
  var RE_TUTUQ_ESKI = new RegExp('([A-FH-NP-Za-fh-np-zÖöŞşÇçĞğ])' + AP + '(?=[A-Za-zÖöŞşÇçĞğ])', 'g'); // o', g' ga tegmaydi
  function tutuq(s) { return s && s.indexOf('ʼ') >= 0 ? s.replace(/ʼ/g, '’') : s; }
  function convWord(w) {
    if (!/[A-Za-z]/.test(w) || KEEP.test(w.replace(/[^A-Za-z]/g, ''))) return w;
    w = w.replace(RE_OG, function (m, c) { return c === 'O' ? 'Ö' : c === 'o' ? 'ö' : c === 'G' ? 'Ğ' : 'ğ'; });
    w = w.replace(/SH/g, 'Ş').replace(/Sh/g, 'Ş').replace(/sh/g, 'ş')
         .replace(/CH/g, 'Ç').replace(/Ch/g, 'Ç').replace(/ch/g, 'ç');
    return w.replace(RE_TUTUQ, '$1’');
  }
  function conv(s) {
    if (!s) return s;
    if (!/(['ʻ‘’ʼ`′]|sh|ch)/i.test(s)) return s;
    return s.replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+|[A-Za-zÖöŞşÇçĞğʻ‘’ʼ'`′]+/g, function (t) {
      return /^(https?:|.*@)/.test(t) ? t : convWord(t);
    });
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1, NOSCRIPT: 1 };
  var NOCONV = '[data-no-conv],#questionText,#optionsContainer,#caseStimulusBox,#caseOpenWrap,#currentQTopic,.review-q-text,.ans-badge,.option-text';
  var ATTRS = ['placeholder', 'title', 'alt', 'aria-label'];
  // Eski yozuv (Sh, Ch) tanlangan bo'lsa, qulaylik.js o'tkazgan matnga tegilmaydi (cheksiz aylanish bo'lmasligi uchun)
  function eskiYozuv() { return document.documentElement.getAttribute('data-alifbo') === 'std'; }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    fixAttrs(root);
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function fixText(n) {
    var p = n.parentNode;
    if (!p || SKIP[p.nodeName]) return;
    var v = (p.closest && p.closest(NOCONV)) ? tutuq(n.nodeValue) : eskiYozuv() ? n.nodeValue.replace(RE_TUTUQ_ESKI, '$1’') : conv(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  function fixAttrs(el) {
    if (eskiYozuv() || (el.closest && el.closest(NOCONV))) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (a) { var v = conv(a); if (v !== a) el.setAttribute(ATTRS[i], v); }
    }
  }
  var busy = false;
  function run(roots) {
    if (busy) return; busy = true;
    try { roots.forEach(walk); } finally { busy = false; }
  }
  function start() {
    run([document.body]);
    new MutationObserver(function (ms) {
      if (busy) return;
      var r = [];
      ms.forEach(function (m) {
        if (m.type === 'characterData') r.push(m.target);
        else m.addedNodes.forEach(function (n) { r.push(n); });
      });
      run(r);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  ['alert', 'confirm'].forEach(function (k) {
    var o = window[k]; window[k] = function (m) { return o.call(window, eskiYozuv() ? String(m) : conv(String(m))); };
  });
  window.YangiYozuv = { conv: conv };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
