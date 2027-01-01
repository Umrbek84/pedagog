/* Qiş bezagi (pedagog.umamatov.uz): yoğayotgan qor va bezatilgan arça.
   Bahorda olib taşlaş: şu fayl, qish-archa.webp va index.html dagi qish-bezak.js qatorini öçiriş kifoya. */
(function () {
  // 2027-yil 4-yanvar soat 09:00 dan (Toşkent vaqti) bezak (qor, arça, qalpoq) o'zi öçadi
  var CUTOFF = new Date('2027-01-04T09:00:00+05:00').getTime();
  if (Date.now() >= CUTOFF) return;
  if (document.getElementById('qb-snow')) return;
  var d = document;
  var IMG = '<img src="qish-archa.webp" width="480" height="579" alt="" decoding="async">';
  var TW = '<s class="qb-l0" style="left:45.8%;top:20.8%"></s><s class="qb-l1" style="left:56.3%;top:27.5%"></s><s class="qb-l2" style="left:41.6%;top:31.8%"></s><s class="qb-l0" style="left:63.2%;top:40.8%"></s><s class="qb-l1" style="left:45.8%;top:46.8%"></s><s class="qb-l2" style="left:33.3%;top:52.3%"></s><s class="qb-l0" style="left:68.1%;top:58.4%"></s><s class="qb-l1" style="left:54.5%;top:61.3%"></s><s class="qb-l2" style="left:25.3%;top:63.9%"></s><s class="qb-l0" style="left:67.1%;top:66.8%"></s><s class="qb-l1" style="left:48.3%;top:71.7%"></s><s class="qb-l2" style="left:22.5%;top:75.4%"></s><s class="qb-l0" style="left:74.7%;top:74.9%"></s><s class="qb-l1" style="left:35.0%;top:78.3%"></s><s class="qb-l2" style="left:61.1%;top:77.7%"></s><s class="qb-l0" style="left:40.9%;top:37.0%"></s><s class="qb-l1" style="left:54.2%;top:52.9%"></s><s class="qb-l2" style="left:39.2%;top:62.4%"></s><s class="qb-l0" style="left:41.3%;top:27.5%"></s><s class="qb-l1" style="left:60.5%;top:44.8%"></s>';
  var MINI = '<div class="qb-tree">' + IMG + '</div>';
  var SCENE = '<div class="qb-tree">' + IMG + TW + '</div>';
  var DRIFT = "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 44' preserveAspectRatio='none'><path d='M0 44 V23 Q6 16 11 21 Q16 12 21 24 Q32 15 43 22 Q51 12 59 23 Q68 13 78 23 Q85 8 92 24 Q98 12 103 21 Q110 13 117 21 Q128 13 139 24 Q147 14 155 23 Q161 12 167 21 Q174 11 182 22 Q190 15 199 24 Q210 12 221 23 Q232 8 242 22 Q248 17 253 22 Q260 13 268 21 Q277 13 286 22 Q297 11 308 23 Q318 15 327 24 Q334 16 341 24 Q346 8 352 22 Q361 9 370 21 Q378 10 386 22 Q392 17 399 21 Q404 8 410 24 Q420 16 430 23 Q439 8 448 22 Q458 8 468 22 Q474 10 480 23 Q485 17 490 21 Q495 12 500 22 Q510 9 520 24 Q527 11 534 22 Q542 14 551 22 Q559 15 567 21 Q576 14 584 23 Q594 10 603 22 Q614 8 624 21 Q633 14 642 22 Q650 14 657 24 Q662 13 668 22 Q676 15 685 22 Q695 10 705 24 Q716 13 726 21 Q736 11 747 24 Q754 14 761 22 Q770 11 780 21 Q790 17 800 24 Q810 10 821 22 Q827 13 833 22 Q839 11 845 24 Q854 14 864 24 Q871 8 878 22 Q884 11 891 21 Q898 13 905 22 Q912 16 919 23 Q924 13 930 21 Q938 17 946 22 Q953 15 960 23 V44 Z' fill='%23bed8f4'/><path d='M0 44 V27 Q6 14 12 24 Q16 15 21 27 Q31 17 41 27 Q49 18 57 27 Q64 19 72 27 Q81 18 90 27 Q96 17 103 24 Q108 19 112 24 Q121 17 130 27 Q138 14 145 25 Q152 19 158 24 Q164 21 169 24 Q174 19 178 27 Q188 20 198 24 Q206 17 215 24 Q223 14 231 26 Q238 18 245 25 Q252 19 259 26 Q266 14 272 25 Q279 20 286 26 Q293 14 300 25 Q308 21 316 25 Q323 19 330 27 Q338 18 345 26 Q354 15 363 24 Q370 14 377 25 Q384 16 390 26 Q397 20 404 25 Q414 21 423 24 Q428 14 433 26 Q441 18 449 26 Q457 21 465 24 Q470 19 475 27 Q482 17 488 27 Q496 17 503 26 Q510 16 518 26 Q526 15 535 27 Q542 15 549 26 Q559 21 569 26 Q574 16 580 27 Q590 20 599 25 Q606 21 613 27 Q622 15 630 26 Q636 20 641 27 Q650 19 660 26 Q666 18 671 24 Q679 20 687 27 Q695 20 703 27 Q710 21 717 25 Q724 21 732 27 Q742 19 752 25 Q759 14 766 25 Q773 14 780 26 Q789 18 798 26 Q806 15 814 25 Q824 21 833 25 Q841 14 849 26 Q859 18 869 25 Q878 15 887 24 Q894 15 902 26 Q909 21 916 25 Q924 19 933 24 Q938 15 944 24 Q952 18 960 27 V44 Z' fill='%23e4f1fe'/><path d='M0 44 V31 Q5 19 10 29 Q18 23 27 28 Q32 22 36 30 Q40 20 45 28 Q53 19 61 29 Q68 23 75 29 Q80 21 86 29 Q94 23 102 28 Q110 25 117 29 Q123 23 129 29 Q136 24 144 29 Q152 23 159 28 Q166 19 172 27 Q180 20 189 28 Q198 25 206 30 Q213 20 220 29 Q228 22 237 28 Q242 24 246 30 Q254 20 262 30 Q271 22 280 28 Q286 25 291 28 Q298 25 304 28 Q308 20 313 30 Q318 22 324 30 Q332 20 341 29 Q349 25 357 28 Q364 19 371 27 Q380 25 389 30 Q394 25 399 27 Q407 23 415 30 Q422 23 430 28 Q436 20 441 28 Q447 19 453 29 Q460 23 468 28 Q475 23 482 27 Q488 25 493 27 Q498 24 504 28 Q513 21 522 28 Q528 19 535 27 Q540 20 546 30 Q555 24 564 27 Q569 20 574 30 Q580 25 585 29 Q590 20 596 29 Q600 22 605 30 Q612 20 618 29 Q624 25 629 29 Q637 23 645 30 Q649 20 653 29 Q660 19 668 30 Q676 20 684 29 Q692 20 701 28 Q708 21 715 28 Q723 23 731 30 Q738 21 745 29 Q754 22 763 28 Q772 21 780 29 Q786 21 791 30 Q795 21 799 27 Q807 19 815 27 Q824 20 833 27 Q838 24 842 30 Q851 23 860 29 Q869 22 878 27 Q884 22 891 27 Q900 19 909 29 Q914 20 920 29 Q926 21 931 29 Q938 20 945 29 Q951 20 957 29 Q958 22 960 31 V44 Z' fill='%23ffffff'/><circle cx='471' cy='37' r='1.7' fill='%23d6e8fb'/><circle cx='551' cy='25' r='2.0' fill='%23d6e8fb'/><circle cx='837' cy='31' r='1.0' fill='%23ffffff'/><circle cx='203' cy='34' r='1.2' fill='%23ffffff'/><circle cx='272' cy='32' r='1.0' fill='%23d6e8fb'/><circle cx='793' cy='41' r='1.7' fill='%23d6e8fb'/><circle cx='701' cy='29' r='1.2' fill='%23ffffff'/><circle cx='230' cy='27' r='1.0' fill='%23d6e8fb'/><circle cx='553' cy='32' r='1.5' fill='%23ffffff'/><circle cx='864' cy='34' r='2.2' fill='%23d6e8fb'/><circle cx='862' cy='29' r='1.4' fill='%23c3ddf8'/><circle cx='378' cy='39' r='1.3' fill='%23c3ddf8'/><circle cx='424' cy='36' r='1.5' fill='%23c3ddf8'/><circle cx='202' cy='37' r='2.1' fill='%23ffffff'/><circle cx='707' cy='30' r='1.8' fill='%23ffffff'/><circle cx='824' cy='37' r='1.4' fill='%23d6e8fb'/><circle cx='353' cy='37' r='1.3' fill='%23ffffff'/><circle cx='106' cy='26' r='2.2' fill='%23ffffff'/><circle cx='285' cy='34' r='1.7' fill='%23ffffff'/><circle cx='299' cy='32' r='1.4' fill='%23c3ddf8'/><circle cx='105' cy='30' r='1.6' fill='%23ffffff'/><circle cx='750' cy='41' r='1.1' fill='%23d6e8fb'/><circle cx='462' cy='31' r='1.2' fill='%23ffffff'/><circle cx='157' cy='25' r='1.7' fill='%23d6e8fb'/><circle cx='397' cy='35' r='2.2' fill='%23d6e8fb'/><circle cx='619' cy='36' r='1.8' fill='%23c3ddf8'/><circle cx='638' cy='39' r='1.5' fill='%23c3ddf8'/><circle cx='907' cy='38' r='1.5' fill='%23ffffff'/><circle cx='690' cy='36' r='1.4' fill='%23d6e8fb'/><circle cx='325' cy='25' r='1.4' fill='%23c3ddf8'/><circle cx='519' cy='31' r='1.0' fill='%23c3ddf8'/><circle cx='277' cy='31' r='1.3' fill='%23ffffff'/></svg>\")";
  var FLAKE = "url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='-12%20-12%2024%2024'%3E%3Cdefs%3E%3Cg%20id='g'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20id='a'%20d='M0-10V10M-3-8L0-5L3-8M-3%208L0%205L3%208'/%3E%3Cuse%20href='%23a'%20transform='rotate%2860%29'/%3E%3Cuse%20href='%23a'%20transform='rotate%28120%29'/%3E%3C/g%3E%3C/defs%3E%3Cuse%20href='%23g'%20stroke='%233f8fe0'%20stroke-width='3.8'/%3E%3Cuse%20href='%23g'%20stroke='%23ffffff'%20stroke-width='1.6'/%3E%3C/svg%3E\")";
  var css = [
    '#qb-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:94}',
    '#qb-snow i{position:absolute;top:-24px;display:block;animation:qb-fall linear infinite;will-change:transform}',
    '#qb-snow b{display:block;border-radius:50%;animation:qb-sway ease-in-out infinite alternate}',
    '#qb-snow b.d{background:#fff;box-shadow:0 0 0 1.2px #3f8fe0,0 0 3px rgba(63,143,224,.45)}',
    '#qb-snow b.f{border-radius:0;background:' + FLAKE + ' center/contain no-repeat}',
    '@keyframes qb-fall{to{transform:translate3d(0,calc(100vh + 48px),0)}}',
    '@keyframes qb-sway{from{transform:translateX(-16px) rotate(-30deg)}to{transform:translateX(16px) rotate(60deg)}}',
    '.qb-tree{position:relative}.qb-tree img{display:block;width:100%;height:auto}',
    '#qb-scene{width:min(320px,82%);margin:20px auto -14px;pointer-events:none;line-height:0;position:relative;z-index:1}',
    '#qb-scene s{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,rgba(255,225,120,.9) 38%,rgba(255,200,60,0) 70%)}',
    '#qb-scene s{animation:qb-tw 1.8s ease-in-out infinite}#qb-scene s.qb-l1{animation-delay:.6s}#qb-scene s.qb-l2{animation-delay:1.2s}',
    '@keyframes qb-tw{0%,100%{opacity:1}50%{opacity:.05}}',
    '@media (prefers-reduced-motion:reduce){#qb-snow{display:none}#qb-scene s{animation:none}}',
    '@media print{#qb-snow,#qb-scene,#qb-side,#qb-drift,.brand-icon::before{display:none}}',
    '.app-header .brand-icon{position:relative;overflow:visible}',
    '.app-header .brand-icon::before{content:"";position:absolute;z-index:2;pointer-events:none;width:38px;height:32px;left:-9px;top:-23px;transform:rotate(-20deg);transform-origin:50% 90%;filter:drop-shadow(0 1.5px 1.5px rgba(8,36,84,.35));background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 54\'%3E%3Cdefs%3E%3ClinearGradient id=\'r\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%23ff5a52\'/%3E%3Cstop offset=\'.55\' stop-color=\'%23e3202a\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a80d1c\'/%3E%3C/linearGradient%3E%3CradialGradient id=\'w\' cx=\'.38\' cy=\'.32\' r=\'.75\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.65\' stop-color=\'%23f4f8fd\'/%3E%3Cstop offset=\'1\' stop-color=\'%23c7d5e8\'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d=\'M17 41C18 26 25 10 39 7C50 5 58 19 59 40Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M39 7C27 3 14 8 9 21L12 30C17 20 25 17 34 20C37 14 39 10 39 7Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M34 20C37 15 40 12 45 11C40 14 37 19 35 25Z\' fill=\'%238f0a17\' opacity=\'.55\'/%3E%3Cpath d=\'M24 33C26 23 31 15 39 11\' fill=\'none\' stroke=\'%23ff9a92\' stroke-width=\'2.2\' stroke-linecap=\'round\' opacity=\'.75\'/%3E%3Cg fill=\'url(%23w)\'%3E%3Ccircle cx=\'17\' cy=\'43\' r=\'7\'/%3E%3Ccircle cx=\'25\' cy=\'42\' r=\'7.6\'/%3E%3Ccircle cx=\'34\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'43\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'51\' cy=\'42\' r=\'7.4\'/%3E%3Ccircle cx=\'57\' cy=\'43.5\' r=\'5.8\'/%3E%3C/g%3E%3Ccircle cx=\'10.5\' cy=\'29\' r=\'8.2\' fill=\'url(%23w)\' stroke=\'%23c3d1e4\' stroke-width=\'.7\'/%3E%3C/svg%3E") center/contain no-repeat}',
    '#qb-side{display:none}',
    '@media (min-width:1320px){#qb-side{display:block;position:absolute;left:calc(50% + 435px);top:190px;width:190px;pointer-events:none;line-height:0;z-index:1}#qb-scene{display:none}}',
    'body.exam-active-mode #qb-snow,body.exam-active-mode #qb-scene,body.exam-active-mode #qb-side,body.exam-active-mode #qb-drift{display:none}',
    '#qb-drift{position:fixed;left:0;right:0;bottom:0;height:44px;margin:0;pointer-events:none;z-index:95;background:' + DRIFT + ' repeat-x left bottom/960px 44px;filter:drop-shadow(0 -2px 6px rgba(15,23,42,.12))}',
    '.site-footer{padding-bottom:72px !important}',
    '@media (max-width:768px){#qb-drift{height:34px;background-size:640px 34px}.site-footer{padding-bottom:84px !important}}'
  ].join('');
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  var snow = d.createElement('div'); snow.id = 'qb-snow'; snow.setAttribute('aria-hidden', 'true');
  var n = window.innerWidth < 700 ? 30 : 48;
  for (var k = 0; k < n; k++) {
    var i = d.createElement('i'), b = d.createElement('b'), big = k % 3 === 0;
    var size = big ? 11 + Math.random() * 8 : 4 + Math.random() * 4;
    var dur = 9 + Math.random() * 10;
    i.style.left = ((k + Math.random()) * 100 / n) + '%';
    i.style.animationDuration = dur + 's';
    i.style.animationDelay = (-Math.random() * dur) + 's';
    b.className = big ? 'f' : 'd';
    b.style.width = b.style.height = size + 'px';
    b.style.opacity = (0.65 + Math.random() * 0.35).toFixed(2);
    b.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    i.appendChild(b); snow.appendChild(i);
  }
  d.body.appendChild(snow);
  var drift = d.createElement('div'); drift.id = 'qb-drift'; drift.setAttribute('aria-hidden', 'true'); d.body.appendChild(drift);

  var footer = d.querySelector('.site-footer');
  if (footer) {
    var scene = d.createElement('div'); scene.id = 'qb-scene'; scene.innerHTML = SCENE;
    footer.parentNode.insertBefore(scene, footer);
  }
  // Keng ekranda arça test shakli yonidagi böş joyda turadi (Test topşiriş bölimi)
  var setup = d.getElementById('setupView');
  if (setup) {
    if (getComputedStyle(setup).position === 'static') setup.style.position = 'relative';
    var side = d.createElement('div'); side.id = 'qb-side'; side.setAttribute('aria-hidden', 'true'); side.innerHTML = SCENE;
    setup.appendChild(side);
  }
  // Sahifa oçiq turgan bölsa ham belgilangan vaqtda bezak olib taşlanadi
  function stop() {
    if (Date.now() < CUTOFF) return;
    ['qb-snow', 'qb-mini', 'qb-scene', 'qb-side', 'qb-drift'].forEach(function (id) {
      var el = d.getElementById(id); if (el) el.remove();
    });
    st.remove();
  }
  setTimeout(stop, CUTOFF - Date.now());
  d.addEventListener('visibilitychange', stop);
})();
