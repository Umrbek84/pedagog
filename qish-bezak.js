/* Qiş bezagi (pedagog.umamatov.uz): yoğayotgan qor va bezatilgan arça.
   Bahorda olib taşlaş: şu fayl, qish-archa.webp va index.html dagi qish-bezak.js qatorini öçiriş kifoya. */
(function () {
  if (document.getElementById('qb-snow')) return;
  var d = document;
  var IMG = '<img src="qish-archa.webp" width="480" height="579" alt="" decoding="async">';
  var TW = '<s class="qb-l0" style="left:45.8%;top:20.8%"></s><s class="qb-l1" style="left:56.3%;top:27.5%"></s><s class="qb-l2" style="left:41.6%;top:31.8%"></s><s class="qb-l0" style="left:63.2%;top:40.8%"></s><s class="qb-l1" style="left:45.8%;top:46.8%"></s><s class="qb-l2" style="left:33.3%;top:52.3%"></s><s class="qb-l0" style="left:68.1%;top:58.4%"></s><s class="qb-l1" style="left:54.5%;top:61.3%"></s><s class="qb-l2" style="left:25.3%;top:63.9%"></s><s class="qb-l0" style="left:67.1%;top:66.8%"></s><s class="qb-l1" style="left:48.3%;top:71.7%"></s><s class="qb-l2" style="left:22.5%;top:75.4%"></s><s class="qb-l0" style="left:74.7%;top:74.9%"></s><s class="qb-l1" style="left:35.0%;top:78.3%"></s><s class="qb-l2" style="left:61.1%;top:77.7%"></s><s class="qb-l0" style="left:40.9%;top:37.0%"></s><s class="qb-l1" style="left:54.2%;top:52.9%"></s><s class="qb-l2" style="left:39.2%;top:62.4%"></s><s class="qb-l0" style="left:41.3%;top:27.5%"></s><s class="qb-l1" style="left:60.5%;top:44.8%"></s>';
  var MINI = '<div class="qb-tree">' + IMG + '</div>';
  var SCENE = '<div class="qb-tree">' + IMG + TW + '</div>';
  var FLAKE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-12 -12 24 24'%3E%3Cg stroke='%235aa8ee' stroke-width='1.7' stroke-linecap='round' fill='none'%3E%3Cpath id='a' d='M0-10V10M-3-8L0-5L3-8M-3 8L0 5L3 8'/%3E%3Cuse href='%23a' transform='rotate(60)'/%3E%3Cuse href='%23a' transform='rotate(120)'/%3E%3C/g%3E%3C/svg%3E\")";
  var css = [
    '#qb-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:100}',
    '#qb-snow i{position:absolute;top:-24px;display:block;animation:qb-fall linear infinite;will-change:transform}',
    '#qb-snow b{display:block;border-radius:50%;animation:qb-sway ease-in-out infinite alternate}',
    '#qb-snow b.d{background:#b5d9fb;box-shadow:0 0 0 1px rgba(255,255,255,.9),0 0 5px rgba(90,168,238,.55)}',
    '#qb-snow b.f{border-radius:0;background:' + FLAKE + ' center/contain no-repeat;filter:drop-shadow(0 0 2px #fff)}',
    '@keyframes qb-fall{to{transform:translate3d(0,calc(100vh + 48px),0)}}',
    '@keyframes qb-sway{from{transform:translateX(-16px) rotate(-30deg)}to{transform:translateX(16px) rotate(60deg)}}',
    '.qb-tree{position:relative}.qb-tree img{display:block;width:100%;height:auto}',
    '#qb-scene{width:min(320px,82%);margin:20px auto -14px;pointer-events:none;line-height:0;position:relative;z-index:1}',
    '#qb-scene s{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,rgba(255,225,120,.9) 38%,rgba(255,200,60,0) 70%)}',
    '#qb-scene s{animation:qb-tw 1.8s ease-in-out infinite}#qb-scene s.qb-l1{animation-delay:.6s}#qb-scene s.qb-l2{animation-delay:1.2s}',
    '@keyframes qb-tw{0%,100%{opacity:1}50%{opacity:.05}}',
    '@media (prefers-reduced-motion:reduce){#qb-snow{display:none}#qb-scene s{animation:none}}',
    '@media print{#qb-snow,#qb-scene,#qb-side,.brand-icon::before,.qb-u::before{display:none}}',
    '.app-header .brand-icon{position:relative;overflow:visible}',
    '.app-header .brand-icon::before{content:"";position:absolute;z-index:2;pointer-events:none;width:38px;height:32px;left:-9px;top:-23px;transform:rotate(-20deg);transform-origin:50% 90%;filter:drop-shadow(0 1.5px 1.5px rgba(8,36,84,.35));background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 54\'%3E%3Cdefs%3E%3ClinearGradient id=\'r\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%23ff5a52\'/%3E%3Cstop offset=\'.55\' stop-color=\'%23e3202a\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a80d1c\'/%3E%3C/linearGradient%3E%3CradialGradient id=\'w\' cx=\'.38\' cy=\'.32\' r=\'.75\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.65\' stop-color=\'%23f4f8fd\'/%3E%3Cstop offset=\'1\' stop-color=\'%23c7d5e8\'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d=\'M17 41C18 26 25 10 39 7C50 5 58 19 59 40Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M39 7C27 3 14 8 9 21L12 30C17 20 25 17 34 20C37 14 39 10 39 7Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M34 20C37 15 40 12 45 11C40 14 37 19 35 25Z\' fill=\'%238f0a17\' opacity=\'.55\'/%3E%3Cpath d=\'M24 33C26 23 31 15 39 11\' fill=\'none\' stroke=\'%23ff9a92\' stroke-width=\'2.2\' stroke-linecap=\'round\' opacity=\'.75\'/%3E%3Cg fill=\'url(%23w)\'%3E%3Ccircle cx=\'17\' cy=\'43\' r=\'7\'/%3E%3Ccircle cx=\'25\' cy=\'42\' r=\'7.6\'/%3E%3Ccircle cx=\'34\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'43\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'51\' cy=\'42\' r=\'7.4\'/%3E%3Ccircle cx=\'57\' cy=\'43.5\' r=\'5.8\'/%3E%3C/g%3E%3Ccircle cx=\'10.5\' cy=\'29\' r=\'8.2\' fill=\'url(%23w)\' stroke=\'%23c3d1e4\' stroke-width=\'.7\'/%3E%3C/svg%3E") center/contain no-repeat}',
    '.qb-u{position:relative;display:inline-block;font-size:1.55em;line-height:.8;margin-right:.03em}',
    '.qb-u::before{content:"";position:absolute;z-index:2;pointer-events:none;width:1em;height:.84em;left:-.14em;top:-.78em;transform:rotate(-18deg);transform-origin:50% 90%;filter:drop-shadow(0 1.5px 1.5px rgba(0,0,0,.35));background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 54\'%3E%3Cdefs%3E%3ClinearGradient id=\'r\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%23ff5a52\'/%3E%3Cstop offset=\'.55\' stop-color=\'%23e3202a\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a80d1c\'/%3E%3C/linearGradient%3E%3CradialGradient id=\'w\' cx=\'.38\' cy=\'.32\' r=\'.75\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.65\' stop-color=\'%23f4f8fd\'/%3E%3Cstop offset=\'1\' stop-color=\'%23c7d5e8\'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d=\'M17 41C18 26 25 10 39 7C50 5 58 19 59 40Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M39 7C27 3 14 8 9 21L12 30C17 20 25 17 34 20C37 14 39 10 39 7Z\' fill=\'url(%23r)\'/%3E%3Cpath d=\'M34 20C37 15 40 12 45 11C40 14 37 19 35 25Z\' fill=\'%238f0a17\' opacity=\'.55\'/%3E%3Cpath d=\'M24 33C26 23 31 15 39 11\' fill=\'none\' stroke=\'%23ff9a92\' stroke-width=\'2.2\' stroke-linecap=\'round\' opacity=\'.75\'/%3E%3Cg fill=\'url(%23w)\'%3E%3Ccircle cx=\'17\' cy=\'43\' r=\'7\'/%3E%3Ccircle cx=\'25\' cy=\'42\' r=\'7.6\'/%3E%3Ccircle cx=\'34\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'43\' cy=\'41.5\' r=\'7.8\'/%3E%3Ccircle cx=\'51\' cy=\'42\' r=\'7.4\'/%3E%3Ccircle cx=\'57\' cy=\'43.5\' r=\'5.8\'/%3E%3C/g%3E%3Ccircle cx=\'10.5\' cy=\'29\' r=\'8.2\' fill=\'url(%23w)\' stroke=\'%23c3d1e4\' stroke-width=\'.7\'/%3E%3C/svg%3E") center/contain no-repeat}',
    '#qb-side{display:none}',
    '@media (min-width:1320px){#qb-side{display:block;position:absolute;left:calc(50% + 435px);top:190px;width:190px;pointer-events:none;line-height:0;z-index:1}#qb-scene{display:none}}',
    'body.exam-active-mode #qb-snow,body.exam-active-mode #qb-scene,body.exam-active-mode #qb-side{display:none}'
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
  // Pastki qismdagi «Umrbek» ismining «U» harfi katta va qalpoq kiygan
  var fn = d.querySelector('.f-name');
  if (fn && fn.firstChild && fn.firstChild.nodeType === 3 && /^U/.test(fn.firstChild.nodeValue)) {
    var t = fn.firstChild.nodeValue, u = d.createElement('span');
    u.className = 'qb-u'; u.textContent = 'U';
    fn.firstChild.nodeValue = t.slice(1); fn.insertBefore(u, fn.firstChild);
  }
})();
