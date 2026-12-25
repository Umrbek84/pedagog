/* Case-asosidagi baholash (5- va 6-mashg'ulot; 6-maşğulot Ona tili: cases_ona_s6.js; Boşlanğiç taʼlim: cases_bosh_s6.js; amaliy fanlar: cases_texnologiya_s6.js, cases_tasviriy_s6.js, cases_musiqa_s6.js; 5-mashg'ulot: amaliy fanlar, Ona tili, Boshlang'ich ta'lim va Rus tili). Ma'lumot: cases_amaliy_s5.js, cases_ona_s5.js, cases_bosh_s5.js, cases_rus_s5.js (window.CASE_BANK) */
(function () {
  'use strict';
  var SESSION = 5;
  // fan bo'yicha case-mashg'ulot raqami (ko'rsatilmagan fanlar: SESSION)
  var SESSION_BY = { 'Tarix': 6, 'Huquq': 6, 'Tarbiya': 6, 'Biologiya': 6, 'Kimyo': 6, 'Fizika': 6, 'Geografiya': 6, 'Iqtisodiy bilim asoslari': 6, 'Tadbirkorlik asoslari': 6, 'Matematika': 6, 'Informatika': 6, 'English': 6, 'Nemis tili': 6, 'Fransuz tili': 6, 'Texnologiya': 6, "Tasviriy san'at": 6, 'Musiqa': 6, 'Ona tili': 6, "Boshlang'ich ta'lim": 6, 'Rus tili': 6 };
  // Asosiy maşğulotdan boşqa maşğulotlar: bank "Fan#sN" (5-maşğulot "Fan#s5", 7-maşğulot "Tarix#s7"), havza HYBRID_POOL["Fan#sN"], fan savollari soni HYBRID["Fan#sN"]
  function sessionFor(canon) { return SESSION_BY[canon] || SESSION; }
  var TIME_LIMIT_MIN = 75;
  var RUBRIC_KEYS = { loyiha: 1, xavfsizlik: 1, fikr: 1, farq: 1, kelajak: 1 };

  function canonSubject(s) {
    var k = String(s || '').toLowerCase().replace(/[ʻʼ‘’`´']/g, '');
    if (k.indexOf('texnolog') >= 0) return 'Texnologiya';
    if (k.indexOf('tasviriy') >= 0 || k.indexOf('chizmachil') >= 0) return "Tasviriy san'at";
    if (k.indexOf('musiqa') >= 0) return 'Musiqa';
    if (k.indexOf('boshlang') >= 0) return "Boshlang'ich ta'lim";
    if (k === 'tarix' || k.indexOf('tarix') === 0 || k.indexOf("ozbekiston tarixi") >= 0) return 'Tarix';
    if (k.indexOf('huquq') >= 0) return 'Huquq';
    if (k.indexOf('tarbiya') >= 0) return 'Tarbiya';
    if (k.indexOf('biolog') >= 0) return 'Biologiya';
    if (k.indexOf('kimyo') >= 0) return 'Kimyo';
    if (k.indexOf('fizika') >= 0) return 'Fizika';
    if (k.indexOf('geograf') >= 0) return 'Geografiya';
    if (k.indexOf('iqtisod') >= 0) return 'Iqtisodiy bilim asoslari';
    if (k.indexOf('tadbirkor') >= 0) return 'Tadbirkorlik asoslari';
    if (k.indexOf('matemat') >= 0 || k.indexOf('algebra') >= 0 || k.indexOf('geometr') >= 0) return 'Matematika';
    if (k.indexOf('informat') >= 0) return 'Informatika';
    if (k.indexOf('english') >= 0 || k.indexOf('ingliz') >= 0) return 'English';
    if (k.indexOf('nemis') >= 0 || k.indexOf('deutsch') >= 0) return 'Nemis tili';
    if (k.indexOf('fransuz') >= 0) return 'Fransuz tili';
    if (k.indexOf('rus tili') >= 0 || (k.indexOf('rus') >= 0 && k.indexOf('adabiyot') >= 0)) return 'Rus tili';
    if (k.indexOf('ona tili') >= 0 || (k.indexOf('adabiyot') >= 0 && k.indexOf('rus') < 0 && k.indexOf('ingliz') < 0 && k.indexOf('nemis') < 0 && k.indexOf('fransuz') < 0)) return 'Ona tili';
    return null;
  }
  function bank() { return window.CASE_BANK || null; }
  // Ona tili va Boshlang'ich ta'lim: interfeys yozuvlari yangi yozuvda (ö ş ç ğ); boşqa fanlarda özgarmaydi
  // Xorijiy nomlar (yangi_yozuv.js dagi KEEP kabi) ögirilmaydi
  var YY_KEEP = /\b(English|Chrome|WhatsApp|ChatGPT|GitHub|Flash|Dashboard)\b/i;
  function yy(s) {
    return String(s == null ? '' : s).split(YY_KEEP).map(function (p, i) { return i % 2 ? p : yyPart(p); }).join('');
  }
  function yyPart(s) {
    return String(s == null ? '' : s)
      .replace(/([oO])[ʻ‘’`']/g, function (m, a) { return a === 'o' ? 'ö' : 'Ö'; })
      .replace(/g[ʻ‘’`']/g, 'ğ').replace(/G[ʻ‘’`']/g, 'Ğ')
      .replace(/SH/g, 'Ş').replace(/Sh/g, 'Ş').replace(/sh/g, 'ş')
      .replace(/CH/g, 'Ç').replace(/Ch/g, 'Ç').replace(/ch/g, 'ç')
      .replace(/([A-Za-zÖöŞşÇçĞğ])['’](?=[A-Za-z])/g, '$1ʼ');
  }
  // Yangi fanlar (Matematika, Informatika, xorijiy tillar): bank matni tayyor holda, vaziyat matni özgartirilmaydi
  function RAWC(q) { return !!q && /^(mat|inf|eng|deu|fra|tex6|tas6|mus6|ona6|bsh6|rus6|tar7|huq7|trb7|bio7|kim7|fiz7|geo7|iqt7|tad7|ona7|mat7|inf7|eng7|deu7|fra7|tex7|tas7|mus7|tar8|huq8|trb8|rus7|bio8|kim8|fiz8|geo8|iqt8|tad8|bsh7|ona8|mat8|inf8|eng8|deu8|fra8|tex8|tas8|mus8|tar9|huq9|trb9|rus8|bio9|kim9|fiz9|geo9|iqt9|tad9|bsh8|ona9|mat9|inf9|eng9|deu9|fra9|tex9|tas9|mus9|tar10|huq10|trb10|bio10|kim10|fiz10|geo10|iqt10|tad10|rus9|bsh9|ona10|mat10|inf10|eng10|deu10|fra10|tex10|tas10|tar11|huq11|trb11|bio11|kim11|fiz11|geo11|iqt11|tad11|rus10|bsh10|ona11|mat11|inf11|eng11|deu11|fra11|tex11|tas11|rus11|bsh11|bio12|kim12|fiz12|geo12|iqt12|tad12|tar12|huq12|trb12|ona12|bsh12|mat12|inf12|eng12|deu12|fra12|tex12|tas12|rus12)-/.test(String(q.caseId || '')); }
  function FLANG(q) { var m = /^(eng|deu|fra)(?:[789]|1\d)?-/.exec(String((q && q.caseId) || '')); return m ? ({ eng: 'ingliz', deu: 'nemis', fra: 'fransuz' })[m[1]] : ''; }
  function isOna(q) { return !!q && /^(ona|bsh|tar|huq|trb|bio|kim|fiz|geo|iqt|tad|mat|inf|eng|deu|fra|tex6|tas6|mus6|ona6|bsh6|rus6|tar7|huq7|trb7|bio7|kim7|fiz7|geo7|iqt7|tad7|ona7|mat7|inf7|eng7|deu7|fra7|tex7|tas7|mus7|tar8|huq8|trb8|rus7|bio8|kim8|fiz8|geo8|iqt8|tad8|bsh7|ona8|mat8|inf8|eng8|deu8|fra8|tex8|tas8|mus8|tar9|huq9|trb9|rus8|bio9|kim9|fiz9|geo9|iqt9|tad9|bsh8|ona9|mat9|inf9|eng9|deu9|fra9|tex9|tas9|mus9|tar10|huq10|trb10|bio10|kim10|fiz10|geo10|iqt10|tad10|rus9|bsh9|ona10|mat10|inf10|eng10|deu10|fra10|tex10|tas10|tar11|huq11|trb11|bio11|kim11|fiz11|geo11|iqt11|tad11|rus10|bsh10|ona11|mat11|inf11|eng11|deu11|fra11|tex11|tas11|rus11|bsh11|bio12|kim12|fiz12|geo12|iqt12|tad12|tar12|huq12|trb12|ona12|bsh12|mat12|inf12|eng12|deu12|fra12|tex12|tas12|rus12)-/.test(String(q.caseId || '')); }
  function yyTree(root) {
    if (!root || !document.createTreeWalker) return;
    var tw = document.createTreeWalker(root, 4, null), n, list = [];
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentNode;
      if (p && p.closest && p.closest('[data-raw],textarea')) return;
      t.nodeValue = yy(t.nodeValue);
    });
  }
  // Aralash format: bazadagi fan savollari (milliy sertifikat uslubi) + pedagogik mahorat topshiriqlari
  var HYBRID = { 'Ona tili': 15, "Boshlang'ich ta'lim": 15, 'Rus tili': 15, 'Tarix': 15, 'Huquq': 15, 'Tarbiya': 15, 'Biologiya': 15, 'Kimyo': 15, 'Fizika': 15, 'Geografiya': 15, 'Iqtisodiy bilim asoslari': 15, 'Tadbirkorlik asoslari': 15, 'Matematika': 15, 'Informatika': 15, 'English': 15, 'Nemis tili': 15, 'Fransuz tili': 15, 'Texnologiya': 15, "Tasviriy san'at": 15, 'Musiqa': 15,
    'Tarix#s7': 15, 'Huquq#s7': 15, 'Tarbiya#s7': 15, 'Biologiya#s7': 15, 'Kimyo#s7': 15, 'Fizika#s7': 15, 'Geografiya#s7': 15, 'Iqtisodiy bilim asoslari#s7': 15, 'Tadbirkorlik asoslari#s7': 15,
    'Ona tili#s7': 15, 'Matematika#s7': 15, 'Informatika#s7': 15, 'English#s7': 15, 'Nemis tili#s7': 15, 'Fransuz tili#s7': 15, 'Texnologiya#s7': 15, "Tasviriy san'at#s7": 15, 'Musiqa#s7': 15,
    'Tarix#s8': 15, 'Huquq#s8': 15, 'Tarbiya#s8': 15, 'Biologiya#s8': 15, 'Kimyo#s8': 15, 'Fizika#s8': 15, 'Geografiya#s8': 15, 'Iqtisodiy bilim asoslari#s8': 15, 'Tadbirkorlik asoslari#s8': 15, 'Rus tili#s7': 15, "Boshlang'ich ta'lim#s7": 15,
    'Ona tili#s8': 15, 'Matematika#s8': 15, 'Informatika#s8': 15, 'English#s8': 15, 'Nemis tili#s8': 15, 'Fransuz tili#s8': 15, 'Texnologiya#s8': 15, "Tasviriy san'at#s8": 15, 'Musiqa#s8': 15,
    "Tarix#s9": 15, "Huquq#s9": 15, "Tarbiya#s9": 15, "Biologiya#s9": 15, "Kimyo#s9": 15, "Fizika#s9": 15, "Geografiya#s9": 15, "Iqtisodiy bilim asoslari#s9": 15, "Tadbirkorlik asoslari#s9": 15, "Rus tili#s8": 15, "Boshlang'ich ta'lim#s8": 15,
    "Ona tili#s9": 15, "Matematika#s9": 15, "Informatika#s9": 15, "English#s9": 15, "Nemis tili#s9": 15, "Fransuz tili#s9": 15, "Texnologiya#s9": 15, "Tasviriy san'at#s9": 15, "Musiqa#s9": 15,
    "Tarix#s10": 15, "Huquq#s10": 15, "Tarbiya#s10": 15, "Biologiya#s10": 15, "Kimyo#s10": 15, "Fizika#s10": 15, "Geografiya#s10": 15, "Iqtisodiy bilim asoslari#s10": 15, "Tadbirkorlik asoslari#s10": 15, "Rus tili#s9": 15, "Boshlang'ich ta'lim#s9": 15,
    "Ona tili#s10": 15, "Matematika#s10": 15, "Informatika#s10": 15, "English#s10": 15, "Nemis tili#s10": 15, "Fransuz tili#s10": 15, "Texnologiya#s10": 15, "Tasviriy san'at#s10": 15,
    "Tarix#s11": 15, "Huquq#s11": 15, "Tarbiya#s11": 15, "Biologiya#s11": 15, "Kimyo#s11": 15, "Fizika#s11": 15, "Geografiya#s11": 15, "Iqtisodiy bilim asoslari#s11": 15, "Tadbirkorlik asoslari#s11": 15, "Rus tili#s10": 15, "Boshlang'ich ta'lim#s10": 15,
    "Ona tili#s11": 15, "Matematika#s11": 15, "Informatika#s11": 15, "English#s11": 15, "Nemis tili#s11": 15, "Fransuz tili#s11": 15, "Texnologiya#s11": 15, "Tasviriy san'at#s11": 15,
    "Rus tili#s11": 15, "Boshlang'ich ta'lim#s11": 15, "Biologiya#s12": 15, "Kimyo#s12": 15, "Fizika#s12": 15, "Geografiya#s12": 15, "Iqtisodiy bilim asoslari#s12": 15, "Tadbirkorlik asoslari#s12": 15, "Tarix#s12": 15, "Huquq#s12": 15, "Tarbiya#s12": 15,
    "Ona tili#s12": 15, "Matematika#s12": 15, "Informatika#s12": 15, "English#s12": 15, "Nemis tili#s12": 15, "Fransuz tili#s12": 15, "Texnologiya#s12": 15, "Tasviriy san'at#s12": 15, "Boshlang'ich ta'lim#s12": 15, "Rus tili#s12": 15 };
  // Aralash formatdagi fan savollari havzasi: null = shu fan va maşğulotning barça savollari (Rus tili 5-maşğulot: 26 ta töliq tekşirilgan toza OK savol)
  var HYBRID_POOL = {
    'Rus tili#s5': {
      'rus-28-s5':1,'rus-31-s5':1,'rus-32-s5':1,'rus-33-s5':1,'bmba-rus-14-s5':1,'rus-34-s5':1,'rus-35-s5':1,'rus-36-s5':1,'rus-38-s5':1,'rus-39-s5':1,
      'tm-rus-5-1':1,'tm-rus-5-2':1,'tm-rus-5-3':1,'tm-rus-5-4':1,'tm-rus-5-5':1,'tm-rus-5-6':1,'tm-rus-5-7':1,'tm-rus-5-8':1,'tm-rus-5-9':1,'tm-rus-5-11':1,'tm-rus-5-14':1,
      'bmba-rus-1-s5':1,'bmba-rus-2-s5':1,'bmba-rus-5-s5':1,'bmba-rus-8-s5':1,'bmba-rus-9-s5':1,'bmba-rus-10-s5':1,'bmba-rus-11-s5':1,'bmba-rus-13-s5':1,'bmba-rus-15-s5':1
    },
    'Tarix#s7': ['auth-tar-m7-1-s7','auth-tar-m7-2-s7','auth-tar-m7-3-s7','auth-tar-m7-4-s7','auth-tar-m7-5-s7','auth-tar-d7-1-s7','auth-tar-d7-2-s7','auth-tar-d7-5-s7','auth-tar-d7-8-s7','auth-tar-d7-9-s7','auth-tar-d7-10-s7','auth-tar-d7-11-s7','auth-tar-d7-12-s7','tmk-tar-461-s7','tmk-tar-465-s7','tmk-tar-466-s7','tmk-tar-468-s7','tmk-tar-470-s7','tmk-tar-474-s7','tmk-tar-479-s7','tmk-tar-480-s7','tmk-tar-481-s7','tmk-tar-482-s7','tmk-tar-485-s7','tmk-tar-489-s7','tmk-tar-490-s7','tmk-tar-493-s7'],
    'Huquq#s7': ['auth-huq-m7-1-s7','auth-huq-m7-2-s7','auth-huq-m7-3-s7','auth-huq-m7-4-s7','auth-huq-m7-5-s7','auth-huq-d7-1-s7','auth-huq-d7-4-s7','auth-huq-d7-5-s7','auth-huq-d7-6-s7','auth-huq-d7-7-s7','auth-huq-d7-10-s7','auth-huq-d7-11-s7','auth-huq-d7-12-s7','auth-huq-d7-14-s7','auth-huq-d7-15-s7','tmk-huq-226299-s7','tmk-huq-226303-s7','tmk-huq-226305-s7','tmk-huq-226306-s7','tmk-huq-226307-s7','tmk-huq-226308-s7','tmk-huq-226310-s7','tmk-huq-226311-s7','tmk-huq-226312-s7','tmk-huq-226313-s7','tmk-huq-226317-s7','tmk-huq-226318-s7','tmk-huq-226319-s7','tmk-huq-226322-s7','tmk-huq-226323-s7','tmk-huq-226324-s7','tmk-huq-226327-s7','tmk-huq-226329-s7','tmk-huq-226330-s7'],
    'Tarbiya#s7': ['auth-tarb-m7-1-s7','auth-tarb-m7-2-s7','auth-tarb-m7-3-s7','auth-tarb-m7-4-s7','auth-tarb-m7-5-s7','auth-tarb-d7-2-s7','auth-tarb-d7-3-s7','auth-tarb-d7-6-s7','auth-tarb-d7-7-s7','auth-tarb-d7-8-s7','auth-tarb-d7-9-s7','auth-tarb-d7-10-s7','auth-tarb-d7-12-s7','auth-tarb-d7-13-s7','auth-tarb-d7-14-s7','auth-tarb-d7-15-s7','auth-tarb-d7-16-s7','auth-tarb-d7-17-s7','trb7-y1-s7','trb7-y2-s7','trb7-y3-s7','trb7-y4-s7'],
    'Iqtisodiy bilim asoslari#s7': ['auth-iqt-m7-1-s7','auth-iqt-m7-2-s7','auth-iqt-m7-3-s7','auth-iqt-m7-4-s7','auth-iqt-m7-5-s7','auth-iqt-d7-3-s7','auth-iqt-d7-4-s7','auth-iqt-d7-5-s7','auth-iqt-d7-6-s7','auth-iqt-d7-7-s7','auth-iqt-d7-8-s7','auth-iqt-d7-9-s7','auth-iqt-d7-10-s7','auth-iqt-d7-12-s7','auth-iqt-d7-13-s7','auth-iqt-d7-16-s7','auth-iqt-d7-18-s7','auth-iqt-d7-19-s7','auth-iqt-d7-20-s7','iqt7-y1-s7','iqt7-y2-s7','iqt7-y3-s7','iqt7-y4-s7'],
    'Tadbirkorlik asoslari#s7': ['auth-tad-m7-1-s7','auth-tad-m7-2-s7','auth-tad-m7-3-s7','auth-tad-m7-4-s7','auth-tad-m7-5-s7','auth-tad-d7-1-s7','auth-tad-d7-2-s7','auth-tad-d7-3-s7','auth-tad-d7-4-s7','auth-tad-d7-5-s7','auth-tad-d7-6-s7','auth-tad-d7-7-s7','auth-tad-d7-8-s7','auth-tad-d7-9-s7','auth-tad-d7-11-s7','auth-tad-d7-12-s7','auth-tad-d7-13-s7','auth-tad-d7-14-s7','auth-tad-d7-15-s7','auth-tad-d7-16-s7','auth-tad-d7-17-s7','auth-tad-d7-18-s7','auth-tad-d7-19-s7','tad7-y1-s7','tad7-y2-s7','tad7-y3-s7','tad7-y4-s7','tad7-y5-s7','tad7-y6-s7'],
    'Geografiya#s7': ['auth-geo-m7-1-s7','auth-geo-m7-2-s7','auth-geo-m7-3-s7','auth-geo-m7-4-s7','auth-geo-m7-5-s7','auth-geo-d7-1-s7','auth-geo-d7-4-s7','auth-geo-d7-9-s7','auth-geo-d7-10-s7','auth-geo-d7-12-s7','auth-geo-d7-13-s7','auth-geo-d7-14-s7','tmk-geo-3330-s7','tmk-geo-3333-s7','tmk-geo-3334-s7','tmk-geo-3336-s7','tmk-geo-3338-s7','tmk-geo-3340-s7','tmk-geo-3343-s7','tmk-geo-3344-s7','tmk-geo-3347-s7','tmk-geo-3348-s7','tmk-geo-3351-s7','tmk-geo-3352-s7','tmk-geo-3354-s7','tmk-geo-3355-s7','tmk-geo-3356-s7','tmk-geo-3357-s7','tmk-geo-3360-s7','tmk-geo-3364-s7','geo7-y1-s7','geo7-y2-s7','geo7-y3-s7'],
    'Biologiya#s7': ['auth-bio-m7-1-s7','auth-bio-m7-2-s7','auth-bio-m7-3-s7','auth-bio-m7-4-s7','auth-bio-m7-5-s7','auth-bio-d7-1-s7','auth-bio-d7-2-s7','auth-bio-d7-3-s7','auth-bio-d7-4-s7','auth-bio-d7-5-s7','auth-bio-d7-6-s7','auth-bio-d7-7-s7','auth-bio-d7-8-s7','auth-bio-d7-9-s7','auth-bio-d7-10-s7','auth-bio-d7-11-s7','auth-bio-d7-12-s7','auth-bio-d7-13-s7','auth-bio-d7-14-s7','auth-bio-d7-15-s7','tmk-bio-304-s7','tmk-bio-306-s7','tmk-bio-307-s7','tmk-bio-310-s7','auth-bio-x-3-s7','auth-bio-x-1-s7','tmk-bio-319-s7','tmk-bio-323-s7','auth-bio-x-4-s7'],
    'Kimyo#s7': ['auth-kim-m7-1-s7','auth-kim-m7-2-s7','auth-kim-m7-3-s7','auth-kim-m7-4-s7','auth-kim-m7-5-s7','auth-kim-d7-1-s7','auth-kim-d7-2-s7','auth-kim-d7-3-s7','auth-kim-d7-4-s7','auth-kim-d7-7-s7','auth-kim-d7-8-s7','auth-kim-d7-9-s7','auth-kim-d7-10-s7','auth-kim-d7-11-s7','auth-kim-d7-12-s7','auth-kim-d7-14-s7','tmk-kim-200638-s7','tmk-kim-200639-s7','tmk-kim-200640-s7','tmk-kim-200645-s7','tmk-kim-200647-s7','tmk-kim-200648-s7','tmk-kim-200649-s7','tmk-kim-200652-s7','tmk-kim-200653-s7','tmk-kim-200654-s7','tmk-kim-200655-s7','tmk-kim-200656-s7','tmk-kim-200658-s7','tmk-kim-200659-s7','tmk-kim-200661-s7','tmk-kim-200663-s7','tmk-kim-200664-s7'],
    'Fizika#s7': ['auth-fiz-m7-1-s7','auth-fiz-m7-2-s7','auth-fiz-m7-3-s7','auth-fiz-m7-4-s7','auth-fiz-m7-5-s7','auth-fiz-d7-1-s7','auth-fiz-d7-2-s7','auth-fiz-d7-3-s7','auth-fiz-d7-4-s7','auth-fiz-d7-5-s7','auth-fiz-d7-6-s7','auth-fiz-d7-7-s7','auth-fiz-d7-8-s7','auth-fiz-d7-9-s7','auth-fiz-d7-10-s7','auth-fiz-d7-11-s7','auth-fiz-d7-12-s7','auth-fiz-d7-13-s7','auth-fiz-d7-14-s7','auth-fiz-d7-15-s7','tmk-fiz-158-s7','tmk-fiz-167-s7','tmk-fiz-174-s7','tmk-fiz-175-s7','tmk-fiz-177-s7','tmk-fiz-179-s7','tmk-fiz-181-s7','tmk-fiz-182-s7','tmk-fiz-183-s7','tmk-fiz-186-s7','fiz7-y1-s7','fiz7-y2-s7','fiz7-y3-s7','fiz7-y4-s7','fiz7-y5-s7','fiz7-y6-s7'],
    'Rus tili': ['rus-48-s6','rus-49-s6','rus-50-s6','rus-51-s6','rus-52-s6','rus-53-s6','rus-54-s6','rus-55-s6','rus-56-s6','rus-57-s6','rus-58-s6','rus-59-s6','rus-60-s6','rus-krs-11-s6','rus-krs-12-s6','rus-krs-13-s6','rus-krs-14-s6','rus-krs-15-s6','bmba-rus-1-s6','bmba-rus-2-s6','bmba-rus-5-s6','bmba-rus-8-s6','bmba-rus-9-s6','bmba-rus-10-s6','bmba-rus-11-s6','bmba-rus-13-s6','bmba-rus-14-s6','bmba-rus-15-s6','rus6-y1-s6','rus6-y2-s6','rus6-y3-s6','rus6-y4-s6','rus6-y5-s6'],
    'Tarix': {'tar-41-s6':1,'tar-42-s6':1,'tar-43-s6':1,'tar-44-s6':1,'tar-45-s6':1,'tar-46-s6':1,'tar-47-s6':1,'tar-48-s6':1,'tar-49-s6':1,'tar-50-s6':1,'tar-52-s6':1,'tar-53-s6':1,'tar-54-s6':1,'tar-55-s6':1,'tar-56-s6':1,'tar-57-s6':1,'tar-58-s6':1,'tar-59-s6':1,'tar-60-s6':1,'tar-krs-11-s6':1,'tar-krs-12-s6':1,'tar-krs-13-s6':1,'tar-krs-14-s6':1,'tar-krs-15-s6':1,'tm-tar-6-3':1,'tm-tar-6-8':1,'tm-tar-6-10':1,'tm-tar-6-12':1,'tm-tar-6-13':1,'tm-tar-6-14':1,'bmba-tar-10-s6':1,'bmba-tar-21-s6':1,'bmba-tar-28-s6':1,'vz-tar-3-s6':1,'vz-tar-5-s6':1,'vz-tar-7-s6':1,'vz-tar-9-s6':1,'vz-tar-13-s6':1,'vz-tar-15-s6':1,'vz-tar-17-s6':1,'vz-tar-19-s6':1,'vz-tar-22-s6':1,'vz-tar-25-s6':1,'vz-tar-29-s6':1,'vz-tar-31-s6':1},
    'Huquq': {'huq-41-s6':1,'huq-42-s6':1,'huq-43-s6':1,'huq-45-s6':1,'huq-46-s6':1,'huq-49-s6':1,'huq-50-s6':1,'huq-51-s6':1,'huq-52-s6':1,'huq-53-s6':1,'huq-54-s6':1,'huq-55-s6':1,'huq-56-s6':1,'huq-57-s6':1,'huq-58-s6':1,'huq-59-s6':1,'huq-krs-11-s6':1,'huq-krs-12-s6':1,'huq-krs-13-s6':1,'huq-krs-14-s6':1,'huq-krs-15-s6':1,'tm-huq-6-2':1,'tm-huq-6-3':1,'tm-huq-6-4':1,'tm-huq-6-6':1,'tm-huq-6-8':1,'tm-huq-6-11':1,'tm-huq-6-13':1,'tm-huq-6-15':1,'vz-huq-2-s6':1,'vz-huq-4-s6':1,'vz-huq-6-s6':1,'vz-huq-8-s6':1,'vz-huq-10-s6':1,'vz-huq-12-s6':1,'vz-huq-14-s6':1,'vz-huq-16-s6':1,'vz-huq-18-s6':1,'vz-huq-20-s6':1,'vz-huq-22-s6':1,'vz-huq-25-s6':1,'vz-huq-27-s6':1,'vz-huq-29-s6':1,'vz-huq-32-s6':1,'vz-huq-34-s6':1},
    'Tarbiya': {'tarb-2-s6':1,'tarb-3-s6':1,'tarb-4-s6':1,'tarb-5-s6':1,'tarb-6-s6':1,'tarb-7-s6':1,'tarb-8-s6':1,'tarb-9-s6':1,'tarb-10-s6':1,'tarb-11-s6':1,'tarb-13-s6':1,'tarb-14-s6':1,'tarb-16-s6':1,'tarb-17-s6':1,'tarb-18-s6':1,'tarb-19-s6':1,'tarb-20-s6':1,'tarb-24-s6':1,'tarb-26-s6':1,'tarb-27-s6':1,'tarb-28-s6':1,'tarb-29-s6':1,'tarb-30-s6':1,'tarb-31-s6':1,'tarb-32-s6':1,'tarb-33-s6':1,'tarb-34-s6':1,'tarb-35-s6':1},
    'Biologiya': {'bio-43-s6':1,'bio-47-s6':1,'bio-48-s6':1,'bio-59-s6':1,'tm-bio-6-1':1,'tm-bio-6-5':1,'tm-bio-6-10':1,'tm-bio-6-13':1,'tm-bio-6-14':1,'tm-bio-6-15':1,'vz-bio-2-s6':1,'vz-bio-4-s6':1,'vz-bio-6-s6':1,'vz-bio-8-s6':1,'vz-bio-10-s6':1,'vz-bio-12-s6':1,'vz-bio-14-s6':1,'vz-bio-16-s6':1,'vz-bio-18-s6':1,'vz-bio-20-s6':1,'vz-bio-23-s6':1,'vz-bio-25-s6':1,'vz-bio-27-s6':1,'vz-bio-29-s6':1,'vz-bio-32-s6':1,'bio-41-s6':1,'bio-42-s6':1,'bio-44-s6':1,'bio-45-s6':1,'bio-46-s6':1,'bio-49-s6':1,'bio-50-s6':1,'bio-51-s6':1,'bio-52-s6':1,'bio-53-s6':1},
    'Kimyo': {'kim-41-s6':1,'kim-42-s6':1,'kim-43-s6':1,'kim-44-s6':1,'kim-46-s6':1,'kim-47-s6':1,'kim-48-s6':1,'kim-51-s6':1,'kim-53-s6':1,'kim-55-s6':1,'tm-kim-6-3':1,'tm-kim-6-4':1,'tm-kim-6-5':1,'tm-kim-6-14':1,'add-kim-6-1':1,'add-kim-6-2':1,'add-kim-6-3':1,'add-kim-6-4':1,'auth-kim-1-s6':1,'auth-kim-2-s6':1,'auth-kim-3-s6':1,'auth-kim-4-s6':1,'auth-kim-5-s6':1,'vz-kim-2-s6':1,'vz-kim-4-s6':1,'vz-kim-6-s6':1,'vz-kim-8-s6':1,'vz-kim-10-s6':1,'vz-kim-12-s6':1,'vz-kim-14-s6':1,'vz-kim-16-s6':1,'vz-kim-18-s6':1,'vz-kim-20-s6':1,'vz-kim-22-s6':1,'vz-kim-24-s6':1,'vz-kim-26-s6':1,'vz-kim-28-s6':1,'vz-kim-30-s6':1,'kim-45-s6':1,'kim-49-s6':1,'kim-50-s6':1,'kim-52-s6':1,'kim-54-s6':1,'kim-56-s6':1,'kim-57-s6':1,'kim-58-s6':1,'kim-59-s6':1,'kim-60-s6':1,'kim-krs-11-s6':1,'kim-krs-12-s6':1,'kim-krs-13-s6':1,'kim-krs-14-s6':1,'kim-krs-15-s6':1,'tm-kim-6-11':1},
    'Fizika': {'fiz-41-s6':1,'fiz-42-s6':1,'fiz-43-s6':1,'fiz-44-s6':1,'fiz-46-s6':1,'fiz-48-s6':1,'fiz-49-s6':1,'fiz-50-s6':1,'fiz-51-s6':1,'fiz-53-s6':1,'fiz-54-s6':1,'fiz-55-s6':1,'fiz-57-s6':1,'fiz-58-s6':1,'tm-fiz-6-1':1,'tm-fiz-6-2':1,'tm-fiz-6-3':1,'tm-fiz-6-4':1,'tm-fiz-6-5':1,'tm-fiz-6-8':1,'tm-fiz-6-9':1,'tm-fiz-6-10':1,'tm-fiz-6-11':1,'tm-fiz-6-12':1,'tm-fiz-6-14':1,'tm-fiz-6-15':1,'vz-fiz-2-s6':1,'vz-fiz-4-s6':1,'vz-fiz-6-s6':1,'vz-fiz-8-s6':1,'vz-fiz-10-s6':1,'vz-fiz-12-s6':1,'vz-fiz-14-s6':1,'vz-fiz-16-s6':1,'vz-fiz-18-s6':1,'vz-fiz-20-s6':1,'vz-fiz-22-s6':1,'vz-fiz-24-s6':1,'vz-fiz-26-s6':1,'vz-fiz-28-s6':1,'vz-fiz-30-s6':1,'vz-fiz-32-s6':1,'fiz-45-s6':1,'fiz-47-s6':1,'fiz-52-s6':1,'fiz-56-s6':1,'fiz-59-s6':1,'fiz-60-s6':1,'fiz-krs-11-s6':1,'fiz-krs-12-s6':1,'fiz-krs-13-s6':1,'fiz-krs-14-s6':1,'fiz-krs-15-s6':1,'tm-fiz-6-6':1,'tm-fiz-6-7':1,'tm-fiz-6-13':1},
    'Geografiya': {'geo-41-s6':1,'geo-44-s6':1,'geo-48-s6':1,'geo-52-s6':1,'geo-54-s6':1,'geo-55-s6':1,'tm-geo-6-2':1,'tm-geo-6-3':1,'tm-geo-6-10':1,'tm-geo-6-11':1,'tm-geo-6-13':1,'tm-geo-6-15':1,'bmba-geo-7-s6':1,'bmba-geo-12-s6':1,'bmba-geo-14-s6':1,'bmba-geo-18-s6':1,'bmba-geo-22-s6':1,'bmba-geo-25-s6':1,'vz-geo-3-s6':1,'vz-geo-8-s6':1,'vz-geo-10-s6':1,'vz-geo-17-s6':1,'vz-geo-21-s6':1,'vz-geo-27-s6':1,'vz-geo-30-s6':1,'vz-geo-32-s6':1,'geo-42-s6':1,'geo-43-s6':1,'geo-45-s6':1,'geo-46-s6':1,'geo-47-s6':1,'geo-49-s6':1,'geo-50-s6':1,'geo-51-s6':1,'geo-53-s6':1,'geo-56-s6':1,'geo-57-s6':1},
    'Iqtisodiy bilim asoslari': {'iqt-26-s6':1,'iqt-27-s6':1,'iqt-28-s6':1,'iqt-29-s6':1,'iqt-30-s6':1,'iqt-31-s6':1,'iqt-32-s6':1,'iqt-33-s6':1,'iqt-34-s6':1,'iqt-35-s6':1,'iqt-36-s6':1,'iqt-37-s6':1,'iqt-38-s6':1,'iqt-39-s6':1,'iqt-40-s6':1,'iqt-41-s6':1,'iqt-42-s6':1,'iqt-43-s6':1,'iqt-44-s6':1,'iqt-45-s6':1,'iqt-46-s6':1,'iqt-47-s6':1,'iqt-48-s6':1,'iqt-49-s6':1,'iqt-50-s6':1},
    'Tadbirkorlik asoslari': {'tad-26-s6':1,'tad-27-s6':1,'tad-28-s6':1,'tad-29-s6':1,'tad-30-s6':1,'tad-31-s6':1,'tad-32-s6':1,'tad-33-s6':1,'tad-34-s6':1,'tad-35-s6':1,'tad-36-s6':1,'tad-37-s6':1,'tad-38-s6':1,'tad-39-s6':1,'tad-40-s6':1,'tad-41-s6':1,'tad-42-s6':1,'tad-43-s6':1,'tad-44-s6':1,'tad-45-s6':1,'tad-46-s6':1,'tad-47-s6':1,'tad-48-s6':1,'tad-49-s6':1,'tad-50-s6':1},
    'Nemis tili': {'de-4-s6':1,'de-6-s6':1,'de-8-s6':1,'de-10-s6':1,'de-12-s6':1,'de-14-s6':1,'de-16-s6':1,'de-18-s6':1,'de-20-s6':1,'de-22-s6':1,'de-23-s6':1,'de-24-s6':1,'de-25-s6':1,'de-26-s6':1,'de-27-s6':1,'de-28-s6':1,'de-29-s6':1,'de-30-s6':1,'de-31-s6':1,'de-32-s6':1,'de-33-s6':1},
    'Fransuz tili': {'fr-4-s6':1,'fr-6-s6':1,'fr-8-s6':1,'fr-10-s6':1,'fr-12-s6':1,'fr-14-s6':1,'fr-16-s6':1,'fr-18-s6':1,'fr-20-s6':1,'fr-22-s6':1,'fr-23-s6':1,'fr-24-s6':1,'fr-25-s6':1,'fr-26-s6':1,'fr-27-s6':1,'fr-28-s6':1,'fr-29-s6':1,'fr-30-s6':1,'fr-31-s6':1,'fr-32-s6':1,'fr-33-s6':1},
    'Matematika': {'mat-41-s6':1,'mat-42-s6':1,'mat-43-s6':1,'mat-44-s6':1,'mat-45-s6':1,'mat-46-s6':1,'mat-47-s6':1,'mat-48-s6':1,'mat-49-s6':1,'mat-50-s6':1,'mat-51-s6':1,'mat-52-s6':1,'mat-53-s6':1,'mat-54-s6':1,'mat-56-s6':1,'mat-57-s6':1,'mat-58-s6':1,'mat-59-s6':1,'mat-60-s6':1,'mat-krs-11-s6':1,'mat-krs-12-s6':1,'mat-krs-13-s6':1,'mat-krs-14-s6':1,'mat-krs-15-s6':1,'tm-mat-6-1':1,'tm-mat-6-2':1,'tm-mat-6-3':1,'tm-mat-6-4':1,'tm-mat-6-5':1,'tm-mat-6-6':1,'tm-mat-6-7':1,'tm-mat-6-8':1,'tm-mat-6-9':1,'tm-mat-6-10':1,'tm-mat-6-11':1,'tm-mat-6-12':1,'tm-mat-6-13':1,'tm-mat-6-14':1,'tm-mat-6-15':1,'vz-mat-2-s6':1,'vz-mat-4-s6':1,'vz-mat-6-s6':1,'vz-mat-8-s6':1,'vz-mat-10-s6':1,'vz-mat-12-s6':1,'vz-mat-14-s6':1,'vz-mat-16-s6':1,'vz-mat-18-s6':1,'vz-mat-20-s6':1,'vz-mat-22-s6':1,'vz-mat-24-s6':1,'vz-mat-26-s6':1,'vz-mat-28-s6':1,'vz-mat-30-s6':1},
    'Informatika': {'inf-41-s6':1,'inf-42-s6':1,'inf-43-s6':1,'inf-44-s6':1,'inf-45-s6':1,'inf-46-s6':1,'inf-47-s6':1,'inf-48-s6':1,'inf-49-s6':1,'inf-51-s6':1,'inf-52-s6':1,'inf-53-s6':1,'inf-54-s6':1,'inf-55-s6':1,'inf-56-s6':1,'inf-58-s6':1,'inf-59-s6':1,'inf-60-s6':1,'inf-krs-11-s6':1,'inf-krs-12-s6':1,'inf-krs-13-s6':1,'inf-krs-14-s6':1,'inf-krs-15-s6':1,'tm-inf-6-1':1,'tm-inf-6-2':1,'tm-inf-6-3':1,'tm-inf-6-4':1,'tm-inf-6-5':1,'tm-inf-6-6':1,'tm-inf-6-7':1,'tm-inf-6-9':1,'tm-inf-6-10':1,'tm-inf-6-11':1,'tm-inf-6-12':1,'tm-inf-6-13':1,'tm-inf-6-14':1,'tm-inf-6-15':1},
    'English': {'eng-41-s6':1,'eng-42-s6':1,'eng-43-s6':1,'eng-44-s6':1,'eng-45-s6':1,'eng-46-s6':1,'eng-47-s6':1,'eng-48-s6':1,'eng-49-s6':1,'eng-50-s6':1,'eng-51-s6':1,'eng-52-s6':1,'eng-53-s6':1,'eng-54-s6':1,'eng-55-s6':1,'eng-56-s6':1,'eng-57-s6':1,'eng-58-s6':1,'eng-59-s6':1,'eng-60-s6':1,'eng-krs-11-s6':1,'eng-krs-12-s6':1,'eng-krs-13-s6':1,'eng-krs-14-s6':1,'eng-krs-15-s6':1,'tm-eng-6-1':1,'tm-eng-6-2':1,'tm-eng-6-3':1,'tm-eng-6-4':1,'tm-eng-6-5':1,'tm-eng-6-6':1,'tm-eng-6-7':1,'tm-eng-6-8':1,'tm-eng-6-9':1,'tm-eng-6-10':1,'tm-eng-6-11':1,'tm-eng-6-12':1,'tm-eng-6-15':1},
    "Texnologiya": {'tex-41-s6':1,'tex-42-s6':1,'tex-43-s6':1,'tex-44-s6':1,'tex-45-s6':1,'tex-46-s6':1,'tex-47-s6':1,'tex-48-s6':1,'tex-49-s6':1,'tex-50-s6':1,'tex-51-s6':1,'tex-52-s6':1,'tex-53-s6':1,'tex-54-s6':1,'tex-55-s6':1,'tex-56-s6':1,'tex-58-s6':1,'tex-59-s6':1,'tex-60-s6':1,'tex-krs-11-s6':1,'tex-krs-12-s6':1},
    "Tasviriy san'at": {'san-41-s6':1,'san-42-s6':1,'san-43-s6':1,'san-44-s6':1,'san-45-s6':1,'san-46-s6':1,'san-47-s6':1,'san-48-s6':1,'san-49-s6':1,'san-50-s6':1,'san-52-s6':1,'san-53-s6':1,'san-54-s6':1,'san-55-s6':1,'san-56-s6':1,'san-57-s6':1,'san-58-s6':1,'san-59-s6':1,'tas-krs-11-s6':1,'tas-krs-12-s6':1,'tas-krs-13-s6':1},
    "Boshlang'ich ta'lim": {'bt-41-s6':1,'bt-42-s6':1,'bt-43-s6':1,'bt-44-s6':1,'bt-45-s6':1,'bt-46-s6':1,'bt-47-s6':1,'bt-48-s6':1,'bt-49-s6':1,'bt-50-s6':1,'bt-51-s6':1,'bt-52-s6':1,'bt-53-s6':1,'bt-54-s6':1,'bt-55-s6':1,'bt-56-s6':1,'bt-57-s6':1,'bt-58-s6':1,'bt-59-s6':1,'bt-60-s6':1,'bt-krs-11-s6':1,'bt-krs-12-s6':1,'bt-krs-13-s6':1,'bt-krs-14-s6':1,'bt-krs-15-s6':1,'bt-y1-s6':1,'bt-y2-s6':1,'bt-y3-s6':1,'bt-y4-s6':1,'bt-y5-s6':1,'bt-y6-s6':1,'bt-y7-s6':1,'bt-y8-s6':1,'bt-y9-s6':1,'bt-y10-s6':1,'bt-y11-s6':1,'bt-y12-s6':1,'bt-y13-s6':1,'bt-y14-s6':1,'bt-y15-s6':1},
    'Ona tili': {'ot-41-s6':1,'ot-42-s6':1,'ot-43-s6':1,'ot-44-s6':1,'ot-45-s6':1,'ot-46-s6':1,'ot-47-s6':1,'ot-48-s6':1,'ot-49-s6':1,'ot-50-s6':1,'ot-51-s6':1,'ot-52-s6':1,'ot-53-s6':1,'ot-54-s6':1,'ot-55-s6':1,'ot-56-s6':1,'ot-57-s6':1,'ot-58-s6':1,'ot-59-s6':1,'ot-krs-11-s6':1,'ot-krs-12-s6':1,'ot-krs-13-s6':1,'ot-krs-14-s6':1,'ot-krs-15-s6':1,'tm-ona-6-1':1,'tm-ona-6-2':1,'tm-ona-6-4':1,'tm-ona-6-5':1,'tm-ona-6-8':1,'tm-ona-6-9':1,'tm-ona-6-10':1,'tm-ona-6-12':1,'tm-ona-6-13':1,'tm-ona-6-14':1,'tm-ona-6-15':1,'bmba-ona-9-s6':1,'bmba-ona-15-s6':1,'vz-ona-2-s6':1,'vz-ona-4-s6':1,'vz-ona-7-s6':1,'vz-ona-10-s6':1,'vz-ona-12-s6':1},
    "Musiqa": {'bmba-mus-2-s6':1,'bmba-mus-4-s6':1,'bmba-mus-6-s6':1,'bmba-mus-8-s6':1,'bmba-mus-13-s6':1,'bmba-mus-20-s6':1,'bmba-mus-22-s6':1,'bmba-mus-24-s6':1,'bmba-mus-29-s6':1,'bmba-mus-31-s6':1,'bmba-mus-33-s6':1,'bmba-mus-36-s6':1,'bmba-mus-42-s6':1,'bmba-mus-44-s6':1,'bmba-mus-46-s6':1,'bmba-mus-48-s6':1,'bmba-mus-52-s6':1,'mus6-q-1':1,'mus6-q-2':1,'mus6-q-3':1,'mus6-q-4':1,'mus6-q-5':1,'mus6-q-6':1,'mus6-q-7':1,'mus6-q-8':1},
    "Ona tili#s7": {'auth-ona-m7-1-s7':1,'auth-ona-m7-2-s7':1,'auth-ona-m7-3-s7':1,'auth-ona-m7-4-s7':1,'auth-ona-m7-5-s7':1,'auth-ona-d7-1-s7':1,'auth-ona-d7-3-s7':1,'auth-ona-d7-5-s7':1,'auth-ona-d7-9-s7':1,'auth-ona-d7-10-s7':1,'auth-ona-d7-11-s7':1,'auth-ona-d7-12-s7':1,'auth-ona-d7-13-s7':1,'tmk-ona-401-s7':1,'tmk-ona-412-s7':1,'tmk-ona-434-s7':1,'tmk-ona-441-s7':1,'tmk-ona-442-s7':1,'tmk-ona-4633-s7':1,'auth-ona-x-1-s7':1,'ona7-y1-s7':1,'ona7-y2-s7':1,'ona7-y3-s7':1,'ona7-y4-s7':1,'ona7-y5-s7':1,'ona7-y6-s7':1,'ona7-y7-s7':1,'ona7-y8-s7':1,'ona7-y9-s7':1,'ona7-y10-s7':1},
    "Matematika#s7": {'auth-mat-m7-1-s7':1,'auth-mat-m7-2-s7':1,'auth-mat-m7-3-s7':1,'auth-mat-m7-4-s7':1,'auth-mat-m7-5-s7':1,'auth-mat-d7-1-s7':1,'auth-mat-d7-2-s7':1,'auth-mat-d7-3-s7':1,'auth-mat-d7-4-s7':1,'auth-mat-d7-5-s7':1,'auth-mat-d7-6-s7':1,'auth-mat-d7-7-s7':1,'auth-mat-d7-8-s7':1,'auth-mat-d7-9-s7':1,'auth-mat-d7-10-s7':1,'auth-mat-d7-11-s7':1,'auth-mat-d7-12-s7':1,'auth-mat-d7-13-s7':1,'auth-mat-d7-14-s7':1,'auth-mat-d7-15-s7':1,'tmk-mat-200002-s7':1,'tmk-mat-200005-s7':1,'tmk-mat-200008-s7':1,'tmk-mat-200010-s7':1,'tmk-mat-200018-s7':1,'tmk-mat-200023-s7':1,'tmk-mat-200032-s7':1,'tmk-mat-200036-s7':1,'tmk-mat-200043-s7':1,'tmk-mat-200046-s7':1,'auth-mat-img-1-s7':1,'auth-mat-img-2-s7':1,'auth-mat-img-3-s7':1,'auth-mat-img-4-s7':1,'auth-mat-img-5-s7':1},
    "Informatika#s7": {'auth-inf-m7-1-s7':1,'auth-inf-m7-2-s7':1,'auth-inf-m7-3-s7':1,'auth-inf-m7-4-s7':1,'auth-inf-m7-5-s7':1,'auth-inf-d7-1-s7':1,'auth-inf-d7-2-s7':1,'auth-inf-d7-3-s7':1,'auth-inf-d7-4-s7':1,'auth-inf-d7-5-s7':1,'auth-inf-d7-6-s7':1,'auth-inf-d7-7-s7':1,'auth-inf-d7-8-s7':1,'auth-inf-d7-9-s7':1,'auth-inf-d7-10-s7':1,'auth-inf-d7-11-s7':1,'auth-inf-d7-12-s7':1,'auth-inf-d7-13-s7':1,'auth-inf-d7-14-s7':1,'auth-inf-d7-15-s7':1,'tmk-inf-3091-s7':1,'tmk-inf-3098-s7':1,'tmk-inf-3099-s7':1,'tmk-inf-3106-s7':1,'tmk-inf-3107-s7':1,'tmk-inf-3110-s7':1,'tmk-inf-3111-s7':1,'tmk-inf-3112-s7':1},
    "English#s7": {'auth-eng-m7-1-s7':1,'auth-eng-m7-2-s7':1,'auth-eng-m7-3-s7':1,'auth-eng-m7-4-s7':1,'auth-eng-m7-5-s7':1,'auth-eng-d7-1-s7':1,'auth-eng-d7-2-s7':1,'auth-eng-d7-3-s7':1,'auth-eng-d7-4-s7':1,'auth-eng-d7-5-s7':1,'auth-eng-d7-6-s7':1,'auth-eng-d7-7-s7':1,'auth-eng-d7-8-s7':1,'auth-eng-d7-9-s7':1,'auth-eng-d7-10-s7':1,'auth-eng-d7-11-s7':1,'auth-eng-d7-12-s7':1,'auth-eng-d7-13-s7':1,'auth-eng-d7-14-s7':1,'auth-eng-d7-15-s7':1,'tmk-eng-1021-s7':1,'tmk-eng-11117-s7':1,'tmk-eng-11119-s7':1,'tmk-eng-11123-s7':1,'tmk-eng-11124-s7':1,'tmk-eng-11128-s7':1},
    "Nemis tili#s7": {'auth-nem-m7-1-s7':1,'auth-nem-m7-2-s7':1,'auth-nem-m7-3-s7':1,'auth-nem-m7-4-s7':1,'auth-nem-m7-5-s7':1,'auth-nem-d7-1-s7':1,'auth-nem-d7-3-s7':1,'auth-nem-d7-4-s7':1,'auth-nem-d7-5-s7':1,'auth-nem-d7-7-s7':1,'auth-nem-d7-9-s7':1,'auth-nem-d7-11-s7':1,'auth-nem-d7-13-s7':1,'auth-nem-d7-14-s7':1,'auth-nem-d7-16-s7':1,'auth-nem-d7-17-s7':1,'auth-nem-d7-18-s7':1,'deu7-y1-s7':1,'deu7-y2-s7':1,'deu7-y3-s7':1,'deu7-y4-s7':1,'deu7-y5-s7':1,'deu7-y6-s7':1,'deu7-y7-s7':1,'deu7-y8-s7':1,'deu7-y9-s7':1,'deu7-y10-s7':1,'deu7-y11-s7':1,'deu7-y12-s7':1},
    "Fransuz tili#s7": {'auth-fra-m7-1-s7':1,'auth-fra-m7-2-s7':1,'auth-fra-m7-3-s7':1,'auth-fra-m7-4-s7':1,'auth-fra-m7-5-s7':1,'auth-fra-d7-5-s7':1,'auth-fra-d7-6-s7':1,'auth-fra-d7-8-s7':1,'auth-fra-d7-9-s7':1,'auth-fra-d7-10-s7':1,'auth-fra-d7-13-s7':1,'auth-fra-d7-14-s7':1,'auth-fra-d7-15-s7':1,'auth-fra-d7-17-s7':1,'auth-fra-d7-19-s7':1,'fra7-y1-s7':1,'fra7-y2-s7':1,'fra7-y3-s7':1,'fra7-y4-s7':1,'fra7-y5-s7':1,'fra7-y6-s7':1,'fra7-y7-s7':1,'fra7-y8-s7':1,'fra7-y9-s7':1,'fra7-y10-s7':1,'fra7-y11-s7':1,'fra7-y12-s7':1},
    "Texnologiya#s7": {'auth-tex-m7-1-s7':1,'auth-tex-m7-2-s7':1,'auth-tex-m7-3-s7':1,'auth-tex-m7-4-s7':1,'auth-tex-m7-5-s7':1,'auth-tex-d7-2-s7':1,'auth-tex-d7-3-s7':1,'auth-tex-d7-4-s7':1,'auth-tex-d7-12-s7':1,'auth-tex-d7-19-s7':1,'tex7-y1-s7':1,'tex7-y2-s7':1,'tex7-y3-s7':1,'tex7-y4-s7':1,'tex7-y5-s7':1,'tex7-y6-s7':1,'tex7-y7-s7':1,'tex7-y8-s7':1,'tex7-y9-s7':1,'tex7-y10-s7':1,'tex7-y11-s7':1,'tex7-y12-s7':1,'tex7-y13-s7':1,'tex7-y14-s7':1,'tex7-y15-s7':1,'tex7-y16-s7':1},
    "Tasviriy san'at#s7": {'auth-tas-m7-1-s7':1,'auth-tas-m7-2-s7':1,'auth-tas-m7-3-s7':1,'auth-tas-m7-4-s7':1,'auth-tas-m7-5-s7':1,'auth-tas-d7-7-s7':1,'auth-tas-d7-11-s7':1,'auth-tas-d7-12-s7':1,'auth-tas-d7-14-s7':1,'auth-tas-d7-15-s7':1,'auth-tas-d7-17-s7':1,'tas7-y1-s7':1,'tas7-y2-s7':1,'tas7-y3-s7':1,'tas7-y4-s7':1,'tas7-y5-s7':1,'tas7-y6-s7':1,'tas7-y7-s7':1,'tas7-y8-s7':1,'tas7-y9-s7':1,'tas7-y10-s7':1,'tas7-y11-s7':1,'tas7-y12-s7':1,'tas7-y13-s7':1,'tas7-y14-s7':1},
    "Musiqa#s7": {'auth-mus-m7-1-s7':1,'auth-mus-m7-2-s7':1,'auth-mus-m7-3-s7':1,'auth-mus-m7-4-s7':1,'auth-mus-m7-5-s7':1,'auth-mus-d7-2-s7':1,'auth-mus-d7-9-s7':1,'auth-mus-d7-10-s7':1,'auth-mus-d7-12-s7':1,'auth-mus-d7-13-s7':1,'auth-mus-d7-16-s7':1,'auth-mus-d7-17-s7':1,'auth-mus-d7-19-s7':1,'auth-mus-d7-20-s7':1,'mus7-y1-s7':1,'mus7-y2-s7':1,'mus7-y3-s7':1,'mus7-y4-s7':1,'mus7-y5-s7':1,'mus7-y6-s7':1,'mus7-y7-s7':1,'mus7-y8-s7':1,'mus7-y9-s7':1,'mus7-y10-s7':1,'mus7-y11-s7':1,'mus7-y12-s7':1,'mus7-y13-s7':1},
    "Tarix#s8": {'auth-tar-m8-1-s8':1,'auth-tar-m8-2-s8':1,'auth-tar-m8-3-s8':1,'auth-tar-m8-4-s8':1,'auth-tar-m8-5-s8':1,'auth-tar-d8-1-s8':1,'auth-tar-d8-4-s8':1,'auth-tar-d8-5-s8':1,'auth-tar-d8-6-s8':1,'auth-tar-d8-7-s8':1,'auth-tar-d8-8-s8':1,'auth-tar-d8-9-s8':1,'auth-tar-d8-10-s8':1,'auth-tar-d8-13-s8':1,'auth-tar-d8-14-s8':1,'auth-tar-d8-15-s8':1,'tmk-tar-495-s8':1,'tmk-tar-509-s8':1,'tmk-tar-511-s8':1,'tmk-tar-514-s8':1,'tmk-tar-518-s8':1,'tmk-tar-527-s8':1,'tmk-tar-538-s8':1,'tmk-tar-546-s8':1,'tar8-y1-s8':1},
    "Huquq#s8": {'auth-huq-m8-1-s8':1,'auth-huq-m8-2-s8':1,'auth-huq-m8-3-s8':1,'auth-huq-m8-4-s8':1,'auth-huq-m8-5-s8':1,'auth-huq-d8-1-s8':1,'auth-huq-d8-2-s8':1,'auth-huq-d8-5-s8':1,'auth-huq-d8-7-s8':1,'auth-huq-d8-8-s8':1,'auth-huq-d8-10-s8':1,'auth-huq-d8-11-s8':1,'auth-huq-d8-12-s8':1,'auth-huq-d8-13-s8':1,'auth-huq-d8-14-s8':1,'auth-huq-d8-16-s8':1,'tmk-huq-226332-s8':1,'tmk-huq-226333-s8':1,'tmk-huq-226338-s8':1,'tmk-huq-226339-s8':1,'tmk-huq-226340-s8':1,'tmk-huq-226342-s8':1,'tmk-huq-226344-s8':1,'tmk-huq-226345-s8':1,'tmk-huq-226346-s8':1,'tmk-huq-226348-s8':1,'tmk-huq-226349-s8':1,'tmk-huq-226352-s8':1,'tmk-huq-226354-s8':1,'tmk-huq-226355-s8':1,'tmk-huq-226356-s8':1},
    "Tarbiya#s8": {'auth-tarb-m8-1-s8':1,'auth-tarb-m8-2-s8':1,'auth-tarb-m8-3-s8':1,'auth-tarb-m8-4-s8':1,'auth-tarb-m8-5-s8':1,'auth-tarb-d8-1-s8':1,'auth-tarb-d8-2-s8':1,'auth-tarb-d8-3-s8':1,'auth-tarb-d8-5-s8':1,'auth-tarb-d8-6-s8':1,'auth-tarb-d8-7-s8':1,'auth-tarb-d8-8-s8':1,'auth-tarb-d8-11-s8':1,'auth-tarb-d8-12-s8':1,'auth-tarb-d8-13-s8':1,'auth-tarb-d8-14-s8':1,'auth-tarb-d8-15-s8':1,'auth-tarb-d8-17-s8':1,'auth-tarb-d8-18-s8':1,'auth-tarb-d8-19-s8':1,'auth-tarb-d8-20-s8':1,'trb8-y1-s8':1,'trb8-y2-s8':1,'trb8-y3-s8':1},
    "Biologiya#s8": {'auth-bio-m8-1-s8':1,'auth-bio-m8-2-s8':1,'auth-bio-m8-3-s8':1,'auth-bio-m8-4-s8':1,'auth-bio-m8-5-s8':1,'auth-bio-d8-2-s8':1,'auth-bio-d8-3-s8':1,'auth-bio-d8-5-s8':1,'auth-bio-d8-7-s8':1,'auth-bio-d8-11-s8':1,'auth-bio-d8-13-s8':1,'auth-bio-d8-16-s8':1,'auth-bio-d8-17-s8':1,'auth-bio-d8-18-s8':1,'auth-bio-d8-19-s8':1,'auth-bio-d8-20-s8':1,'auth-bio-d8-22-s8':1,'auth-bio-d8-24-s8':1,'auth-bio-d8-25-s8':1,'auth-bio-d8-27-s8':1,'tmk-bio-329-s8':1,'tmk-bio-332-s8':1,'tmk-bio-334-s8':1,'tmk-bio-341-s8':1,'tmk-bio-347-s8':1},
    "Kimyo#s8": {'auth-kim-m8-1-s8':1,'auth-kim-m8-2-s8':1,'auth-kim-m8-3-s8':1,'auth-kim-m8-4-s8':1,'auth-kim-m8-5-s8':1,'auth-kim-d8-1-s8':1,'auth-kim-d8-3-s8':1,'auth-kim-d8-6-s8':1,'auth-kim-d8-7-s8':1,'auth-kim-d8-8-s8':1,'auth-kim-d8-12-s8':1,'auth-kim-d8-13-s8':1,'auth-kim-d8-14-s8':1,'auth-kim-d8-16-s8':1,'tmk-kim-200673-s8':1,'tmk-kim-200674-s8':1,'tmk-kim-200680-s8':1,'tmk-kim-200681-s8':1,'tmk-kim-200684-s8':1,'tmk-kim-200688-s8':1,'tmk-kim-200689-s8':1,'tmk-kim-200690-s8':1,'tmk-kim-200692-s8':1,'tmk-kim-200693-s8':1,'tmk-kim-200696-s8':1,'tmk-kim-200697-s8':1,'tmk-kim-200699-s8':1,'tmk-kim-200701-s8':1,'tmk-kim-200702-s8':1,'tmk-kim-200703-s8':1},
    "Fizika#s8": {'auth-fiz-m8-1-s8':1,'auth-fiz-m8-2-s8':1,'auth-fiz-m8-3-s8':1,'auth-fiz-m8-4-s8':1,'auth-fiz-m8-5-s8':1,'auth-fiz-d8-2-s8':1,'auth-fiz-d8-8-s8':1,'auth-fiz-d8-9-s8':1,'auth-fiz-d8-10-s8':1,'auth-fiz-d8-11-s8':1,'auth-fiz-d8-12-s8':1,'auth-fiz-d8-14-s8':1,'tmk-fiz-190-s8':1,'tmk-fiz-200179-s8':1,'tmk-fiz-200182-s8':1,'tmk-fiz-200187-s8':1,'tmk-fiz-200188-s8':1,'tmk-fiz-200191-s8':1,'tmk-fiz-200192-s8':1,'tmk-fiz-200193-s8':1,'tmk-fiz-200199-s8':1,'tmk-fiz-200201-s8':1,'tmk-fiz-200204-s8':1,'tmk-fiz-200205-s8':1,'tmk-fiz-200208-s8':1,'tmk-fiz-200211-s8':1},
    "Geografiya#s8": {'auth-geo-m8-1-s8':1,'auth-geo-m8-2-s8':1,'auth-geo-m8-3-s8':1,'auth-geo-m8-4-s8':1,'auth-geo-m8-5-s8':1,'auth-geo-d8-2-s8':1,'auth-geo-d8-3-s8':1,'auth-geo-d8-4-s8':1,'auth-geo-d8-5-s8':1,'auth-geo-d8-6-s8':1,'auth-geo-d8-7-s8':1,'auth-geo-d8-8-s8':1,'auth-geo-d8-11-s8':1,'auth-geo-d8-13-s8':1,'auth-geo-d8-14-s8':1,'tmk-geo-3447-s8':1,'tmk-geo-3450-s8':1,'tmk-geo-3453-s8':1,'tmk-geo-3454-s8':1,'tmk-geo-3455-s8':1,'tmk-geo-3456-s8':1,'tmk-geo-3457-s8':1,'tmk-geo-3458-s8':1,'tmk-geo-3460-s8':1,'tmk-geo-3461-s8':1,'tmk-geo-3462-s8':1,'tmk-geo-3467-s8':1,'tmk-geo-3468-s8':1},
    "Iqtisodiy bilim asoslari#s8": {'auth-iqt-m8-1-s8':1,'auth-iqt-m8-2-s8':1,'auth-iqt-m8-3-s8':1,'auth-iqt-m8-4-s8':1,'auth-iqt-m8-5-s8':1,'auth-iqt-d8-1-s8':1,'auth-iqt-d8-2-s8':1,'auth-iqt-d8-3-s8':1,'auth-iqt-d8-4-s8':1,'auth-iqt-d8-5-s8':1,'auth-iqt-d8-6-s8':1,'auth-iqt-d8-7-s8':1,'auth-iqt-d8-8-s8':1,'auth-iqt-d8-9-s8':1,'auth-iqt-d8-10-s8':1,'auth-iqt-d8-11-s8':1,'auth-iqt-d8-14-s8':1,'auth-iqt-d8-15-s8':1,'auth-iqt-d8-16-s8':1,'auth-iqt-d8-18-s8':1,'auth-iqt-d8-19-s8':1,'auth-iqt-d8-20-s8':1,'iqt8-y1-s8':1},
    "Tadbirkorlik asoslari#s8": {'auth-tad-m8-1-s8':1,'auth-tad-m8-2-s8':1,'auth-tad-m8-4-s8':1,'auth-tad-m8-5-s8':1,'auth-tad-d8-1-s8':1,'auth-tad-d8-2-s8':1,'auth-tad-d8-4-s8':1,'auth-tad-d8-5-s8':1,'auth-tad-d8-6-s8':1,'auth-tad-d8-7-s8':1,'auth-tad-d8-8-s8':1,'auth-tad-d8-9-s8':1,'auth-tad-d8-10-s8':1,'auth-tad-d8-11-s8':1,'auth-tad-d8-12-s8':1,'auth-tad-d8-14-s8':1,'auth-tad-d8-18-s8':1,'auth-tad-d8-19-s8':1,'auth-tad-d8-20-s8':1,'tad8-y1-s8':1,'tad8-y2-s8':1},
    "Rus tili#s7": {'auth-rus-m7-1-s7':1,'auth-rus-m7-2-s7':1,'auth-rus-m7-3-s7':1,'auth-rus-m7-4-s7':1,'auth-rus-m7-5-s7':1,'auth-rus-d7-1-s7':1,'auth-rus-d7-2-s7':1,'auth-rus-d7-3-s7':1,'auth-rus-d7-4-s7':1,'auth-rus-d7-7-s7':1,'auth-rus-d7-9-s7':1,'auth-rus-d7-12-s7':1,'auth-rus-d7-15-s7':1,'tmk-rus-226385-s7':1,'tmk-rus-226386-s7':1,'tmk-rus-226387-s7':1,'tmk-rus-226391-s7':1,'tmk-rus-226392-s7':1,'tmk-rus-226395-s7':1,'tmk-rus-226398-s7':1,'tmk-rus-226400-s7':1,'tmk-rus-226402-s7':1,'tmk-rus-226403-s7':1,'tmk-rus-226404-s7':1,'tmk-rus-226409-s7':1,'tmk-rus-226410-s7':1,'tmk-rus-226411-s7':1,'tmk-rus-226412-s7':1},
    "Boshlang'ich ta'lim#s7": {'auth-bosh-m7-1-s7':1,'auth-bosh-m7-2-s7':1,'auth-bosh-m7-3-s7':1,'auth-bosh-m7-5-s7':1,'auth-bosh-d7-2-s7':1,'auth-bosh-d7-3-s7':1,'auth-bosh-d7-4-s7':1,'auth-bosh-d7-5-s7':1,'auth-bosh-d7-7-s7':1,'auth-bosh-d7-12-s7':1,'bsh7-y1-s7':1,'bsh7-y2-s7':1,'bsh7-y3-s7':1,'bsh7-y4-s7':1,'bsh7-y5-s7':1,'bsh7-y6-s7':1,'bsh7-y7-s7':1,'bsh7-y8-s7':1,'bsh7-y9-s7':1,'bsh7-y10-s7':1,'bsh7-y11-s7':1,'bsh7-y12-s7':1},
    "Ona tili#s8": {'auth-ona-m8-1-s8':1,'auth-ona-m8-2-s8':1,'auth-ona-m8-3-s8':1,'auth-ona-m8-4-s8':1,'auth-ona-m8-5-s8':1,'auth-ona-d8-2-s8':1,'auth-ona-d8-5-s8':1,'auth-ona-d8-8-s8':1,'auth-ona-d8-9-s8':1,'auth-ona-d8-16-s8':1,'auth-ona-d8-17-s8':1,'auth-ona-d8-18-s8':1,'auth-ona-d8-19-s8':1,'auth-ona-d8-20-s8':1,'auth-ona-d8-25-s8':1,'auth-ona-d8-28-s8':1,'auth-ona-d8-29-s8':1,'auth-ona-d8-31-s8':1,'ona8-y1-s8':1,'ona8-y2-s8':1,'ona8-y3-s8':1,'ona8-y4-s8':1,'ona8-y5-s8':1,'ona8-y6-s8':1,'ona8-y7-s8':1,'ona8-y8-s8':1,'ona8-y9-s8':1,'ona8-y10-s8':1},
    "Matematika#s8": {'auth-mat-m8-1-s8':1,'auth-mat-m8-2-s8':1,'auth-mat-m8-3-s8':1,'auth-mat-m8-4-s8':1,'auth-mat-m8-5-s8':1,'auth-mat-d8-2-s8':1,'auth-mat-d8-3-s8':1,'auth-mat-d8-5-s8':1,'auth-mat-d8-6-s8':1,'auth-mat-d8-7-s8':1,'auth-mat-d8-8-s8':1,'auth-mat-d8-10-s8':1,'auth-mat-d8-12-s8':1,'auth-mat-d8-13-s8':1,'auth-mat-d8-14-s8':1,'auth-mat-d8-15-s8':1,'tmk-mat-200082-s8':1,'tmk-mat-200093-s8':1,'tmk-mat-200103-s8':1,'tmk-mat-200112-s8':1,'tmk-mat-200113-s8':1,'mat8-y1-s8':1,'mat8-y2-s8':1,'mat8-y3-s8':1,'mat8-y4-s8':1,'mat8-y5-s8':1},
    "Informatika#s8": {'auth-inf-m8-1-s8':1,'auth-inf-m8-2-s8':1,'auth-inf-m8-3-s8':1,'auth-inf-m8-4-s8':1,'auth-inf-m8-5-s8':1,'auth-inf-d8-1-s8':1,'auth-inf-d8-2-s8':1,'auth-inf-d8-3-s8':1,'auth-inf-d8-4-s8':1,'auth-inf-d8-7-s8':1,'auth-inf-d8-9-s8':1,'auth-inf-d8-12-s8':1,'auth-inf-d8-13-s8':1,'tmk-inf-3193-s8':1,'tmk-inf-3198-s8':1,'tmk-inf-3211-s8':1,'tmk-inf-3213-s8':1,'tmk-inf-3214-s8':1,'tmk-inf-3218-s8':1,'tmk-inf-3220-s8':1,'tmk-inf-3221-s8':1,'tmk-inf-3224-s8':1,'tmk-inf-3226-s8':1,'tmk-inf-3228-s8':1},
    "English#s8": {'auth-eng-m8-1-s8':1,'auth-eng-m8-2-s8':1,'auth-eng-m8-3-s8':1,'auth-eng-m8-4-s8':1,'auth-eng-m8-5-s8':1,'auth-eng-d8-1-s8':1,'auth-eng-d8-2-s8':1,'auth-eng-d8-3-s8':1,'auth-eng-d8-4-s8':1,'auth-eng-d8-5-s8':1,'auth-eng-d8-6-s8':1,'auth-eng-d8-7-s8':1,'auth-eng-d8-9-s8':1,'auth-eng-d8-11-s8':1,'auth-eng-d8-13-s8':1,'auth-eng-d8-14-s8':1,'tmk-eng-669-s8':1,'tmk-eng-678-s8':1,'tmk-eng-680-s8':1,'tmk-eng-683-s8':1,'tmk-eng-685-s8':1,'tmk-eng-703-s8':1,'tmk-eng-704-s8':1,'tmk-eng-707-s8':1,'tmk-eng-711-s8':1,'eng8-y1-s8':1,'eng8-y2-s8':1},
    "Nemis tili#s8": {'auth-nem-m8-1-s8':1,'auth-nem-m8-2-s8':1,'auth-nem-m8-3-s8':1,'auth-nem-m8-4-s8':1,'auth-nem-m8-5-s8':1,'auth-nem-d8-1-s8':1,'auth-nem-d8-3-s8':1,'auth-nem-d8-4-s8':1,'auth-nem-d8-5-s8':1,'auth-nem-d8-7-s8':1,'auth-nem-d8-10-s8':1,'auth-nem-d8-12-s8':1,'auth-nem-d8-13-s8':1,'auth-nem-d8-15-s8':1,'auth-nem-d8-16-s8':1,'deu8-y1-s8':1,'deu8-y2-s8':1,'deu8-y3-s8':1,'deu8-y4-s8':1,'deu8-y5-s8':1,'deu8-y6-s8':1,'deu8-y7-s8':1,'deu8-y8-s8':1,'deu8-y9-s8':1},
    "Fransuz tili#s8": {'auth-fra-m8-1-s8':1,'auth-fra-m8-2-s8':1,'auth-fra-m8-3-s8':1,'auth-fra-m8-4-s8':1,'auth-fra-m8-5-s8':1,'auth-fra-d8-1-s8':1,'auth-fra-d8-3-s8':1,'auth-fra-d8-5-s8':1,'auth-fra-d8-6-s8':1,'auth-fra-d8-7-s8':1,'auth-fra-d8-9-s8':1,'auth-fra-d8-11-s8':1,'auth-fra-d8-13-s8':1,'auth-fra-d8-16-s8':1,'auth-fra-d8-17-s8':1,'fra8-y1-s8':1,'fra8-y2-s8':1,'fra8-y3-s8':1,'fra8-y4-s8':1,'fra8-y5-s8':1,'fra8-y6-s8':1,'fra8-y7-s8':1,'fra8-y8-s8':1,'fra8-y9-s8':1},
    "Texnologiya#s8": {'auth-tex-m8-1-s8':1,'auth-tex-m8-2-s8':1,'auth-tex-m8-3-s8':1,'auth-tex-m8-4-s8':1,'auth-tex-m8-5-s8':1,'auth-tex-d8-1-s8':1,'auth-tex-d8-5-s8':1,'auth-tex-d8-13-s8':1,'auth-tex-d8-15-s8':1,'tex8-y1-s8':1,'tex8-y2-s8':1,'tex8-y3-s8':1,'tex8-y4-s8':1,'tex8-y5-s8':1,'tex8-y6-s8':1,'tex8-y7-s8':1,'tex8-y8-s8':1,'tex8-y9-s8':1,'tex8-y10-s8':1,'tex8-y12-s8':1,'tex8-y13-s8':1,'auth-tex-d8-19-s8':1,'auth-tex-d8-20-s8':1},
    "Tasviriy san'at#s8": {'auth-tas-m8-1-s8':1,'auth-tas-m8-2-s8':1,'auth-tas-m8-3-s8':1,'auth-tas-m8-4-s8':1,'auth-tas-m8-5-s8':1,'auth-tas-d8-1-s8':1,'auth-tas-d8-2-s8':1,'auth-tas-d8-8-s8':1,'auth-tas-d8-10-s8':1,'tas8-y1-s8':1,'tas8-y2-s8':1,'tas8-y3-s8':1,'tas8-y4-s8':1,'tas8-y5-s8':1,'tas8-y6-s8':1,'tas8-y7-s8':1,'tas8-y8-s8':1,'tas8-y9-s8':1,'tas8-y10-s8':1,'tas8-y11-s8':1,'tas8-y12-s8':1,'tas8-y13-s8':1,'auth-tas-d8-18-s8':1,'auth-tas-d8-19-s8':1},
    "Musiqa#s8": {'auth-mus-m8-1-s8':1,'auth-mus-m8-2-s8':1,'auth-mus-m8-3-s8':1,'auth-mus-m8-4-s8':1,'auth-mus-m8-5-s8':1,'auth-mus-d8-2-s8':1,'auth-mus-d8-7-s8':1,'auth-mus-d8-16-s8':1,'mus8-y1-s8':1,'mus8-y2-s8':1,'mus8-y3-s8':1,'mus8-y4-s8':1,'mus8-y5-s8':1,'mus8-y6-s8':1,'mus8-y7-s8':1,'mus8-y8-s8':1,'mus8-y9-s8':1,'mus8-y10-s8':1,'mus8-y11-s8':1,'mus8-y12-s8':1,'mus8-y13-s8':1,'auth-mus-d8-18-s8':1},
    "Tarix#s9": {'auth-tar-m9-1-s9':1,'auth-tar-m9-2-s9':1,'auth-tar-m9-3-s9':1,'auth-tar-m9-4-s9':1,'auth-tar-m9-5-s9':1,'auth-tar-d9-2-s9':1,'auth-tar-d9-3-s9':1,'auth-tar-d9-4-s9':1,'auth-tar-d9-5-s9':1,'auth-tar-d9-6-s9':1,'auth-tar-d9-7-s9':1,'auth-tar-d9-8-s9':1,'auth-tar-d9-11-s9':1,'auth-tar-d9-12-s9':1,'auth-tar-d9-13-s9':1,'tmk-tar-554-s9':1,'tmk-tar-555-s9':1,'tmk-tar-556-s9':1,'tmk-tar-203341-s9':1,'tmk-tar-203345-s9':1,'tmk-tar-203350-s9':1,'tmk-tar-203358-s9':1,'tmk-tar-203360-s9':1,'tmk-tar-203365-s9':1,'tmk-tar-203366-s9':1},
    "Huquq#s9": {'auth-huq-m9-1-s9':1,'auth-huq-m9-2-s9':1,'auth-huq-m9-3-s9':1,'auth-huq-m9-4-s9':1,'auth-huq-m9-5-s9':1,'auth-huq-d9-1-s9':1,'auth-huq-d9-3-s9':1,'auth-huq-d9-4-s9':1,'auth-huq-d9-5-s9':1,'auth-huq-d9-8-s9':1,'auth-huq-d9-9-s9':1,'auth-huq-d9-10-s9':1,'auth-huq-d9-11-s9':1,'auth-huq-d9-12-s9':1,'auth-huq-d9-16-s9':1,'tmk-huq-226357-s9':1,'tmk-huq-226359-s9':1,'tmk-huq-226360-s9':1,'tmk-huq-226363-s9':1,'tmk-huq-226373-s9':1,'tmk-huq-226374-s9':1,'tmk-huq-226377-s9':1,'tmk-huq-226381-s9':1,'tmk-huq-226383-s9':1},
    "Tarbiya#s9": {'auth-tarb-m9-1-s9':1,'auth-tarb-m9-2-s9':1,'auth-tarb-m9-3-s9':1,'auth-tarb-m9-4-s9':1,'auth-tarb-m9-5-s9':1,'auth-tarb-d9-8-s9':1,'auth-tarb-d9-9-s9':1,'auth-tarb-d9-10-s9':1,'auth-tarb-d9-11-s9':1,'auth-tarb-d9-13-s9':1,'auth-tarb-d9-14-s9':1,'auth-tarb-d9-15-s9':1,'auth-tarb-d9-17-s9':1,'auth-tarb-d9-19-s9':1,'trb9-y1-s9':1,'trb9-y2-s9':1,'trb9-y3-s9':1,'trb9-y4-s9':1,'trb9-y5-s9':1,'trb9-y6-s9':1,'trb9-y7-s9':1,'trb9-y8-s9':1},
    "Biologiya#s9": {'auth-bio-m9-1-s9':1,'auth-bio-m9-2-s9':1,'auth-bio-m9-3-s9':1,'auth-bio-m9-4-s9':1,'auth-bio-m9-5-s9':1,'auth-bio-d9-1-s9':1,'auth-bio-d9-2-s9':1,'auth-bio-d9-3-s9':1,'auth-bio-d9-5-s9':1,'auth-bio-d9-6-s9':1,'auth-bio-d9-10-s9':1,'auth-bio-d9-11-s9':1,'auth-bio-d9-14-s9':1,'auth-bio-d9-15-s9':1,'auth-bio-d9-16-s9':1,'auth-bio-d9-17-s9':1,'auth-bio-d9-18-s9':1,'auth-bio-d9-19-s9':1,'auth-bio-d9-21-s9':1,'auth-bio-d9-22-s9':1,'auth-bio-d9-23-s9':1,'auth-bio-d9-28-s9':1,'auth-bio-d9-29-s9':1,'auth-bio-d9-33-s9':1,'auth-bio-d9-34-s9':1},
    "Kimyo#s9": {'auth-kim-m9-1-s9':1,'auth-kim-m9-2-s9':1,'auth-kim-m9-3-s9':1,'auth-kim-m9-4-s9':1,'auth-kim-m9-5-s9':1,'auth-kim-d9-2-s9':1,'auth-kim-d9-3-s9':1,'auth-kim-d9-7-s9':1,'auth-kim-d9-8-s9':1,'auth-kim-d9-10-s9':1,'auth-kim-d9-11-s9':1,'auth-kim-d9-13-s9':1,'auth-kim-d9-16-s9':1,'tmk-kim-200708-s9':1,'tmk-kim-200710-s9':1,'tmk-kim-200713-s9':1,'tmk-kim-200718-s9':1,'tmk-kim-200719-s9':1,'tmk-kim-200721-s9':1,'tmk-kim-200729-s9':1,'tmk-kim-200740-s9':1,'tmk-kim-200741-s9':1,'tmk-kim-200742-s9':1,'tmk-kim-200745-s9':1},
    "Fizika#s9": {'auth-fiz-m9-1-s9':1,'auth-fiz-m9-2-s9':1,'auth-fiz-m9-3-s9':1,'auth-fiz-m9-4-s9':1,'auth-fiz-m9-5-s9':1,'auth-fiz-d9-3-s9':1,'auth-fiz-d9-4-s9':1,'auth-fiz-d9-6-s9':1,'auth-fiz-d9-7-s9':1,'auth-fiz-d9-8-s9':1,'auth-fiz-d9-11-s9':1,'auth-fiz-d9-13-s9':1,'auth-fiz-d9-15-s9':1,'tmk-fiz-200215-s9':1,'tmk-fiz-200216-s9':1,'tmk-fiz-200224-s9':1,'tmk-fiz-200225-s9':1,'tmk-fiz-200234-s9':1,'tmk-fiz-200236-s9':1,'tmk-fiz-200237-s9':1,'tmk-fiz-200242-s9':1,'tmk-fiz-200256-s9':1,'tmk-fiz-200258-s9':1,'tmk-fiz-200259-s9':1},
    "Geografiya#s9": {'auth-geo-m9-1-s9':1,'auth-geo-m9-2-s9':1,'auth-geo-m9-3-s9':1,'auth-geo-m9-4-s9':1,'auth-geo-m9-5-s9':1,'auth-geo-d9-1-s9':1,'auth-geo-d9-4-s9':1,'auth-geo-d9-9-s9':1,'auth-geo-d9-10-s9':1,'auth-geo-d9-11-s9':1,'auth-geo-d9-12-s9':1,'auth-geo-d9-13-s9':1,'auth-geo-d9-14-s9':1,'tmk-geo-3794-s9':1,'tmk-geo-3796-s9':1,'tmk-geo-3805-s9':1,'tmk-geo-3808-s9':1,'tmk-geo-3810-s9':1,'tmk-geo-3812-s9':1,'tmk-geo-3813-s9':1,'tmk-geo-3814-s9':1,'tmk-geo-3815-s9':1,'tmk-geo-3817-s9':1,'tmk-geo-3819-s9':1,'tmk-geo-3823-s9':1,'tmk-geo-3825-s9':1},
    "Iqtisodiy bilim asoslari#s9": {'auth-iqt-m9-1-s9':1,'auth-iqt-m9-2-s9':1,'auth-iqt-m9-3-s9':1,'auth-iqt-m9-4-s9':1,'auth-iqt-m9-5-s9':1,'auth-iqt-d9-1-s9':1,'auth-iqt-d9-2-s9':1,'auth-iqt-d9-3-s9':1,'auth-iqt-d9-4-s9':1,'auth-iqt-d9-5-s9':1,'auth-iqt-d9-6-s9':1,'auth-iqt-d9-7-s9':1,'auth-iqt-d9-8-s9':1,'auth-iqt-d9-9-s9':1,'auth-iqt-d9-10-s9':1,'auth-iqt-d9-11-s9':1,'auth-iqt-d9-12-s9':1,'auth-iqt-d9-13-s9':1,'auth-iqt-d9-14-s9':1,'auth-iqt-d9-15-s9':1,'auth-iqt-d9-16-s9':1,'auth-iqt-d9-17-s9':1,'auth-iqt-d9-18-s9':1,'auth-iqt-d9-19-s9':1,'auth-iqt-d9-20-s9':1},
    "Tadbirkorlik asoslari#s9": {'auth-tad-m9-1-s9':1,'auth-tad-m9-2-s9':1,'auth-tad-m9-3-s9':1,'auth-tad-m9-4-s9':1,'auth-tad-m9-5-s9':1,'auth-tad-d9-1-s9':1,'auth-tad-d9-2-s9':1,'auth-tad-d9-3-s9':1,'auth-tad-d9-4-s9':1,'auth-tad-d9-5-s9':1,'auth-tad-d9-6-s9':1,'auth-tad-d9-7-s9':1,'auth-tad-d9-8-s9':1,'auth-tad-d9-9-s9':1,'auth-tad-d9-10-s9':1,'auth-tad-d9-11-s9':1,'auth-tad-d9-12-s9':1,'auth-tad-d9-13-s9':1,'auth-tad-d9-14-s9':1,'auth-tad-d9-16-s9':1,'auth-tad-d9-17-s9':1,'auth-tad-d9-18-s9':1,'auth-tad-d9-20-s9':1},
    "Rus tili#s8": {'auth-rus-m8-1-s8':1,'auth-rus-m8-2-s8':1,'auth-rus-m8-3-s8':1,'auth-rus-m8-4-s8':1,'auth-rus-m8-5-s8':1,'auth-rus-d8-1-s8':1,'auth-rus-d8-4-s8':1,'auth-rus-d8-5-s8':1,'auth-rus-d8-6-s8':1,'auth-rus-d8-7-s8':1,'auth-rus-d8-8-s8':1,'auth-rus-d8-10-s8':1,'auth-rus-d8-11-s8':1,'auth-rus-d8-14-s8':1,'tmk-rus-226417-s8':1,'tmk-rus-226418-s8':1,'tmk-rus-226420-s8':1,'tmk-rus-226421-s8':1,'tmk-rus-226423-s8':1,'tmk-rus-226426-s8':1,'tmk-rus-226433-s8':1,'tmk-rus-226443-s8':1,'tmk-rus-226449-s8':1,'tmk-rus-226453-s8':1,'tmk-rus-226455-s8':1},
    "Boshlang'ich ta'lim#s8": {'auth-bosh-m8-1-s8':1,'auth-bosh-m8-2-s8':1,'auth-bosh-m8-3-s8':1,'auth-bosh-m8-4-s8':1,'auth-bosh-m8-5-s8':1,'auth-bosh-d8-5-s8':1,'auth-bosh-d8-8-s8':1,'auth-bosh-d8-11-s8':1,'auth-bosh-d8-14-s8':1,'auth-bosh-d8-15-s8':1,'auth-bosh-d8-17-s8':1,'auth-bosh-d8-18-s8':1,'auth-bosh-d8-19-s8':1,'bsh8-y1-s8':1,'bsh8-y2-s8':1,'bsh8-y3-s8':1,'bsh8-y4-s8':1,'bsh8-y5-s8':1,'bsh8-y6-s8':1,'bsh8-y7-s8':1,'bsh8-y8-s8':1,'bsh8-y9-s8':1},
    "Ona tili#s9": {'auth-ona-m9-1-s9':1,'auth-ona-m9-2-s9':1,'auth-ona-m9-3-s9':1,'auth-ona-m9-4-s9':1,'auth-ona-d9-1-s9':1,'auth-ona-d9-2-s9':1,'auth-ona-d9-3-s9':1,'auth-ona-d9-4-s9':1,'auth-ona-d9-5-s9':1,'auth-ona-d9-6-s9':1,'auth-ona-d9-7-s9':1,'auth-ona-d9-12-s9':1,'auth-ona-d9-13-s9':1,'auth-ona-d9-14-s9':1,'auth-ona-d9-15-s9':1,'auth-ona-d9-18-s9':1,'auth-ona-d9-20-s9':1,'auth-ona-d9-22-s9':1,'auth-ona-d9-25-s9':1,'auth-ona-d9-26-s9':1,'auth-ona-d9-27-s9':1,'auth-ona-d9-29-s9':1,'auth-ona-d9-31-s9':1,'auth-ona-d9-32-s9':1,'auth-ona-d9-34-s9':1},
    "Matematika#s9": {'auth-mat-m9-1-s9':1,'auth-mat-m9-2-s9':1,'auth-mat-m9-3-s9':1,'auth-mat-m9-4-s9':1,'auth-mat-m9-5-s9':1,'auth-mat-d9-1-s9':1,'auth-mat-d9-2-s9':1,'auth-mat-d9-3-s9':1,'auth-mat-d9-4-s9':1,'auth-mat-d9-5-s9':1,'auth-mat-d9-6-s9':1,'auth-mat-d9-7-s9':1,'auth-mat-d9-8-s9':1,'auth-mat-d9-9-s9':1,'auth-mat-d9-10-s9':1,'auth-mat-d9-11-s9':1,'auth-mat-d9-12-s9':1,'auth-mat-d9-13-s9':1,'auth-mat-d9-14-s9':1,'auth-mat-d9-15-s9':1,'auth-mat-d9-16-s9':1,'auth-mat-d9-17-s9':1,'tmk-mat-200154-s9':1,'tmk-mat-200156-s9':1,'tmk-mat-200159-s9':1,'tmk-mat-200165-s9':1,'tmk-mat-200171-s9':1,'tmk-mat-200173-s9':1,'tmk-mat-200177-s9':1,'tmk-mat-230657-s9':1,'tmk-mat-230659-s9':1,'tmk-mat-230662-s9':1,'tmk-mat-230663-s9':1,'tmk-mat-230666-s9':1,'tmk-mat-230748-s9':1,'tmk-mat-230749-s9':1,'tmk-mat-230753-s9':1},
    "Informatika#s9": {'auth-inf-m9-1-s9':1,'auth-inf-m9-2-s9':1,'auth-inf-m9-3-s9':1,'auth-inf-m9-4-s9':1,'auth-inf-m9-5-s9':1,'auth-inf-d9-1-s9':1,'auth-inf-d9-2-s9':1,'auth-inf-d9-3-s9':1,'auth-inf-d9-4-s9':1,'auth-inf-d9-5-s9':1,'auth-inf-d9-6-s9':1,'auth-inf-d9-7-s9':1,'auth-inf-d9-8-s9':1,'auth-inf-d9-9-s9':1,'auth-inf-d9-10-s9':1,'auth-inf-d9-11-s9':1,'auth-inf-d9-12-s9':1,'auth-inf-d9-13-s9':1,'auth-inf-d9-14-s9':1,'auth-inf-d9-15-s9':1,'tmk-inf-3570-s9':1,'tmk-inf-3572-s9':1,'tmk-inf-3574-s9':1,'tmk-inf-3576-s9':1,'tmk-inf-3579-s9':1,'tmk-inf-3581-s9':1,'tmk-inf-3582-s9':1,'tmk-inf-3583-s9':1,'tmk-inf-3584-s9':1,'tmk-inf-3588-s9':1,'tmk-inf-3590-s9':1,'tmk-inf-3592-s9':1,'tmk-inf-3594-s9':1,'tmk-inf-3595-s9':1,'tmk-inf-3597-s9':1},
    "English#s9": {'auth-eng-m9-1-s9':1,'auth-eng-m9-2-s9':1,'auth-eng-m9-3-s9':1,'auth-eng-m9-4-s9':1,'auth-eng-m9-5-s9':1,'auth-eng-d9-1-s9':1,'auth-eng-d9-2-s9':1,'auth-eng-d9-3-s9':1,'auth-eng-d9-4-s9':1,'auth-eng-d9-5-s9':1,'auth-eng-d9-6-s9':1,'auth-eng-d9-7-s9':1,'auth-eng-d9-8-s9':1,'auth-eng-d9-9-s9':1,'auth-eng-d9-10-s9':1,'auth-eng-d9-11-s9':1,'auth-eng-d9-12-s9':1,'auth-eng-d9-13-s9':1,'auth-eng-d9-14-s9':1,'auth-eng-d9-15-s9':1,'auth-eng-d9-16-s9':1,'auth-eng-d9-17-s9':1,'auth-eng-d9-18-s9':1,'auth-eng-d9-19-s9':1,'auth-eng-d9-20-s9':1,'auth-eng-d9-21-s9':1,'auth-eng-d9-22-s9':1,'auth-eng-d9-23-s9':1,'tmk-eng-730-s9':1,'tmk-eng-733-s9':1,'tmk-eng-735-s9':1,'tmk-eng-737-s9':1,'tmk-eng-738-s9':1,'tmk-eng-740-s9':1,'tmk-eng-741-s9':1,'tmk-eng-743-s9':1,'tmk-eng-744-s9':1,'tmk-eng-745-s9':1,'tmk-eng-757-s9':1},
    "Nemis tili#s9": {'auth-nem-m9-1-s9':1,'auth-nem-m9-2-s9':1,'auth-nem-m9-3-s9':1,'auth-nem-m9-4-s9':1,'auth-nem-m9-5-s9':1,'auth-nem-d9-1-s9':1,'auth-nem-d9-2-s9':1,'auth-nem-d9-3-s9':1,'auth-nem-d9-4-s9':1,'auth-nem-d9-5-s9':1,'auth-nem-d9-6-s9':1,'auth-nem-d9-7-s9':1,'auth-nem-d9-8-s9':1,'auth-nem-d9-9-s9':1,'auth-nem-d9-10-s9':1,'auth-nem-d9-11-s9':1,'auth-nem-d9-12-s9':1,'auth-nem-d9-13-s9':1,'auth-nem-d9-14-s9':1,'auth-nem-d9-15-s9':1,'auth-nem-d9-17-s9':1,'auth-nem-d9-18-s9':1,'auth-nem-d9-19-s9':1,'auth-nem-d9-20-s9':1},
    "Fransuz tili#s9": {'auth-fra-m9-1-s9':1,'auth-fra-m9-2-s9':1,'auth-fra-m9-3-s9':1,'auth-fra-m9-4-s9':1,'auth-fra-m9-5-s9':1,'auth-fra-d9-1-s9':1,'auth-fra-d9-2-s9':1,'auth-fra-d9-3-s9':1,'auth-fra-d9-4-s9':1,'auth-fra-d9-5-s9':1,'auth-fra-d9-6-s9':1,'auth-fra-d9-7-s9':1,'auth-fra-d9-8-s9':1,'auth-fra-d9-9-s9':1,'auth-fra-d9-10-s9':1,'auth-fra-d9-11-s9':1,'auth-fra-d9-12-s9':1,'auth-fra-d9-13-s9':1,'auth-fra-d9-14-s9':1,'auth-fra-d9-15-s9':1,'auth-fra-d9-16-s9':1,'auth-fra-d9-18-s9':1,'auth-fra-d9-19-s9':1,'auth-fra-d9-20-s9':1},
    "Texnologiya#s9": {'auth-tex-m9-1-s9':1,'auth-tex-m9-2-s9':1,'auth-tex-m9-3-s9':1,'auth-tex-m9-4-s9':1,'auth-tex-m9-5-s9':1,'auth-tex-d9-2-s9':1,'auth-tex-d9-3-s9':1,'auth-tex-d9-4-s9':1,'auth-tex-d9-5-s9':1,'auth-tex-d9-6-s9':1,'auth-tex-d9-7-s9':1,'auth-tex-d9-9-s9':1,'auth-tex-d9-12-s9':1,'auth-tex-d9-13-s9':1,'auth-tex-d9-14-s9':1,'auth-tex-d9-16-s9':1,'auth-tex-d9-17-s9':1,'auth-tex-d9-18-s9':1,'auth-tex-d9-19-s9':1,'auth-tex-d9-20-s9':1},
    "Tasviriy san'at#s9": {'auth-tas-m9-1-s9':1,'auth-tas-m9-2-s9':1,'auth-tas-m9-3-s9':1,'auth-tas-m9-4-s9':1,'auth-tas-m9-5-s9':1,'auth-tas-d9-1-s9':1,'auth-tas-d9-2-s9':1,'auth-tas-d9-3-s9':1,'auth-tas-d9-4-s9':1,'auth-tas-d9-5-s9':1,'auth-tas-d9-6-s9':1,'auth-tas-d9-7-s9':1,'auth-tas-d9-8-s9':1,'auth-tas-d9-9-s9':1,'auth-tas-d9-10-s9':1,'auth-tas-d9-12-s9':1,'auth-tas-d9-15-s9':1,'auth-tas-d9-16-s9':1,'auth-tas-d9-17-s9':1,'auth-tas-d9-18-s9':1,'auth-tas-d9-19-s9':1},
    "Musiqa#s9": {'auth-mus-m9-1-s9':1,'auth-mus-m9-2-s9':1,'auth-mus-m9-3-s9':1,'auth-mus-m9-4-s9':1,'auth-mus-m9-5-s9':1,'auth-mus-d9-1-s9':1,'auth-mus-d9-2-s9':1,'auth-mus-d9-3-s9':1,'auth-mus-d9-4-s9':1,'auth-mus-d9-5-s9':1,'auth-mus-d9-6-s9':1,'auth-mus-d9-7-s9':1,'auth-mus-d9-8-s9':1,'auth-mus-d9-9-s9':1,'auth-mus-d9-10-s9':1,'auth-mus-d9-11-s9':1,'auth-mus-d9-12-s9':1,'auth-mus-d9-13-s9':1,'auth-mus-d9-14-s9':1,'auth-mus-d9-15-s9':1,'auth-mus-d9-16-s9':1,'auth-mus-d9-17-s9':1,'auth-mus-d9-18-s9':1,'auth-mus-d9-19-s9':1},
    "Tarix#s10": {'auth-tar-m10-1-s10':1,'auth-tar-m10-2-s10':1,'auth-tar-m10-3-s10':1,'auth-tar-m10-4-s10':1,'auth-tar-m10-5-s10':1,'auth-tar-d10-2-s10':1,'auth-tar-d10-3-s10':1,'auth-tar-d10-8-s10':1,'auth-tar-d10-9-s10':1,'auth-tar-d10-10-s10':1,'auth-tar-d10-11-s10':1,'auth-tar-d10-12-s10':1,'auth-tar-d10-13-s10':1,'auth-tar-d10-14-s10':1,'auth-tar-d10-15-s10':1,'tmk-tar-203369-s10':1,'tmk-tar-203373-s10':1,'tmk-tar-203374-s10':1,'tmk-tar-203375-s10':1,'tmk-tar-203377-s10':1,'tmk-tar-203380-s10':1,'tmk-tar-203383-s10':1,'tmk-tar-203386-s10':1,'tmk-tar-203390-s10':1,'tmk-tar-203393-s10':1,'tmk-tar-203397-s10':1,'tmk-tar-203398-s10':1,'tmk-tar-203401-s10':1,'tmk-tar-203404-s10':1},
    "Huquq#s10": {'auth-huq-m10-1-s10':1,'auth-huq-m10-2-s10':1,'auth-huq-m10-3-s10':1,'auth-huq-m10-4-s10':1,'auth-huq-m10-5-s10':1,'auth-huq-d10-1-s10':1,'auth-huq-d10-2-s10':1,'auth-huq-d10-3-s10':1,'auth-huq-d10-4-s10':1,'auth-huq-d10-8-s10':1,'auth-huq-d10-9-s10':1,'auth-huq-d10-10-s10':1,'auth-huq-d10-11-s10':1,'auth-huq-d10-13-s10':1,'auth-huq-d10-14-s10':1,'auth-huq-d10-15-s10':1,'auth-huq-d10-16-s10':1,'auth-huq-d10-18-s10':1,'auth-huq-d10-20-s10':1,'tmk-huq-227717-s10':1,'tmk-huq-227727-s10':1,'tmk-huq-227731-s10':1,'tmk-huq-227742-s10':1,'tmk-huq-227781-s10':1,'tmk-huq-227791-s10':1,'tmk-huq-227798-s10':1,'tmk-huq-227800-s10':1,'tmk-huq-227803-s10':1,'tmk-huq-227806-s10':1},
    "Tarbiya#s10": {'auth-tarb-m10-1-s10':1,'auth-tarb-m10-2-s10':1,'auth-tarb-m10-3-s10':1,'auth-tarb-m10-4-s10':1,'auth-tarb-m10-5-s10':1,'auth-tarb-d10-5-s10':1,'auth-tarb-d10-12-s10':1,'auth-tarb-d10-15-s10':1,'auth-tarb-d10-16-s10':1,'auth-tarb-d10-18-s10':1,'trb10-y1-s10':1,'trb10-y2-s10':1,'trb10-y3-s10':1,'trb10-y4-s10':1,'trb10-y5-s10':1,'trb10-y6-s10':1,'trb10-y7-s10':1,'trb10-y8-s10':1,'trb10-y9-s10':1,'trb10-y10-s10':1,'trb10-y11-s10':1,'trb10-y12-s10':1},
    "Biologiya#s10": {'auth-bio-m10-1-s10':1,'auth-bio-m10-2-s10':1,'auth-bio-m10-3-s10':1,'auth-bio-m10-4-s10':1,'auth-bio-m10-5-s10':1,'auth-bio-d10-2-s10':1,'auth-bio-d10-3-s10':1,'auth-bio-d10-4-s10':1,'auth-bio-d10-5-s10':1,'auth-bio-d10-6-s10':1,'auth-bio-d10-7-s10':1,'auth-bio-d10-8-s10':1,'auth-bio-d10-10-s10':1,'auth-bio-d10-13-s10':1,'auth-bio-d10-15-s10':1,'auth-bio-d10-17-s10':1,'auth-bio-d10-21-s10':1,'auth-bio-d10-22-s10':1,'auth-bio-d10-24-s10':1,'auth-bio-d10-26-s10':1,'auth-bio-d10-28-s10':1,'auth-bio-d10-31-s10':1,'auth-bio-d10-32-s10':1,'auth-bio-d10-33-s10':1,'auth-bio-d10-34-s10':1,'auth-bio-d10-35-s10':1},
    "Kimyo#s10": {'auth-kim-m10-1-s10':1,'auth-kim-m10-2-s10':1,'auth-kim-m10-3-s10':1,'auth-kim-m10-4-s10':1,'auth-kim-m10-5-s10':1,'auth-kim-d10-6-s10':1,'auth-kim-d10-8-s10':1,'auth-kim-d10-9-s10':1,'auth-kim-d10-12-s10':1,'auth-kim-d10-13-s10':1,'auth-kim-d10-14-s10':1,'auth-kim-d10-16-s10':1,'tmk-kim-200746-s10':1,'tmk-kim-200750-s10':1,'tmk-kim-200751-s10':1,'tmk-kim-200752-s10':1,'tmk-kim-200759-s10':1,'tmk-kim-200760-s10':1,'tmk-kim-200761-s10':1,'tmk-kim-200763-s10':1,'tmk-kim-200764-s10':1,'tmk-kim-200771-s10':1,'tmk-kim-200772-s10':1,'tmk-kim-200774-s10':1,'tmk-kim-200775-s10':1,'tmk-kim-200776-s10':1,'tmk-kim-200777-s10':1},
    "Fizika#s10": {'auth-fiz-m10-1-s10':1,'auth-fiz-m10-2-s10':1,'auth-fiz-m10-3-s10':1,'auth-fiz-m10-4-s10':1,'auth-fiz-m10-5-s10':1,'auth-fiz-d10-1-s10':1,'auth-fiz-d10-4-s10':1,'auth-fiz-d10-6-s10':1,'auth-fiz-d10-11-s10':1,'auth-fiz-d10-12-s10':1,'auth-fiz-d10-14-s10':1,'tmk-fiz-200263-s10':1,'tmk-fiz-200264-s10':1,'tmk-fiz-200269-s10':1,'tmk-fiz-200273-s10':1,'tmk-fiz-200275-s10':1,'tmk-fiz-200278-s10':1,'tmk-fiz-200279-s10':1,'tmk-fiz-200287-s10':1,'tmk-fiz-200289-s10':1,'tmk-fiz-200290-s10':1,'tmk-fiz-200292-s10':1,'tmk-fiz-200299-s10':1,'tmk-fiz-200303-s10':1,'tmk-fiz-200304-s10':1,'tmk-fiz-200305-s10':1},
    "Geografiya#s10": {'auth-geo-m10-1-s10':1,'auth-geo-m10-2-s10':1,'auth-geo-m10-3-s10':1,'auth-geo-m10-4-s10':1,'auth-geo-m10-5-s10':1,'auth-geo-d10-1-s10':1,'auth-geo-d10-2-s10':1,'auth-geo-d10-4-s10':1,'auth-geo-d10-8-s10':1,'auth-geo-d10-10-s10':1,'auth-geo-d10-11-s10':1,'auth-geo-d10-12-s10':1,'auth-geo-d10-14-s10':1,'auth-geo-d10-15-s10':1,'tmk-geo-3828-s10':1,'tmk-geo-3829-s10':1,'tmk-geo-3832-s10':1,'tmk-geo-3833-s10':1,'tmk-geo-3837-s10':1,'tmk-geo-3839-s10':1,'tmk-geo-3842-s10':1,'tmk-geo-3843-s10':1,'tmk-geo-3846-s10':1,'tmk-geo-3913-s10':1,'tmk-geo-3916-s10':1,'tmk-geo-3917-s10':1},
    "Iqtisodiy bilim asoslari#s10": {'auth-iqt-m10-1-s10':1,'auth-iqt-m10-2-s10':1,'auth-iqt-m10-3-s10':1,'auth-iqt-m10-4-s10':1,'auth-iqt-m10-5-s10':1,'auth-iqt-d10-1-s10':1,'auth-iqt-d10-2-s10':1,'auth-iqt-d10-4-s10':1,'auth-iqt-d10-5-s10':1,'auth-iqt-d10-6-s10':1,'auth-iqt-d10-7-s10':1,'auth-iqt-d10-8-s10':1,'auth-iqt-d10-9-s10':1,'auth-iqt-d10-10-s10':1,'auth-iqt-d10-11-s10':1,'auth-iqt-d10-15-s10':1,'auth-iqt-d10-16-s10':1,'auth-iqt-d10-17-s10':1,'auth-iqt-d10-18-s10':1,'auth-iqt-d10-19-s10':1,'auth-iqt-d10-20-s10':1,'iqt10-y1-s10':1,'iqt10-y2-s10':1,'iqt10-y3-s10':1},
    "Tadbirkorlik asoslari#s10": {'auth-tad-m10-1-s10':1,'auth-tad-m10-2-s10':1,'auth-tad-m10-3-s10':1,'auth-tad-m10-4-s10':1,'auth-tad-m10-5-s10':1,'auth-tad-d10-1-s10':1,'auth-tad-d10-2-s10':1,'auth-tad-d10-3-s10':1,'auth-tad-d10-4-s10':1,'auth-tad-d10-5-s10':1,'auth-tad-d10-7-s10':1,'auth-tad-d10-8-s10':1,'auth-tad-d10-13-s10':1,'auth-tad-d10-14-s10':1,'auth-tad-d10-15-s10':1,'auth-tad-d10-16-s10':1,'auth-tad-d10-18-s10':1,'auth-tad-d10-19-s10':1,'auth-tad-d10-20-s10':1,'tad10-y1-s10':1,'tad10-y2-s10':1,'tad10-y3-s10':1,'tad10-y4-s10':1,'tad10-y5-s10':1},
    "Rus tili#s9": {'auth-rus-m9-1-s9':1,'auth-rus-m9-2-s9':1,'auth-rus-m9-3-s9':1,'auth-rus-m9-4-s9':1,'auth-rus-m9-5-s9':1,'auth-rus-d9-1-s9':1,'auth-rus-d9-3-s9':1,'auth-rus-d9-4-s9':1,'auth-rus-d9-7-s9':1,'auth-rus-d9-8-s9':1,'auth-rus-d9-9-s9':1,'auth-rus-d9-12-s9':1,'auth-rus-d9-15-s9':1,'tmk-rus-226457-s9':1,'tmk-rus-226458-s9':1,'tmk-rus-226459-s9':1,'tmk-rus-226461-s9':1,'tmk-rus-226463-s9':1,'tmk-rus-226464-s9':1,'tmk-rus-226467-s9':1,'tmk-rus-226468-s9':1,'tmk-rus-226470-s9':1,'tmk-rus-226471-s9':1,'tmk-rus-226472-s9':1,'tmk-rus-226473-s9':1,'tmk-rus-226475-s9':1,'tmk-rus-226478-s9':1},
    "Boshlang'ich ta'lim#s9": {'auth-bosh-m9-1-s9':1,'auth-bosh-m9-2-s9':1,'auth-bosh-m9-3-s9':1,'auth-bosh-m9-4-s9':1,'auth-bosh-m9-5-s9':1,'auth-bosh-d9-5-s9':1,'auth-bosh-d9-7-s9':1,'auth-bosh-d9-12-s9':1,'auth-bosh-d9-16-s9':1,'auth-bosh-d9-18-s9':1,'auth-bosh-d9-19-s9':1,'auth-bosh-d9-20-s9':1,'bsh9-y1-s9':1,'bsh9-y2-s9':1,'bsh9-y3-s9':1,'bsh9-y4-s9':1,'bsh9-y5-s9':1,'bsh9-y6-s9':1,'bsh9-y7-s9':1,'bsh9-y8-s9':1,'bsh9-y9-s9':1,'bsh9-y10-s9':1},
    "Ona tili#s10": {'auth-ona-m10-1-s10':1,'auth-ona-m10-2-s10':1,'auth-ona-m10-3-s10':1,'auth-ona-m10-4-s10':1,'auth-ona-m10-5-s10':1,'auth-ona-d10-1-s10':1,'auth-ona-d10-2-s10':1,'auth-ona-d10-3-s10':1,'auth-ona-d10-6-s10':1,'auth-ona-d10-8-s10':1,'auth-ona-d10-9-s10':1,'auth-ona-d10-12-s10':1,'auth-ona-d10-15-s10':1,'auth-ona-d10-16-s10':1,'auth-ona-d10-20-s10':1,'auth-ona-d10-22-s10':1,'auth-ona-d10-23-s10':1,'auth-ona-d10-26-s10':1,'auth-ona-d10-30-s10':1,'auth-ona-d10-31-s10':1,'auth-ona-d10-32-s10':1,'auth-ona-d10-34-s10':1},
    "Matematika#s10": {'auth-mat-m10-1-s10':1,'auth-mat-m10-2-s10':1,'auth-mat-m10-3-s10':1,'auth-mat-m10-4-s10':1,'auth-mat-m10-5-s10':1,'auth-mat-d10-1-s10':1,'auth-mat-d10-2-s10':1,'auth-mat-d10-3-s10':1,'auth-mat-d10-4-s10':1,'auth-mat-d10-5-s10':1,'auth-mat-d10-7-s10':1,'auth-mat-d10-8-s10':1,'auth-mat-d10-9-s10':1,'auth-mat-d10-10-s10':1,'auth-mat-d10-11-s10':1,'auth-mat-d10-13-s10':1,'auth-mat-d10-15-s10':1,'auth-mat-d10-16-s10':1,'auth-mat-d10-18-s10':1,'auth-mat-d10-20-s10':1,'auth-mat-d10-22-s10':1,'auth-mat-d10-23-s10':1,'auth-mat-d10-27-s10':1,'auth-mat-d10-29-s10':1,'auth-mat-d10-30-s10':1,'auth-mat-d10-31-s10':1,'auth-mat-d10-32-s10':1,'auth-mat-d10-33-s10':1},
    "Informatika#s10": {'auth-inf-m10-1-s10':1,'auth-inf-m10-2-s10':1,'auth-inf-m10-3-s10':1,'auth-inf-m10-4-s10':1,'auth-inf-m10-5-s10':1,'auth-inf-d10-1-s10':1,'auth-inf-d10-2-s10':1,'auth-inf-d10-3-s10':1,'auth-inf-d10-4-s10':1,'auth-inf-d10-5-s10':1,'auth-inf-d10-6-s10':1,'auth-inf-d10-7-s10':1,'auth-inf-d10-8-s10':1,'auth-inf-d10-9-s10':1,'auth-inf-d10-10-s10':1,'auth-inf-d10-11-s10':1,'auth-inf-d10-12-s10':1,'auth-inf-d10-13-s10':1,'auth-inf-d10-14-s10':1,'auth-inf-d10-15-s10':1,'tmk-inf-3601-s10':1,'tmk-inf-3604-s10':1,'tmk-inf-3609-s10':1,'tmk-inf-3671-s10':1,'tmk-inf-3679-s10':1,'tmk-inf-3686-s10':1,'tmk-inf-3692-s10':1,'tmk-inf-3693-s10':1,'tmk-inf-3694-s10':1,'tmk-inf-3695-s10':1,'tmk-inf-3696-s10':1,'tmk-inf-3697-s10':1,'tmk-inf-3700-s10':1},
    "English#s10": {'auth-eng-m10-1-s10':1,'auth-eng-m10-2-s10':1,'auth-eng-m10-3-s10':1,'auth-eng-m10-4-s10':1,'auth-eng-m10-5-s10':1,'auth-eng-d10-1-s10':1,'auth-eng-d10-2-s10':1,'auth-eng-d10-3-s10':1,'auth-eng-d10-4-s10':1,'auth-eng-d10-6-s10':1,'auth-eng-d10-7-s10':1,'auth-eng-d10-8-s10':1,'auth-eng-d10-9-s10':1,'auth-eng-d10-10-s10':1,'auth-eng-d10-11-s10':1,'auth-eng-d10-14-s10':1,'auth-eng-d10-16-s10':1,'auth-eng-d10-17-s10':1,'auth-eng-d10-18-s10':1,'auth-eng-d10-19-s10':1,'auth-eng-d10-22-s10':1,'auth-eng-d10-26-s10':1,'auth-eng-d10-27-s10':1,'auth-eng-d10-29-s10':1,'auth-eng-d10-30-s10':1,'auth-eng-d10-31-s10':1,'auth-eng-d10-33-s10':1,'auth-eng-d10-34-s10':1},
    "Nemis tili#s10": {'auth-nem-m10-1-s10':1,'auth-nem-m10-2-s10':1,'auth-nem-m10-3-s10':1,'auth-nem-m10-4-s10':1,'auth-nem-m10-5-s10':1,'auth-nem-d10-1-s10':1,'auth-nem-d10-2-s10':1,'auth-nem-d10-3-s10':1,'auth-nem-d10-4-s10':1,'auth-nem-d10-5-s10':1,'auth-nem-d10-6-s10':1,'auth-nem-d10-7-s10':1,'auth-nem-d10-12-s10':1,'auth-nem-d10-14-s10':1,'auth-nem-d10-15-s10':1,'auth-nem-d10-16-s10':1,'auth-nem-d10-17-s10':1,'auth-nem-d10-18-s10':1,'auth-nem-d10-20-s10':1,'deu10-y1-s10':1,'deu10-y2-s10':1,'deu10-y3-s10':1,'deu10-y4-s10':1,'deu10-y5-s10':1,'deu10-y6-s10':1,'deu10-y7-s10':1,'deu10-y8-s10':1},
    "Fransuz tili#s10": {'auth-fra-m10-1-s10':1,'auth-fra-m10-2-s10':1,'auth-fra-m10-3-s10':1,'auth-fra-m10-4-s10':1,'auth-fra-m10-5-s10':1,'auth-fra-d10-1-s10':1,'auth-fra-d10-3-s10':1,'auth-fra-d10-4-s10':1,'auth-fra-d10-5-s10':1,'auth-fra-d10-7-s10':1,'auth-fra-d10-8-s10':1,'auth-fra-d10-9-s10':1,'auth-fra-d10-10-s10':1,'auth-fra-d10-12-s10':1,'auth-fra-d10-13-s10':1,'auth-fra-d10-15-s10':1,'auth-fra-d10-16-s10':1,'auth-fra-d10-18-s10':1,'auth-fra-d10-20-s10':1,'fra10-y1-s10':1,'fra10-y2-s10':1,'fra10-y3-s10':1,'fra10-y4-s10':1,'fra10-y5-s10':1,'fra10-y6-s10':1,'fra10-y7-s10':1,'fra10-y8-s10':1},
    "Texnologiya#s10": {'auth-tex-m10-1-s10':1,'auth-tex-m10-2-s10':1,'auth-tex-m10-3-s10':1,'auth-tex-m10-4-s10':1,'auth-tex-m10-5-s10':1,'auth-tex-d10-1-s10':1,'auth-tex-d10-2-s10':1,'auth-tex-d10-3-s10':1,'auth-tex-d10-7-s10':1,'auth-tex-d10-11-s10':1,'auth-tex-d10-15-s10':1,'auth-tex-d10-20-s10':1,'tex10-y1-s10':1,'tex10-y2-s10':1,'tex10-y3-s10':1,'tex10-y4-s10':1,'tex10-y5-s10':1,'tex10-y6-s10':1,'tex10-y7-s10':1,'tex10-y8-s10':1,'tex10-y9-s10':1,'tex10-y10-s10':1,'tex10-y11-s10':1},
    "Tasviriy san'at#s10": {'auth-tas-m10-1-s10':1,'auth-tas-m10-2-s10':1,'auth-tas-m10-3-s10':1,'auth-tas-m10-4-s10':1,'auth-tas-m10-5-s10':1,'auth-tas-d10-1-s10':1,'auth-tas-d10-4-s10':1,'auth-tas-d10-9-s10':1,'auth-tas-d10-10-s10':1,'auth-tas-d10-11-s10':1,'auth-tas-d10-12-s10':1,'auth-tas-d10-14-s10':1,'auth-tas-d10-15-s10':1,'auth-tas-d10-17-s10':1,'tas10-y1-s10':1,'tas10-y2-s10':1,'tas10-y3-s10':1,'tas10-y4-s10':1,'tas10-y5-s10':1,'tas10-y6-s10':1,'tas10-y7-s10':1,'tas10-y8-s10':1,'tas10-y9-s10':1,'tas10-y10-s10':1},
    "Tarix#s11": {'auth-tar-m11-1-s11':1,'auth-tar-m11-2-s11':1,'auth-tar-m11-3-s11':1,'auth-tar-m11-4-s11':1,'auth-tar-m11-5-s11':1,'auth-tar-d11-2-s11':1,'auth-tar-d11-4-s11':1,'auth-tar-d11-5-s11':1,'auth-tar-d11-6-s11':1,'auth-tar-d11-7-s11':1,'auth-tar-d11-8-s11':1,'auth-tar-d11-9-s11':1,'auth-tar-d11-10-s11':1,'auth-tar-d11-11-s11':1,'auth-tar-d11-12-s11':1,'auth-tar-d11-13-s11':1,'auth-tar-d11-17-s11':1,'auth-tar-d11-22-s11':1,'auth-tar-d11-23-s11':1,'auth-tar-d11-24-s11':1,'auth-tar-d11-26-s11':1,'auth-tar-d11-27-s11':1,'auth-tar-d11-28-s11':1,'auth-tar-d11-29-s11':1,'auth-tar-d11-30-s11':1,'tmk-tar-203505-s11':1,'tmk-tar-203409-s11':1},
    "Huquq#s11": {'auth-huq-m11-1-s11':1,'auth-huq-m11-2-s11':1,'auth-huq-m11-3-s11':1,'auth-huq-m11-4-s11':1,'auth-huq-m11-5-s11':1,'auth-huq-d11-1-s11':1,'auth-huq-d11-2-s11':1,'auth-huq-d11-3-s11':1,'auth-huq-d11-4-s11':1,'auth-huq-d11-5-s11':1,'auth-huq-d11-6-s11':1,'auth-huq-d11-8-s11':1,'auth-huq-d11-9-s11':1,'auth-huq-d11-10-s11':1,'auth-huq-d11-11-s11':1,'auth-huq-d11-13-s11':1,'auth-huq-d11-14-s11':1,'auth-huq-d11-17-s11':1,'auth-huq-d11-18-s11':1,'auth-huq-d11-22-s11':1,'auth-huq-d11-23-s11':1,'auth-huq-d11-24-s11':1,'auth-huq-d11-26-s11':1,'auth-huq-d11-28-s11':1,'auth-huq-d11-29-s11':1,'auth-huq-d11-32-s11':1,'auth-huq-d11-33-s11':1,'auth-huq-d11-34-s11':1},
    "Tarbiya#s11": {'auth-tarb-m11-1-s11':1,'auth-tarb-m11-2-s11':1,'auth-tarb-m11-3-s11':1,'auth-tarb-m11-4-s11':1,'auth-tarb-m11-5-s11':1,'auth-tarb-d11-1-s11':1,'auth-tarb-d11-2-s11':1,'auth-tarb-d11-3-s11':1,'auth-tarb-d11-5-s11':1,'auth-tarb-d11-6-s11':1,'auth-tarb-d11-7-s11':1,'auth-tarb-d11-8-s11':1,'auth-tarb-d11-9-s11':1,'auth-tarb-d11-10-s11':1,'auth-tarb-d11-11-s11':1,'auth-tarb-d11-12-s11':1,'auth-tarb-d11-13-s11':1,'auth-tarb-d11-14-s11':1,'auth-tarb-d11-15-s11':1,'auth-tarb-d11-16-s11':1},
    "Biologiya#s11": {'auth-bio-m11-1-s11':1,'auth-bio-m11-2-s11':1,'auth-bio-m11-3-s11':1,'auth-bio-m11-4-s11':1,'auth-bio-m11-5-s11':1,'auth-bio-d11-1-s11':1,'auth-bio-d11-2-s11':1,'auth-bio-d11-3-s11':1,'auth-bio-d11-4-s11':1,'auth-bio-d11-5-s11':1,'auth-bio-d11-6-s11':1,'auth-bio-d11-7-s11':1,'auth-bio-d11-8-s11':1,'auth-bio-d11-9-s11':1,'auth-bio-d11-10-s11':1,'auth-bio-d11-11-s11':1,'auth-bio-d11-14-s11':1,'auth-bio-d11-15-s11':1,'auth-bio-d11-17-s11':1,'auth-bio-d11-18-s11':1,'auth-bio-d11-19-s11':1,'auth-bio-d11-20-s11':1,'auth-bio-d11-23-s11':1,'auth-bio-d11-25-s11':1,'auth-bio-d11-31-s11':1,'auth-bio-d11-32-s11':1,'auth-bio-d11-35-s11':1},
    "Kimyo#s11": {'auth-kim-m11-1-s11':1,'auth-kim-m11-2-s11':1,'auth-kim-m11-3-s11':1,'auth-kim-m11-4-s11':1,'auth-kim-m11-5-s11':1,'auth-kim-d11-1-s11':1,'auth-kim-d11-2-s11':1,'auth-kim-d11-3-s11':1,'auth-kim-d11-4-s11':1,'auth-kim-d11-5-s11':1,'auth-kim-d11-6-s11':1,'auth-kim-d11-7-s11':1,'auth-kim-d11-9-s11':1,'auth-kim-d11-10-s11':1,'auth-kim-d11-11-s11':1,'auth-kim-d11-14-s11':1,'auth-kim-d11-15-s11':1,'auth-kim-d11-17-s11':1,'auth-kim-d11-19-s11':1,'auth-kim-d11-20-s11':1,'auth-kim-d11-21-s11':1,'auth-kim-d11-23-s11':1,'auth-kim-d11-24-s11':1,'tmk-kim-200862-s11':1,'tmk-kim-200873-s11':1,'tmk-kim-200906-s11':1,'tmk-kim-200913-s11':1,'tmk-kim-201066-s11':1},
    "Fizika#s11": {'auth-fiz-m11-1-s11':1,'auth-fiz-m11-2-s11':1,'auth-fiz-m11-3-s11':1,'auth-fiz-m11-4-s11':1,'auth-fiz-m11-5-s11':1,'auth-fiz-d11-1-s11':1,'auth-fiz-d11-2-s11':1,'auth-fiz-d11-3-s11':1,'auth-fiz-d11-4-s11':1,'auth-fiz-d11-5-s11':1,'auth-fiz-d11-6-s11':1,'auth-fiz-d11-7-s11':1,'auth-fiz-d11-8-s11':1,'auth-fiz-d11-9-s11':1,'auth-fiz-d11-10-s11':1,'auth-fiz-d11-11-s11':1,'auth-fiz-d11-13-s11':1,'auth-fiz-d11-14-s11':1,'auth-fiz-d11-15-s11':1,'auth-fiz-d11-16-s11':1,'auth-fiz-d11-17-s11':1,'auth-fiz-d11-18-s11':1,'auth-fiz-d11-19-s11':1,'auth-fiz-d11-22-s11':1,'auth-fiz-d11-23-s11':1,'auth-fiz-d11-24-s11':1,'auth-fiz-d11-25-s11':1,'tmk-fiz-200307-s11':1,'tmk-fiz-200320-s11':1},
    "Geografiya#s11": {'auth-geo-m11-1-s11':1,'auth-geo-m11-2-s11':1,'auth-geo-m11-3-s11':1,'auth-geo-m11-4-s11':1,'auth-geo-m11-5-s11':1,'auth-geo-d11-1-s11':1,'auth-geo-d11-3-s11':1,'auth-geo-d11-4-s11':1,'auth-geo-d11-6-s11':1,'auth-geo-d11-7-s11':1,'auth-geo-d11-8-s11':1,'auth-geo-d11-9-s11':1,'auth-geo-d11-10-s11':1,'auth-geo-d11-13-s11':1,'auth-geo-d11-14-s11':1,'auth-geo-d11-15-s11':1,'auth-geo-d11-17-s11':1,'auth-geo-d11-18-s11':1,'auth-geo-d11-21-s11':1,'auth-geo-d11-22-s11':1,'auth-geo-d11-23-s11':1,'auth-geo-d11-24-s11':1,'auth-geo-d11-26-s11':1,'tmk-geo-3945-s11':1,'tmk-geo-3951-s11':1,'tmk-geo-3955-s11':1},
    "Iqtisodiy bilim asoslari#s11": {'auth-iqt-m11-1-s11':1,'auth-iqt-m11-2-s11':1,'auth-iqt-m11-3-s11':1,'auth-iqt-m11-4-s11':1,'auth-iqt-m11-5-s11':1,'auth-iqt-d11-1-s11':1,'auth-iqt-d11-2-s11':1,'auth-iqt-d11-3-s11':1,'auth-iqt-d11-4-s11':1,'auth-iqt-d11-6-s11':1,'auth-iqt-d11-7-s11':1,'auth-iqt-d11-8-s11':1,'auth-iqt-d11-9-s11':1,'auth-iqt-d11-10-s11':1,'auth-iqt-d11-11-s11':1,'auth-iqt-d11-12-s11':1,'auth-iqt-d11-13-s11':1,'auth-iqt-d11-14-s11':1,'auth-iqt-d11-15-s11':1,'auth-iqt-d11-17-s11':1,'auth-iqt-d11-19-s11':1},
    "Tadbirkorlik asoslari#s11": {'auth-tad-m11-1-s11':1,'auth-tad-m11-2-s11':1,'auth-tad-m11-3-s11':1,'auth-tad-m11-4-s11':1,'auth-tad-m11-5-s11':1,'auth-tad-d11-1-s11':1,'auth-tad-d11-2-s11':1,'auth-tad-d11-3-s11':1,'auth-tad-d11-4-s11':1,'auth-tad-d11-5-s11':1,'auth-tad-d11-6-s11':1,'auth-tad-d11-7-s11':1,'auth-tad-d11-8-s11':1,'auth-tad-d11-9-s11':1,'auth-tad-d11-10-s11':1,'auth-tad-d11-11-s11':1,'auth-tad-d11-12-s11':1,'auth-tad-d11-13-s11':1,'auth-tad-d11-14-s11':1,'auth-tad-d11-15-s11':1,'auth-tad-d11-16-s11':1,'auth-tad-d11-17-s11':1},
    "Rus tili#s10": {'auth-rus-m10-1-s10':1,'auth-rus-m10-2-s10':1,'auth-rus-m10-3-s10':1,'auth-rus-m10-4-s10':1,'auth-rus-m10-5-s10':1,'auth-rus-d10-1-s10':1,'auth-rus-d10-2-s10':1,'auth-rus-d10-4-s10':1,'auth-rus-d10-5-s10':1,'auth-rus-d10-7-s10':1,'auth-rus-d10-8-s10':1,'auth-rus-d10-10-s10':1,'auth-rus-d10-12-s10':1,'auth-rus-d10-13-s10':1,'auth-rus-d10-16-s10':1,'auth-rus-d10-17-s10':1,'auth-rus-d10-19-s10':1,'auth-rus-d10-21-s10':1,'auth-rus-d10-22-s10':1,'auth-rus-d10-24-s10':1,'auth-rus-d10-26-s10':1,'auth-rus-d10-27-s10':1,'auth-rus-d10-29-s10':1,'auth-rus-d10-34-s10':1},
    "Boshlang'ich ta'lim#s10": {'auth-bosh-m10-1-s10':1,'auth-bosh-m10-2-s10':1,'auth-bosh-m10-3-s10':1,'auth-bosh-m10-4-s10':1,'bsh10-y1-s10':1,'bsh10-y2-s10':1,'bsh10-y3-s10':1,'bsh10-y4-s10':1,'bsh10-y5-s10':1,'bsh10-y6-s10':1,'bsh10-y7-s10':1,'bsh10-y8-s10':1,'bsh10-y9-s10':1,'bsh10-y10-s10':1,'bsh10-y11-s10':1,'bsh10-y12-s10':1,'bsh10-y13-s10':1,'bsh10-y14-s10':1,'bsh10-y15-s10':1,'bsh10-y16-s10':1,'bsh10-y17-s10':1,'bsh10-y18-s10':1},
    "Ona tili#s11": {'auth-ona-m11-1-s11':1,'auth-ona-m11-2-s11':1,'auth-ona-m11-3-s11':1,'auth-ona-m11-4-s11':1,'auth-ona-m11-5-s11':1,'auth-ona-d11-1-s11':1,'auth-ona-d11-2-s11':1,'auth-ona-d11-3-s11':1,'auth-ona-d11-4-s11':1,'auth-ona-d11-6-s11':1,'auth-ona-d11-7-s11':1,'auth-ona-d11-8-s11':1,'auth-ona-d11-9-s11':1,'auth-ona-d11-10-s11':1,'auth-ona-d11-12-s11':1,'auth-ona-d11-15-s11':1,'auth-ona-d11-16-s11':1,'auth-ona-d11-17-s11':1,'auth-ona-d11-22-s11':1,'auth-ona-d11-26-s11':1,'auth-ona-d11-29-s11':1,'auth-ona-d11-31-s11':1,'auth-ona-d11-33-s11':1},
    "Matematika#s11": {'auth-mat-m11-1-s11':1,'auth-mat-m11-2-s11':1,'auth-mat-m11-3-s11':1,'auth-mat-m11-4-s11':1,'auth-mat-m11-5-s11':1,'auth-mat-d11-1-s11':1,'auth-mat-d11-2-s11':1,'auth-mat-d11-3-s11':1,'auth-mat-d11-6-s11':1,'auth-mat-d11-7-s11':1,'auth-mat-d11-9-s11':1,'auth-mat-d11-10-s11':1,'auth-mat-d11-12-s11':1,'auth-mat-d11-13-s11':1,'auth-mat-d11-14-s11':1,'auth-mat-d11-16-s11':1,'auth-mat-d11-19-s11':1,'auth-mat-d11-21-s11':1,'auth-mat-d11-23-s11':1,'auth-mat-d11-24-s11':1,'auth-mat-d11-25-s11':1,'auth-mat-d11-30-s11':1,'auth-mat-d11-35-s11':1},
    "Informatika#s11": {'auth-inf-m11-1-s11':1,'auth-inf-m11-2-s11':1,'auth-inf-m11-3-s11':1,'auth-inf-m11-4-s11':1,'auth-inf-m11-5-s11':1,'auth-inf-d11-1-s11':1,'auth-inf-d11-2-s11':1,'auth-inf-d11-3-s11':1,'auth-inf-d11-7-s11':1,'auth-inf-d11-8-s11':1,'auth-inf-d11-9-s11':1,'auth-inf-d11-10-s11':1,'auth-inf-d11-11-s11':1,'auth-inf-d11-15-s11':1,'auth-inf-d11-16-s11':1,'auth-inf-d11-17-s11':1,'auth-inf-d11-19-s11':1,'auth-inf-d11-20-s11':1,'auth-inf-d11-21-s11':1,'auth-inf-d11-22-s11':1,'auth-inf-d11-24-s11':1,'auth-inf-d11-27-s11':1,'auth-inf-d11-31-s11':1},
    "English#s11": {'auth-eng-m11-1-s11':1,'auth-eng-m11-2-s11':1,'auth-eng-m11-3-s11':1,'auth-eng-m11-4-s11':1,'auth-eng-m11-5-s11':1,'auth-eng-d11-1-s11':1,'auth-eng-d11-2-s11':1,'auth-eng-d11-3-s11':1,'auth-eng-d11-4-s11':1,'auth-eng-d11-6-s11':1,'auth-eng-d11-7-s11':1,'auth-eng-d11-9-s11':1,'auth-eng-d11-11-s11':1,'auth-eng-d11-12-s11':1,'auth-eng-d11-14-s11':1,'auth-eng-d11-15-s11':1,'auth-eng-d11-18-s11':1,'auth-eng-d11-19-s11':1,'auth-eng-d11-21-s11':1,'auth-eng-d11-22-s11':1,'auth-eng-d11-23-s11':1,'auth-eng-d11-24-s11':1,'auth-eng-d11-26-s11':1,'auth-eng-d11-27-s11':1},
    "Nemis tili#s11": {'auth-nem-m11-1-s11':1,'auth-nem-m11-2-s11':1,'auth-nem-m11-3-s11':1,'auth-nem-m11-4-s11':1,'auth-nem-m11-5-s11':1,'auth-nem-d11-1-s11':1,'auth-nem-d11-2-s11':1,'auth-nem-d11-3-s11':1,'auth-nem-d11-4-s11':1,'auth-nem-d11-5-s11':1,'auth-nem-d11-7-s11':1,'auth-nem-d11-8-s11':1,'auth-nem-d11-9-s11':1,'auth-nem-d11-10-s11':1,'auth-nem-d11-11-s11':1,'auth-nem-d11-12-s11':1,'auth-nem-d11-13-s11':1,'auth-nem-d11-14-s11':1,'auth-nem-d11-15-s11':1,'auth-nem-d11-16-s11':1,'auth-nem-d11-17-s11':1,'auth-nem-d11-18-s11':1,'auth-nem-d11-19-s11':1,'auth-nem-d11-20-s11':1},
    "Fransuz tili#s11": {'auth-fra-m11-1-s11':1,'auth-fra-m11-2-s11':1,'auth-fra-m11-3-s11':1,'auth-fra-m11-4-s11':1,'auth-fra-m11-5-s11':1,'auth-fra-d11-1-s11':1,'auth-fra-d11-2-s11':1,'auth-fra-d11-3-s11':1,'auth-fra-d11-4-s11':1,'auth-fra-d11-5-s11':1,'auth-fra-d11-6-s11':1,'auth-fra-d11-7-s11':1,'auth-fra-d11-8-s11':1,'auth-fra-d11-9-s11':1,'auth-fra-d11-10-s11':1,'auth-fra-d11-11-s11':1,'auth-fra-d11-12-s11':1,'auth-fra-d11-13-s11':1,'auth-fra-d11-14-s11':1,'auth-fra-d11-15-s11':1,'auth-fra-d11-16-s11':1,'auth-fra-d11-17-s11':1,'auth-fra-d11-18-s11':1,'auth-fra-d11-19-s11':1,'auth-fra-d11-20-s11':1},
    "Texnologiya#s11": {'auth-tex-m11-1-s11':1,'auth-tex-m11-2-s11':1,'auth-tex-m11-3-s11':1,'auth-tex-m11-4-s11':1,'auth-tex-m11-5-s11':1,'auth-tex-d11-2-s11':1,'auth-tex-d11-4-s11':1,'auth-tex-d11-7-s11':1,'auth-tex-d11-8-s11':1,'auth-tex-d11-9-s11':1,'auth-tex-d11-10-s11':1,'auth-tex-d11-11-s11':1,'auth-tex-d11-12-s11':1,'auth-tex-d11-13-s11':1,'auth-tex-d11-14-s11':1,'auth-tex-d11-15-s11':1,'auth-tex-d11-16-s11':1,'auth-tex-d11-17-s11':1,'auth-tex-d11-18-s11':1,'auth-tex-d11-19-s11':1,'auth-tex-d11-20-s11':1},
    "Tasviriy san'at#s11": {'auth-tas-m11-1-s11':1,'auth-tas-m11-2-s11':1,'auth-tas-m11-3-s11':1,'auth-tas-m11-4-s11':1,'auth-tas-m11-5-s11':1,'auth-tas-d11-3-s11':1,'auth-tas-d11-4-s11':1,'auth-tas-d11-5-s11':1,'auth-tas-d11-6-s11':1,'auth-tas-d11-7-s11':1,'auth-tas-d11-8-s11':1,'auth-tas-d11-9-s11':1,'auth-tas-d11-10-s11':1,'auth-tas-d11-11-s11':1,'auth-tas-d11-12-s11':1,'auth-tas-d11-14-s11':1,'auth-tas-d11-15-s11':1,'auth-tas-d11-16-s11':1,'auth-tas-d11-17-s11':1,'auth-tas-d11-18-s11':1,'auth-tas-d11-19-s11':1,'auth-tas-d11-20-s11':1},
    "Rus tili#s11": {'auth-rus-m11-1-s11':1,'auth-rus-m11-2-s11':1,'auth-rus-m11-3-s11':1,'auth-rus-m11-5-s11':1,'auth-rus-d11-1-s11':1,'auth-rus-d11-2-s11':1,'auth-rus-d11-3-s11':1,'auth-rus-d11-5-s11':1,'auth-rus-d11-6-s11':1,'auth-rus-d11-7-s11':1,'auth-rus-d11-8-s11':1,'auth-rus-d11-9-s11':1,'auth-rus-d11-10-s11':1,'auth-rus-d11-11-s11':1,'auth-rus-d11-12-s11':1,'auth-rus-d11-14-s11':1,'auth-rus-d11-16-s11':1,'auth-rus-d11-17-s11':1,'auth-rus-d11-18-s11':1,'auth-rus-d11-19-s11':1,'auth-rus-d11-21-s11':1,'auth-rus-d11-23-s11':1,'auth-rus-d11-27-s11':1,'auth-rus-d11-29-s11':1,'auth-rus-d11-31-s11':1},
    "Boshlang'ich ta'lim#s11": {'auth-bosh-m11-1-s11':1,'auth-bosh-m11-2-s11':1,'auth-bosh-m11-3-s11':1,'auth-bosh-m11-4-s11':1,'auth-bosh-d11-1-s11':1,'auth-bosh-d11-3-s11':1,'auth-bosh-d11-4-s11':1,'auth-bosh-d11-5-s11':1,'auth-bosh-d11-6-s11':1,'auth-bosh-d11-7-s11':1,'auth-bosh-d11-8-s11':1,'auth-bosh-d11-9-s11':1,'auth-bosh-d11-11-s11':1,'auth-bosh-d11-12-s11':1,'auth-bosh-d11-13-s11':1,'auth-bosh-d11-14-s11':1,'auth-bosh-d11-15-s11':1,'auth-bosh-d11-16-s11':1,'auth-bosh-d11-17-s11':1,'auth-bosh-d11-21-s11':1},
    "Biologiya#s12": {'auth-bio-m12-2-s12':1,'auth-bio-m12-3-s12':1,'auth-bio-m12-4-s12':1,'auth-bio-m12-5-s12':1,'auth-bio-d12-1-s12':1,'auth-bio-d12-2-s12':1,'auth-bio-d12-3-s12':1,'auth-bio-d12-4-s12':1,'auth-bio-d12-5-s12':1,'auth-bio-d12-7-s12':1,'auth-bio-d12-8-s12':1,'auth-bio-d12-9-s12':1,'auth-bio-d12-10-s12':1,'auth-bio-d12-11-s12':1,'auth-bio-d12-12-s12':1,'auth-bio-d12-13-s12':1,'auth-bio-d12-14-s12':1,'auth-bio-d12-15-s12':1,'auth-bio-d12-16-s12':1,'auth-bio-d12-17-s12':1,'auth-bio-d12-19-s12':1,'auth-bio-d12-22-s12':1,'auth-bio-d12-24-s12':1,'auth-bio-d12-25-s12':1,'auth-bio-d12-26-s12':1,'auth-bio-d12-27-s12':1,'auth-bio-d12-28-s12':1},
    "Kimyo#s12": {'auth-kim-m12-2-s12':1,'auth-kim-m12-4-s12':1,'auth-kim-m12-5-s12':1,'auth-kim-d12-1-s12':1,'auth-kim-d12-2-s12':1,'auth-kim-d12-3-s12':1,'auth-kim-d12-4-s12':1,'auth-kim-d12-5-s12':1,'auth-kim-d12-6-s12':1,'auth-kim-d12-7-s12':1,'auth-kim-d12-8-s12':1,'auth-kim-d12-9-s12':1,'auth-kim-d12-10-s12':1,'auth-kim-d12-11-s12':1,'auth-kim-d12-12-s12':1,'auth-kim-d12-13-s12':1,'auth-kim-d12-14-s12':1,'auth-kim-d12-15-s12':1,'auth-kim-d12-16-s12':1,'auth-kim-d12-17-s12':1,'auth-kim-d12-18-s12':1,'auth-kim-d12-19-s12':1,'auth-kim-d12-20-s12':1,'auth-kim-d12-21-s12':1,'auth-kim-d12-22-s12':1,'auth-kim-d12-23-s12':1,'auth-kim-d12-24-s12':1,'auth-kim-d12-26-s12':1,'auth-kim-d12-29-s12':1},
    "Fizika#s12": {'auth-fiz-m12-1-s12':1,'auth-fiz-m12-2-s12':1,'auth-fiz-m12-3-s12':1,'auth-fiz-m12-4-s12':1,'auth-fiz-m12-5-s12':1,'auth-fiz-d12-1-s12':1,'auth-fiz-d12-2-s12':1,'auth-fiz-d12-3-s12':1,'auth-fiz-d12-4-s12':1,'auth-fiz-d12-5-s12':1,'auth-fiz-d12-6-s12':1,'auth-fiz-d12-7-s12':1,'auth-fiz-d12-8-s12':1,'auth-fiz-d12-9-s12':1,'auth-fiz-d12-10-s12':1,'auth-fiz-d12-11-s12':1,'auth-fiz-d12-12-s12':1,'auth-fiz-d12-13-s12':1,'auth-fiz-d12-14-s12':1,'auth-fiz-d12-15-s12':1,'auth-fiz-d12-16-s12':1,'auth-fiz-d12-17-s12':1,'auth-fiz-d12-18-s12':1,'auth-fiz-d12-19-s12':1,'auth-fiz-d12-20-s12':1,'auth-fiz-d12-21-s12':1,'auth-fiz-d12-22-s12':1,'auth-fiz-d12-23-s12':1,'auth-fiz-d12-24-s12':1,'auth-fiz-d12-25-s12':1,'auth-fiz-d12-26-s12':1,'auth-fiz-d12-27-s12':1,'auth-fiz-d12-28-s12':1,'auth-fiz-d12-34-s12':1},
    "Geografiya#s12": {'auth-geo-m12-3-s12':1,'auth-geo-m12-4-s12':1,'auth-geo-m12-5-s12':1,'auth-geo-d12-1-s12':1,'auth-geo-d12-2-s12':1,'auth-geo-d12-3-s12':1,'auth-geo-d12-4-s12':1,'auth-geo-d12-5-s12':1,'auth-geo-d12-6-s12':1,'auth-geo-d12-7-s12':1,'auth-geo-d12-8-s12':1,'auth-geo-d12-9-s12':1,'auth-geo-d12-10-s12':1,'auth-geo-d12-11-s12':1,'auth-geo-d12-12-s12':1,'auth-geo-d12-13-s12':1,'auth-geo-d12-14-s12':1,'auth-geo-d12-15-s12':1,'auth-geo-d12-16-s12':1,'auth-geo-d12-17-s12':1,'auth-geo-d12-18-s12':1,'auth-geo-d12-19-s12':1,'auth-geo-d12-20-s12':1,'auth-geo-d12-21-s12':1,'auth-geo-d12-22-s12':1,'auth-geo-d12-23-s12':1,'auth-geo-d12-24-s12':1,'auth-geo-d12-25-s12':1,'auth-geo-d12-26-s12':1,'auth-geo-d12-27-s12':1,'auth-geo-d12-28-s12':1,'auth-geo-d12-29-s12':1},
    "Iqtisodiy bilim asoslari#s12": {'auth-iqt-m12-1-s12':1,'auth-iqt-m12-2-s12':1,'auth-iqt-m12-3-s12':1,'auth-iqt-m12-4-s12':1,'auth-iqt-m12-5-s12':1,'auth-iqt-d12-1-s12':1,'auth-iqt-d12-2-s12':1,'auth-iqt-d12-3-s12':1,'auth-iqt-d12-4-s12':1,'auth-iqt-d12-5-s12':1,'auth-iqt-d12-6-s12':1,'auth-iqt-d12-7-s12':1,'auth-iqt-d12-8-s12':1,'auth-iqt-d12-9-s12':1,'auth-iqt-d12-10-s12':1,'auth-iqt-d12-11-s12':1,'auth-iqt-d12-12-s12':1,'auth-iqt-d12-13-s12':1,'auth-iqt-d12-14-s12':1,'auth-iqt-d12-15-s12':1},
    "Tadbirkorlik asoslari#s12": {'auth-tad-m12-1-s12':1,'auth-tad-m12-2-s12':1,'auth-tad-m12-3-s12':1,'auth-tad-m12-4-s12':1,'auth-tad-m12-5-s12':1,'auth-tad-d12-1-s12':1,'auth-tad-d12-2-s12':1,'auth-tad-d12-3-s12':1,'auth-tad-d12-4-s12':1,'auth-tad-d12-5-s12':1,'auth-tad-d12-6-s12':1,'auth-tad-d12-7-s12':1,'auth-tad-d12-8-s12':1,'auth-tad-d12-9-s12':1,'auth-tad-d12-10-s12':1,'auth-tad-d12-11-s12':1,'auth-tad-d12-12-s12':1,'auth-tad-d12-13-s12':1,'auth-tad-d12-14-s12':1,'auth-tad-d12-15-s12':1},
    "Tarix#s12": {'auth-tar-m12-2-s12':1,'auth-tar-m12-3-s12':1,'auth-tar-m12-4-s12':1,'auth-tar-m12-5-s12':1,'auth-tar-d12-1-s12':1,'auth-tar-d12-2-s12':1,'auth-tar-d12-4-s12':1,'auth-tar-d12-5-s12':1,'auth-tar-d12-7-s12':1,'auth-tar-d12-8-s12':1,'auth-tar-d12-9-s12':1,'auth-tar-d12-10-s12':1,'auth-tar-d12-11-s12':1,'auth-tar-d12-12-s12':1,'auth-tar-d12-13-s12':1,'auth-tar-d12-14-s12':1,'auth-tar-d12-16-s12':1,'auth-tar-d12-17-s12':1,'auth-tar-d12-18-s12':1,'auth-tar-d12-19-s12':1,'auth-tar-d12-20-s12':1,'auth-tar-d12-21-s12':1,'auth-tar-d12-22-s12':1,'auth-tar-d12-23-s12':1,'auth-tar-d12-24-s12':1,'auth-tar-d12-25-s12':1,'auth-tar-d12-26-s12':1,'auth-tar-d12-28-s12':1,'auth-tar-d12-30-s12':1},
    "Huquq#s12": {'auth-huq-m12-1-s12':1,'auth-huq-m12-3-s12':1,'auth-huq-m12-4-s12':1,'auth-huq-d12-1-s12':1,'auth-huq-d12-2-s12':1,'auth-huq-d12-3-s12':1,'auth-huq-d12-4-s12':1,'auth-huq-d12-5-s12':1,'auth-huq-d12-6-s12':1,'auth-huq-d12-7-s12':1,'auth-huq-d12-8-s12':1,'auth-huq-d12-9-s12':1,'auth-huq-d12-10-s12':1,'auth-huq-d12-11-s12':1,'auth-huq-d12-12-s12':1,'auth-huq-d12-13-s12':1,'auth-huq-d12-14-s12':1,'auth-huq-d12-15-s12':1,'auth-huq-d12-16-s12':1,'auth-huq-d12-17-s12':1,'auth-huq-d12-18-s12':1,'auth-huq-d12-19-s12':1,'auth-huq-d12-20-s12':1,'auth-huq-d12-21-s12':1,'auth-huq-d12-22-s12':1,'auth-huq-d12-23-s12':1,'auth-huq-d12-24-s12':1,'auth-huq-d12-25-s12':1,'auth-huq-d12-26-s12':1,'auth-huq-d12-27-s12':1,'auth-huq-d12-28-s12':1,'auth-huq-d12-29-s12':1,'auth-huq-d12-30-s12':1},
    "Tarbiya#s12": {'auth-tarb-m12-2-s12':1,'auth-tarb-m12-3-s12':1,'auth-tarb-m12-4-s12':1,'auth-tarb-m12-5-s12':1,'auth-tarb-d12-1-s12':1,'auth-tarb-d12-2-s12':1,'auth-tarb-d12-3-s12':1,'auth-tarb-d12-4-s12':1,'auth-tarb-d12-5-s12':1,'auth-tarb-d12-6-s12':1,'auth-tarb-d12-7-s12':1,'auth-tarb-d12-8-s12':1,'auth-tarb-d12-9-s12':1,'auth-tarb-d12-10-s12':1,'auth-tarb-d12-11-s12':1,'auth-tarb-d12-12-s12':1,'auth-tarb-d12-13-s12':1,'auth-tarb-d12-14-s12':1,'auth-tarb-d12-15-s12':1,'auth-tarb-d12-21-s12':1},
    "Ona tili#s12": {'auth-ona-m12-1-s12':1,'auth-ona-m12-2-s12':1,'auth-ona-m12-3-s12':1,'auth-ona-m12-4-s12':1,'auth-ona-m12-5-s12':1,'auth-ona-d12-1-s12':1,'auth-ona-d12-5-s12':1,'auth-ona-d12-6-s12':1,'auth-ona-d12-8-s12':1,'auth-ona-d12-9-s12':1,'auth-ona-d12-13-s12':1,'auth-ona-d12-15-s12':1,'auth-ona-d12-16-s12':1,'auth-ona-d12-17-s12':1,'auth-ona-d12-18-s12':1,'auth-ona-d12-19-s12':1,'auth-ona-d12-20-s12':1,'auth-ona-d12-21-s12':1,'auth-ona-d12-22-s12':1,'auth-ona-d12-24-s12':1,'auth-ona-d12-25-s12':1,'auth-ona-d12-26-s12':1,'auth-ona-d12-27-s12':1,'auth-ona-d12-29-s12':1,'auth-ona-d12-30-s12':1,'auth-ona-d12-32-s12':1,'auth-ona-d12-33-s12':1},
    "Matematika#s12": {'auth-mat-m12-1-s12':1,'auth-mat-m12-2-s12':1,'auth-mat-m12-3-s12':1,'auth-mat-m12-4-s12':1,'auth-mat-m12-5-s12':1,'auth-mat-d12-1-s12':1,'auth-mat-d12-2-s12':1,'auth-mat-d12-3-s12':1,'auth-mat-d12-4-s12':1,'auth-mat-d12-5-s12':1,'auth-mat-d12-6-s12':1,'auth-mat-d12-7-s12':1,'auth-mat-d12-8-s12':1,'auth-mat-d12-9-s12':1,'auth-mat-d12-10-s12':1,'auth-mat-d12-11-s12':1,'auth-mat-d12-12-s12':1,'auth-mat-d12-13-s12':1,'auth-mat-d12-14-s12':1,'auth-mat-d12-15-s12':1,'auth-mat-d12-16-s12':1,'auth-mat-d12-17-s12':1,'auth-mat-d12-18-s12':1,'auth-mat-d12-19-s12':1,'auth-mat-d12-20-s12':1,'auth-mat-d12-21-s12':1,'auth-mat-d12-22-s12':1,'auth-mat-d12-23-s12':1,'auth-mat-d12-24-s12':1,'auth-mat-d12-25-s12':1,'auth-mat-d12-26-s12':1,'auth-mat-d12-27-s12':1,'auth-mat-d12-28-s12':1,'auth-mat-d12-29-s12':1,'auth-mat-d12-32-s12':1,'auth-mat-d12-34-s12':1,'auth-mat-d12-35-s12':1},
    "Informatika#s12": {'auth-inf-m12-1-s12':1,'auth-inf-m12-2-s12':1,'auth-inf-m12-3-s12':1,'auth-inf-m12-4-s12':1,'auth-inf-m12-5-s12':1,'auth-inf-d12-1-s12':1,'auth-inf-d12-2-s12':1,'auth-inf-d12-3-s12':1,'auth-inf-d12-4-s12':1,'auth-inf-d12-5-s12':1,'auth-inf-d12-7-s12':1,'auth-inf-d12-8-s12':1,'auth-inf-d12-9-s12':1,'auth-inf-d12-10-s12':1,'auth-inf-d12-11-s12':1,'auth-inf-d12-12-s12':1,'auth-inf-d12-13-s12':1,'auth-inf-d12-14-s12':1,'auth-inf-d12-15-s12':1,'auth-inf-d12-19-s12':1,'auth-inf-d12-20-s12':1,'auth-inf-d12-21-s12':1,'auth-inf-d12-22-s12':1,'auth-inf-d12-23-s12':1,'auth-inf-d12-24-s12':1,'auth-inf-d12-25-s12':1,'auth-inf-d12-26-s12':1,'auth-inf-d12-27-s12':1,'auth-inf-d12-28-s12':1,'auth-inf-d12-29-s12':1,'auth-inf-d12-31-s12':1,'auth-inf-d12-33-s12':1,'auth-inf-d12-34-s12':1,'auth-inf-d12-35-s12':1},
    "English#s12": {'auth-eng-m12-1-s12':1,'auth-eng-m12-2-s12':1,'auth-eng-m12-3-s12':1,'auth-eng-m12-4-s12':1,'auth-eng-m12-5-s12':1,'auth-eng-d12-1-s12':1,'auth-eng-d12-2-s12':1,'auth-eng-d12-3-s12':1,'auth-eng-d12-4-s12':1,'auth-eng-d12-5-s12':1,'auth-eng-d12-6-s12':1,'auth-eng-d12-7-s12':1,'auth-eng-d12-8-s12':1,'auth-eng-d12-9-s12':1,'auth-eng-d12-10-s12':1,'auth-eng-d12-11-s12':1,'auth-eng-d12-12-s12':1,'auth-eng-d12-13-s12':1,'auth-eng-d12-14-s12':1,'auth-eng-d12-15-s12':1,'auth-eng-d12-16-s12':1,'auth-eng-d12-17-s12':1,'auth-eng-d12-18-s12':1,'auth-eng-d12-19-s12':1,'auth-eng-d12-20-s12':1,'auth-eng-d12-21-s12':1,'auth-eng-d12-22-s12':1,'auth-eng-d12-23-s12':1,'auth-eng-d12-24-s12':1,'auth-eng-d12-25-s12':1,'auth-eng-d12-26-s12':1,'auth-eng-d12-27-s12':1,'auth-eng-d12-28-s12':1,'auth-eng-d12-29-s12':1,'auth-eng-d12-30-s12':1,'auth-eng-d12-31-s12':1,'auth-eng-d12-32-s12':1,'auth-eng-d12-33-s12':1,'auth-eng-d12-34-s12':1,'auth-eng-d12-35-s12':1},
    "Nemis tili#s12": {'auth-nem-m12-1-s12':1,'auth-nem-m12-2-s12':1,'auth-nem-m12-3-s12':1,'auth-nem-m12-4-s12':1,'auth-nem-m12-5-s12':1,'auth-nem-d12-1-s12':1,'auth-nem-d12-2-s12':1,'auth-nem-d12-3-s12':1,'auth-nem-d12-4-s12':1,'auth-nem-d12-5-s12':1,'auth-nem-d12-6-s12':1,'auth-nem-d12-7-s12':1,'auth-nem-d12-8-s12':1,'auth-nem-d12-9-s12':1,'auth-nem-d12-10-s12':1,'auth-nem-d12-11-s12':1,'auth-nem-d12-12-s12':1,'auth-nem-d12-13-s12':1,'auth-nem-d12-14-s12':1,'auth-nem-d12-15-s12':1,'auth-nem-d12-17-s12':1,'auth-nem-d12-18-s12':1,'auth-nem-d12-19-s12':1,'auth-nem-d12-20-s12':1},
    "Fransuz tili#s12": {'auth-fra-m12-1-s12':1,'auth-fra-m12-2-s12':1,'auth-fra-m12-3-s12':1,'auth-fra-m12-4-s12':1,'auth-fra-m12-5-s12':1,'auth-fra-d12-1-s12':1,'auth-fra-d12-2-s12':1,'auth-fra-d12-3-s12':1,'auth-fra-d12-4-s12':1,'auth-fra-d12-5-s12':1,'auth-fra-d12-6-s12':1,'auth-fra-d12-7-s12':1,'auth-fra-d12-8-s12':1,'auth-fra-d12-9-s12':1,'auth-fra-d12-10-s12':1,'auth-fra-d12-11-s12':1,'auth-fra-d12-12-s12':1,'auth-fra-d12-13-s12':1,'auth-fra-d12-14-s12':1,'auth-fra-d12-15-s12':1,'auth-fra-d12-16-s12':1,'auth-fra-d12-17-s12':1,'auth-fra-d12-18-s12':1,'auth-fra-d12-19-s12':1,'auth-fra-d12-20-s12':1},
    "Texnologiya#s12": {'auth-tex-m12-1-s12':1,'auth-tex-m12-2-s12':1,'auth-tex-m12-3-s12':1,'auth-tex-m12-4-s12':1,'auth-tex-m12-5-s12':1,'auth-tex-d12-1-s12':1,'auth-tex-d12-2-s12':1,'auth-tex-d12-3-s12':1,'auth-tex-d12-4-s12':1,'auth-tex-d12-5-s12':1,'auth-tex-d12-6-s12':1,'auth-tex-d12-7-s12':1,'auth-tex-d12-8-s12':1,'auth-tex-d12-9-s12':1,'auth-tex-d12-10-s12':1,'auth-tex-d12-11-s12':1,'auth-tex-d12-12-s12':1,'auth-tex-d12-13-s12':1,'auth-tex-d12-14-s12':1,'auth-tex-d12-15-s12':1,'auth-tex-d12-16-s12':1,'auth-tex-d12-18-s12':1,'auth-tex-d12-19-s12':1,'auth-tex-d12-20-s12':1},
    "Tasviriy san'at#s12": {'auth-tas-m12-1-s12':1,'auth-tas-m12-2-s12':1,'auth-tas-m12-3-s12':1,'auth-tas-m12-4-s12':1,'auth-tas-m12-5-s12':1,'auth-tas-d12-2-s12':1,'auth-tas-d12-3-s12':1,'auth-tas-d12-5-s12':1,'auth-tas-d12-6-s12':1,'auth-tas-d12-7-s12':1,'auth-tas-d12-8-s12':1,'auth-tas-d12-9-s12':1,'auth-tas-d12-10-s12':1,'auth-tas-d12-11-s12':1,'auth-tas-d12-12-s12':1,'auth-tas-d12-13-s12':1,'auth-tas-d12-14-s12':1,'auth-tas-d12-15-s12':1,'auth-tas-d12-16-s12':1,'auth-tas-d12-18-s12':1,'auth-tas-d12-19-s12':1,'auth-tas-d12-20-s12':1},
    "Boshlang'ich ta'lim#s12": {'auth-bosh-m12-1-s12':1,'auth-bosh-m12-2-s12':1,'auth-bosh-m12-3-s12':1,'auth-bosh-m12-4-s12':1,'auth-bosh-m12-5-s12':1,'auth-bosh-d12-1-s12':1,'auth-bosh-d12-2-s12':1,'auth-bosh-d12-3-s12':1,'auth-bosh-d12-4-s12':1,'auth-bosh-d12-5-s12':1,'auth-bosh-d12-6-s12':1,'auth-bosh-d12-7-s12':1,'auth-bosh-d12-8-s12':1,'auth-bosh-d12-9-s12':1,'auth-bosh-d12-10-s12':1,'auth-bosh-d12-11-s12':1,'auth-bosh-d12-12-s12':1,'auth-bosh-d12-13-s12':1,'auth-bosh-d12-14-s12':1,'auth-bosh-d12-15-s12':1,'auth-bosh-d12-17-s12':1,'auth-bosh-d12-18-s12':1,'auth-bosh-d12-19-s12':1,'auth-bosh-d12-20-s12':1},
    "Rus tili#s12": {'auth-rus-m12-1-s12':1,'auth-rus-m12-2-s12':1,'auth-rus-m12-3-s12':1,'auth-rus-m12-4-s12':1,'auth-rus-m12-5-s12':1,'auth-rus-d12-1-s12':1,'auth-rus-d12-2-s12':1,'auth-rus-d12-4-s12':1,'auth-rus-d12-5-s12':1,'auth-rus-d12-6-s12':1,'auth-rus-d12-7-s12':1,'auth-rus-d12-10-s12':1,'auth-rus-d12-11-s12':1,'auth-rus-d12-12-s12':1,'auth-rus-d12-14-s12':1,'auth-rus-d12-16-s12':1,'auth-rus-d12-17-s12':1,'auth-rus-d12-18-s12':1,'auth-rus-d12-19-s12':1,'auth-rus-d12-20-s12':1,'auth-rus-d12-21-s12':1,'auth-rus-d12-22-s12':1,'auth-rus-d12-25-s12':1,'auth-rus-d12-26-s12':1,'auth-rus-d12-30-s12':1,'auth-rus-d12-31-s12':1,'auth-rus-d12-32-s12':1,'auth-rus-d12-33-s12':1,'auth-rus-d12-34-s12':1,'auth-rus-d12-35-s12':1},
  };
  // session berilsa va u fanning joriy maşğulotidan farqli bölsa: eski maşğulot savollarining barçasi (havza çeklanmaydi)
  function hybridPool(subject, session) { var c = canonSubject(subject); if (!c) return null; var s = session == null ? sessionFor(c) : parseInt(session, 10); var p = s === sessionFor(c) ? HYBRID_POOL[c] : HYBRID_POOL[c + '#s' + s]; if (!p) return null; return Array.isArray(p) ? p : Object.keys(p); }
  // session berilsa: faqat fanning joriy case-maşğulotida aralaş format (eski 5-maşğulot banki aralaş emas)
  // 5-maşğulotda ham aralaş format bölgan fanlar (6-maşğulotga ötgaç qoldirilgan 5-maşğulot ham aralaş qoladi)
  var HYBRID_OLD = { 'Ona tili': 15, "Boshlang'ich ta'lim": 15, 'Rus tili': 15 };
  function hybridCount(subject, session) { var c = canonSubject(subject); if (!c) return 0; var s = parseInt(session, 10); if (session != null && s !== sessionFor(c)) return HYBRID[c + '#s' + s] || (s === SESSION && HYBRID_OLD[c]) || 0; return HYBRID[c] || 0; }
  function timeLimitFor(subject, session) { return TIME_LIMIT_MIN + hybridCount(subject, session); }
  // Fanning asosiy maşğulotidan boşqa maşğulot: "Fan#sN" banki bilan ötkaziladi (qoldirilgan 5-maşğulot "Fan#s5", keyingi 7-maşğulot "Fan#s7")
  function oldBank(c, session) { var s = parseInt(session, 10); return (c && s && s !== sessionFor(c) && bank() && bank()[c + '#s' + s]) || null; }
  function applies(subject, session) {
    var c = canonSubject(subject);
    return !!c && !!bank() && ((parseInt(session, 10) === sessionFor(c) && !!bank()[c]) || !!oldBank(c, session));
  }

  // ---- deterministik tasodifiylik: F.I.Sh. + fan + mashg'ulot ----
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function normName(n) {
    return String(n || '').toLowerCase().replace(/[ʻʼ‘’`´']/g, '').replace(/\s+/g, ' ').trim();
  }

  function build(info) {
    var subj = canonSubject(info.subject);
    var old = oldBank(subj, info.session);
    var blocks = old || bank()[subj];
    var base = normName(info.name) + '|' + subj + '|s' + (old ? parseInt(info.session, 10) : sessionFor(subj));
    var out = [];
    // har bir o'qituvchi uchun bloklar tartibi har xil (qo'shni o'qituvchilarda birinchi topshiriq farq qiladi)
    var bord = blocks.map(function (_, i) { return i; });
    var rb = rng(hash(base + '|blocks'));
    for (var z = bord.length - 1; z > 0; z--) { var y = Math.floor(rb() * (z + 1)); var tt = bord[z]; bord[z] = bord[y]; bord[y] = tt; }
    bord.forEach(function (bidx, bi) {
      var b = blocks[bidx];
      var vi = hash(base + '|' + b.key) % b.variants.length;
      var v = b.variants[vi];
      v.items.forEach(function (it, ii) {
        var q = {
          id: it.id, isCase: true, ctype: it.t, caseId: v.id, caseText: v.case, caseDomain: v.domain,
          blockKey: b.key, blockIdx: bi, itemIdx: ii, topic: b.title, grade: 'Case', question: it.q, answer: ''
        };
        if (it.t === 'mcq') {
          var keys = ['A', 'B', 'C', 'D'];
          var r = rng(hash(base + '|' + it.id));
          var order = keys.slice();
          for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
          q.options = {}; q.map = {}; q.w = {};
          order.forEach(function (orig, pos) {
            var L = keys[pos];
            q.options[L] = it.o[orig]; q.map[L] = orig; q.w[L] = it.w[orig];
          });
          // eng yaxshi javob (ko'rsatilgan harfda)
          keys.forEach(function (L) { if (q.w[L] === 1 && !q.answer) q.answer = L; });
        }
        out.push(q);
      });
    });
    return out;
  }

  // ---- matnni normallashtirish (kirill -> lotin) va rubrika bo'yicha baholash ----
  var CYR = { 'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'j','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'x','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ў':'o','қ':'q','ғ':'g','ҳ':'h','ӧ':'o','ö':'o','ş':'sh','ç':'ch','ğ':'g','ä':'a','ü':'u','ß':'ss','é':'e','è':'e','ê':'e','ë':'e','à':'a','â':'a','î':'i','ï':'i','ô':'o','û':'u','ù':'u','œ':'oe','æ':'ae','ÿ':'y' };
  function norm(t) {
    var s = String(t || '').toLowerCase();
    var o = '';
    for (var i = 0; i < s.length; i++) { var c = s[i]; o += (CYR[c] !== undefined ? CYR[c] : c); }
    return o.replace(/[ʻʼ‘’`´']/g, '').replace(/ʻ|ʼ/g, '');
  }
  function words(t) { return norm(t).split(/[^a-z0-9%]+/).filter(Boolean); }

  function rubricFor(blockKey) {
    var bk = bank();
    var any = null;
    Object.keys(bk).some(function (s) { return bk[s].some(function (b) { if (b.key === blockKey) { any = b.rubric; return true; } }); });
    return any || [];
  }

  var NEG = { emas: 1, yoq: 1, yoqdir: 1, qilmayman: 1, bermayman: 1, olmayman: 1, kerakmas: 1, shartemas: 1, otkazmayman: 1, qoymayman: 1, net: 1, ne: 1, nelzya: 1, bez: 1, not: 1, dont: 1, never: 1, nicht: 1, kein: 1, keine: 1, keinen: 1, pas: 1, jamais: 1 };
  // javobni 1)-4) bandlarga bo'lish (mezon i -> i-band)
  function splitParts(text) {
    var re = /(?:^|[\s;:.,!?])([1-4])\s*[\)\.:]/g, m, marks = [];
    while ((m = re.exec(text)) !== null) {
      var n = +m[1];
      if (n === marks.length + 1) marks.push({ n: n, at: m.index + m[0].length });
    }
    if (marks.length < 4) return null;
    var parts = [];
    for (var k = 0; k < 4; k++) parts.push(text.slice(marks[k].at, k < 3 ? marks[k + 1].at : text.length));
    return parts;
  }
  // Yozma topshiriq 1)–4) bandlar bilan yozilishi kerakmi (differensiatsiya topshirig'ida bandlar yo'q)
  function needsParts(q) { return !!q && q.ctype !== 'mcq' && String(q.blockKey || '').replace(/^(ona|bsh|rus|tar|huq|trb|bio|kim|fiz|geo|iqt|tad|mat|inf|eng|deu|fra|tex6|tas6|mus6|ona6|bsh6|rus6|tar7|huq7|trb7|bio7|kim7|fiz7|geo7|iqt7|tad7|ona7|mat7|inf7|eng7|deu7|fra7|tex7|tas7|mus7|tar8|huq8|trb8|rus7|bio8|kim8|fiz8|geo8|iqt8|tad8|bsh7|ona8|mat8|inf8|eng8|deu8|fra8|tex8|tas8|mus8|tar9|huq9|trb9|rus8|bio9|kim9|fiz9|geo9|iqt9|tad9|bsh8|ona9|mat9|inf9|eng9|deu9|fra9|tex9|tas9|mus9|tar10|huq10|trb10|bio10|kim10|fiz10|geo10|iqt10|tad10|rus9|bsh9|ona10|mat10|inf10|eng10|deu10|fra10|tex10|tas10|tar11|huq11|trb11|bio11|kim11|fiz11|geo11|iqt11|tad11|rus10|bsh10|ona11|mat11|inf11|eng11|deu11|fra11|tex11|tas11|rus11|bsh11|bio12|kim12|fiz12|geo12|iqt12|tad12|tar12|huq12|trb12|ona12|bsh12|mat12|inf12|eng12|deu12|fra12|tex12|tas12|rus12)_/, '') !== 'farq'; }
  // Har bir band holati: 'ok' (raqami bor va ichida matn yozilgan), 'empty' (raqami bor, matni yo'q), 'none' (raqami yo'q)
  function bandState(text) {
    text = String(text || '');
    var re = /(?:^|[\s;:.,!?])([1-4])\s*[\)\.:]/g, m, marks = [];
    while ((m = re.exec(text)) !== null) { if (+m[1] === marks.length + 1) marks.push({ start: m.index, at: m.index + m[0].length }); if (marks.length === 4) break; }
    var out = [];
    for (var k = 0; k < 4; k++) {
      if (k >= marks.length) { out.push('none'); continue; }
      var seg = text.slice(marks[k].at, k + 1 < marks.length ? marks[k + 1].start : text.length);
      out.push(/[A-Za-z\u00C0-\u024F\u0400-\u04FF]{2,}/.test(seg) ? 'ok' : 'empty');
    }
    return out;
  }
  // Matn bilan to'ldirilgan bandlar soni (0–4)
  function partMarks(text) { return bandState(text).filter(function (x) { return x === 'ok'; }).length; }
  // Band raqamlari (1) 2) 3) 4)) so'z hisoblanmaydi
  function stripMarks(text) { return String(text || '').replace(/(^|[\s;:.,!?])[1-4]\s*[\)\.:]/g, '$1 '); }
  // So'zlarni baholovchi bilan aynan bir xil sanash: band raqamlari va topshiriq matnidan ko'chirilgan 3 so'zli iboralar hisoblanmaydi
  function taskTri(taskText) {
    if (!taskText) return null;
    var T = words(taskText);
    if (T.length < 3) return null;
    var tri = {};
    for (var ti = 0; ti + 3 <= T.length; ti++) tri[T[ti] + ' ' + T[ti + 1] + ' ' + T[ti + 2]] = 1;
    return tri;
  }
  function countWords(text, taskText) { return dropCopied(words(stripMarks(text)), taskTri(taskText)).length; }
  function copiedWords(text, taskText) { var W = words(stripMarks(text)); return W.length - dropCopied(W, taskTri(taskText)).length; }
  var GENERIC = /^(oquvch|dars|mashgul|topshiriq|mezon|baho|baholash|natija|maqsad|sinf|kerak|boshqa|qanday|yozing|hamma|uchenik|urok|zadani|kriter|otsenk|rezultat|tsel|klass|nuzhno|drug|kak|napish|student|pupil|learner|lesson|teacher|criteri|assess|result|object|class|schuler|unterricht|lehrer|aufgab|klasse|eleve|lecon|cours|classe|tache|enseign)/;
  // aniq element: son yoki case matnidagi aniq so'z (mavzu, asbob, o'quvchi holati)
  function hasConcrete(partWords, caseWords) {
    for (var i = 0; i < partWords.length; i++) {
      var w = partWords[i];
      if (/[0-9]/.test(w)) return true;
      if (w.length >= 6 && !GENERIC.test(w) && caseWords[w.slice(0, 6)]) return true;
    }
    return false;
  }
  // bitta harf xatosiga (telefonda yozishdagi xato) chidamli o'zak solishtirish: dawiqa ~ daqiqa
  function lev1(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
    if (la === lb) return a.slice(i + 1) === b.slice(i + 1);
    if (la > lb) return a.slice(i + 1) === b.slice(i);
    return a.slice(i) === b.slice(i + 1);
  }
  function stemMatch(w, p) {
    if (w.indexOf(p) === 0) return true;
    if (p.length < 6) return false;
    return lev1(w.slice(0, p.length), p) || lev1(w.slice(0, p.length - 1), p);
  }
  function matchStems(c, W) {
    // c.s dagi nechta har xil o'zak W da uchraydi (inkor bo'lmagan holda)
    function negated(idx, len) {
      for (var k = idx + len; k < Math.min(W.length, idx + len + 3); k++) if (NEG[W[k]]) return true;
      return false;
    }
    var hit = 0, used = {};
    c.s.forEach(function (st) {
      var parts = words(st);
      if (!parts.length) return;
      for (var i = 0; i + parts.length <= W.length; i++) {
        var ok = true;
        for (var j = 0; j < parts.length; j++) {
          var p = parts[j], w = W[i + j];
          if ((parts.length === 1 && p.length <= 3) ? w !== p : !stemMatch(w, p)) { ok = false; break; }
        }
        if (ok && !negated(i, parts.length)) {
          hit++;
          for (var u = 0; u < parts.length; u++) used[i + u] = 1;
          return;
        }
      }
    });
    return { hit: hit, used: used };
  }
  // topshiriq matnidan ko'chirilgan (3 so'zli ketma-ketlik mos keladigan) so'zlarni olib tashlaydi; raqamlar qoladi
  function dropCopied(arr, tri) {
    if (!tri) return arr;
    var mark = {};
    for (var i = 0; i + 3 <= arr.length; i++) {
      if (tri[arr[i] + ' ' + arr[i + 1] + ' ' + arr[i + 2]]) { mark[i] = 1; mark[i + 1] = 1; mark[i + 2] = 1; }
    }
    return arr.filter(function (w, k) { return !mark[k] || /^[0-9]+$/.test(w); });
  }
  function scoreOpen(text, blockKey, caseText, taskText) {
    var rub = rubricFor(blockKey);
    var W = words(stripMarks(text));
    var tri = taskTri(taskText);
    var W0 = W.length;
    W = dropCopied(W, tri);
    var copyShare = W0 ? (W0 - W.length) / W0 : 0;
    // Ona tili va Boshlang'ich ta'lim: vaziyat matnini ko'chirib qo'yish (3 so'zli ketma-ketliklarning yarmidan ko'pi) — 0 ball
    var caseShare = 0;
    if (/^(ona|bsh|rus|tar|huq|trb|bio|kim|fiz|geo|iqt|tad|mat|inf|eng|deu|fra|tex6|tas6|mus6|ona6|bsh6|rus6|tar7|huq7|trb7|bio7|kim7|fiz7|geo7|iqt7|tad7|ona7|mat7|inf7|eng7|deu7|fra7|tex7|tas7|mus7|tar8|huq8|trb8|rus7|bio8|kim8|fiz8|geo8|iqt8|tad8|bsh7|ona8|mat8|inf8|eng8|deu8|fra8|tex8|tas8|mus8|tar9|huq9|trb9|rus8|bio9|kim9|fiz9|geo9|iqt9|tad9|bsh8|ona9|mat9|inf9|eng9|deu9|fra9|tex9|tas9|mus9|tar10|huq10|trb10|bio10|kim10|fiz10|geo10|iqt10|tad10|rus9|bsh9|ona10|mat10|inf10|eng10|deu10|fra10|tex10|tas10|tar11|huq11|trb11|bio11|kim11|fiz11|geo11|iqt11|tad11|rus10|bsh10|ona11|mat11|inf11|eng11|deu11|fra11|tex11|tas11|rus11|bsh11|bio12|kim12|fiz12|geo12|iqt12|tad12|tar12|huq12|trb12|ona12|bsh12|mat12|inf12|eng12|deu12|fra12|tex12|tas12|rus12)_/.test(String(blockKey)) && caseText && W.length) {
      var CT = words(caseText), ctri = {}, cm = {};
      for (var ci = 0; ci + 3 <= CT.length; ci++) ctri[CT[ci] + ' ' + CT[ci + 1] + ' ' + CT[ci + 2]] = 1;
      for (var cj = 0; cj + 3 <= W.length; cj++) if (ctri[W[cj] + ' ' + W[cj + 1] + ' ' + W[cj + 2]]) { cm[cj] = 1; cm[cj + 1] = 1; cm[cj + 2] = 1; }
      caseShare = Object.keys(cm).length / W.length;
    }
    var parts = splitParts(text);
    var numbered = String(blockKey).replace(/^(ona|bsh|rus|tar|huq|trb|bio|kim|fiz|geo|iqt|tad|mat|inf|eng|deu|fra|tex6|tas6|mus6|ona6|bsh6|rus6|tar7|huq7|trb7|bio7|kim7|fiz7|geo7|iqt7|tad7|ona7|mat7|inf7|eng7|deu7|fra7|tex7|tas7|mus7|tar8|huq8|trb8|rus7|bio8|kim8|fiz8|geo8|iqt8|tad8|bsh7|ona8|mat8|inf8|eng8|deu8|fra8|tex8|tas8|mus8|tar9|huq9|trb9|rus8|bio9|kim9|fiz9|geo9|iqt9|tad9|bsh8|ona9|mat9|inf9|eng9|deu9|fra9|tex9|tas9|mus9|tar10|huq10|trb10|bio10|kim10|fiz10|geo10|iqt10|tad10|rus9|bsh9|ona10|mat10|inf10|eng10|deu10|fra10|tex10|tas10|tar11|huq11|trb11|bio11|kim11|fiz11|geo11|iqt11|tad11|rus10|bsh10|ona11|mat11|inf11|eng11|deu11|fra11|tex11|tas11|rus11|bsh11|bio12|kim12|fiz12|geo12|iqt12|tad12|tar12|huq12|trb12|ona12|bsh12|mat12|inf12|eng12|deu12|fra12|tex12|tas12|rus12)_/, '') !== 'farq';       // differensiatsiya topshirig'ida raqamli bandlar yo'q
    var cw = {};
    words(caseText || '').forEach(function (w) { if (w.length >= 6) cw[w.slice(0, 6)] = 1; });
    var vals = [], allUsed = {};
    rub.forEach(function (c, i) {
      var seg = (numbered && parts) ? dropCopied(words(parts[i]), tri) : W;
      var m = matchStems(c, seg);
      var v = 0;
      if (m.hit >= 2 && hasConcrete(seg, cw)) v = 1;
      else if (m.hit >= 1) v = 0.5;
      vals.push(v);
      if (!(numbered && parts)) { Object.keys(m.used).forEach(function (k) { allUsed[k] = 1; }); }
      else { Object.keys(m.used).forEach(function (k) { allUsed[i + '_' + k] = 1; }); }
    });
    var score = rub.length ? vals.reduce(function (a, b) { return a + b; }, 0) / rub.length : 0;
    var uniq = {}; W.forEach(function (x) { uniq[x] = 1; });
    var uniqRatio = W.length ? Object.keys(uniq).length / W.length : 1;
    var density = W.length ? Object.keys(allUsed).length / W.length : 0;
    var note = '';
    if (numbered && !parts) { score = Math.min(score, 0.5); note = 'noparts'; }
    if (W.length < 15) { score = 0; note = 'short'; }
    else if (W.length < 25) { score = Math.min(score, 0.25); note = 'mid'; }
    else if (W.length < 40) { score = Math.min(score, 0.5); note = 'mid'; }
    if (W.length >= 15 && (uniqRatio < 0.55 || density > 0.6)) { score = Math.min(score, 0.25); note = 'stuff'; }
    if (copyShare > 0.4) { score = Math.min(score, 0.25); note = 'copy'; }
    if (caseShare > 0.5) { score = 0; note = 'copy'; }
    return { met: vals.map(function (v) { return v > 0; }), vals: vals, score: score, words: W.length, short: W.length < 40, note: note, manual: note === 'stuff' || note === 'noparts' || note === 'copy', rubric: rub };
  }

  // ball: 0..1
  function score(q, ans) {
    if (!q || !q.isCase) return 0;
    if (q.ctype === 'mcq') return ans && q.w[ans] != null ? q.w[ans] : 0;
    var t = (ans || '').trim();
    return t ? scoreOpen(t, q.blockKey, q.caseText, q.question).score : 0;
  }
  function isFull(q, ans) { return score(q, ans) >= 0.999; }

  // ---- javoblar satri uchun: asl variant kaliti yoki ~matn ----
  function encode(q, ans) {
    if (!ans) return '-';
    if (q.ctype === 'mcq') return q.map[ans] || '-';
    return '~' + encodeURIComponent(String(ans).trim().replace(/\s+/g, ' '));
  }

  // ---- monitoring uchun: id bo'yicha bank elementi ----
  var byIdMap = null;
  function byId(id) {
    if (!bank()) return null;
    if (!byIdMap) {
      byIdMap = new Map();
      var bk = bank();
      Object.keys(bk).forEach(function (s) {
        bk[s].forEach(function (b, bi) {
          b.variants.forEach(function (v) {
            v.items.forEach(function (it, ii) {
              var q = { id: it.id, isCase: true, ctype: it.t, caseId: v.id, caseText: v.case, caseDomain: v.domain, blockKey: b.key, blockIdx: bi, itemIdx: ii, topic: b.title, grade: 'Case', question: it.q, answer: '', subject: s };
              if (it.t === 'mcq') {
                q.options = it.o; q.w = it.w;
                ['A', 'B', 'C', 'D'].forEach(function (L) { if (it.w[L] === 1 && !q.answer) q.answer = L; });
              }
              byIdMap.set(it.id, q);
            });
          });
        });
      });
    }
    return byIdMap.get(id) || null;
  }
  // monitoring: saqlangan qiymat (asl kalit yoki ~matn) -> {user, sc, text, res}
  function evalStored(q, val) {
    var v = String(val || '');
    if (q.ctype === 'open') {
      if (v.charAt(0) !== '~') return { user: '', sc: 0, text: '' };
      var text = '';
      try { text = decodeURIComponent(v.slice(1)); } catch (e) { text = v.slice(1); }
      var res = scoreOpen(text, q.blockKey, q.caseText, q.question);
      return { user: text, sc: res.score, text: text, res: res };
    }
    var L = v.toUpperCase();
    if (!/^[A-D]$/.test(L)) return { user: '', sc: 0 };
    return { user: L, sc: q.w[L] != null ? q.w[L] : 0 };
  }

  // ================= UI =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function ensureStimulus() {
    var qt = document.getElementById('questionText');
    var box = document.getElementById('caseStimulusBox');
    if (!box && qt && qt.parentNode) {
      box = document.createElement('div');
      box.id = 'caseStimulusBox';
      box.style.cssText = 'margin:0 0 0.9rem; padding:0.85rem 1rem; background:#eff6ff; border-left:5px solid #2563eb; border-radius:8px; font-size:0.97rem; line-height:1.55; color:#1e293b;';
      qt.parentNode.insertBefore(box, qt);
    }
    return box;
  }
  function clear() {
    var box = document.getElementById('caseStimulusBox'); if (box) box.style.display = 'none';
    var ta = document.getElementById('caseOpenWrap'); if (ta) ta.remove();
    var oc = document.getElementById('optionsContainer'); if (oc) oc.style.display = '';
  }

  // state: app.js state obyekti; hooks: {save, update}
  function renderQuestion(q, st, hooks) {
    var idx = st.currentIndex;
    var T = isOna(q) ? yy : function (x) { return x; };
    var box = ensureStimulus();
    var perBlock = 5;
    var pos = (q.itemIdx || 0) + 1;
    document.getElementById('currentQGrade').textContent = 'Case ' + (q.blockIdx + 1) + '/5';
    document.getElementById('currentQTopic').textContent = q.topic;
    document.getElementById('qProgressText').textContent = (idx + 1) + ' / ' + st.activeQuestions.length;
    var imgBox = document.getElementById('questionImageBox'); if (imgBox) imgBox.style.display = 'none';
    if (box) {
      box.style.display = 'block';
      box.innerHTML = '<div style="font-size:0.78rem; font-weight:800; letter-spacing:.04em; color:#2563eb; margin-bottom:0.3rem;">📌 PEDAGOGIK VAZIYAT (' + (RAWC(q) ? '<span data-raw="1">' + esc(q.topic) + '</span>' : esc(q.topic)) + ') — topshiriq ' + pos + '/' + perBlock + '</div>' + (RAWC(q) ? '<span data-raw="1">' + esc(q.caseText) + '</span>' : esc(q.caseText));
      if (q.blockIdx === 0 && q.itemIdx === 0) {
        box.innerHTML += `<details open style="margin-top:0.8rem; background:#fff; border:1px solid #bfdbfe; border-radius:10px; font-size:0.92rem; line-height:1.55; overflow:hidden;"><summary style="cursor:pointer; padding:0.6rem 0.9rem; font-weight:800; color:#1d4ed8; background:#eff6ff;">ℹ️ Bu mashg'ulot qanday ishlanadi</summary><div style="padding:0.6rem 0.9rem 0.8rem;"><div style="margin-bottom:0.5rem;"><b>📋 Tuzilishi.</b> 5 ta pedagogik vaziyat. Har birida 4 ta test va 1 ta yozma topshiriq. Jami 25 topshiriq${hybridCount(st.teacherInfo && st.teacherInfo.subject, st.teacherInfo && st.teacherInfo.session) ? ' (undan oldin ' + hybridCount(st.teacherInfo.subject, st.teacherInfo.session) + ' ta fan savoli beriladi)' : ''}, vaqt — <b>${timeLimitFor(st.teacherInfo && st.teacherInfo.subject, st.teacherInfo && st.teacherInfo.session)} daqiqa</b>.</div><div style="margin-bottom:0.5rem;"><b>✅ Test.</b> To'g'ri javob — 1 ball, qisman to'g'ri — 0,5 ball, noto'g'ri — 0 ball.</div><div style="margin-bottom:0.5rem;"><b>✍️ Yozma topshiriq.</b> Javobni o'zingiz yozing (kamida 40 so'z). Nusxa ko'chirib qo'yish mumkin emas. Javobni 1)–4) bandlar bo'yicha, raqam qo'yib yozing: har bir band alohida baholanadi (har biri 0,25 ball, jami 1 ball). Bandlarga ajratilmagan javob mazmuni to'g'ri bo'lsa ham ko'pi bilan 0,5 ball oladi. Har bandda aniq misol keltiring (son, sinf, mavzu, asbob yoki o'quvchi holati). 15 so'zdan kam javobga ball berilmaydi, 25 so'zdan kam javob ko'pi bilan 0,25 ball oladi.</div><div style="margin-bottom:0.5rem;"><b>⌨️ Yozuv.</b> Lotin yoki kirill — istalgan klaviaturada yozish mumkin, ikkalasi ham bir xil baholanadi.</div>${FLANG(q) ? '<div style="margin-bottom:0.5rem;"><b>🌐 Til.</b> Yozma javobni ' + FLANG(q) + " tilida yoki o'zbek tilida yozish mumkin, ikkalasi ham bir xil baholanadi.</div>" : ''}<div><b>📊 Natija.</b> Tugatgandan so'ng darhol ko'rsatiladi: ball, foiz va har bir topshiriq raqami yonida belgi (✓ to'g'ri, ◐ qisman, ✗ xato). Yozma javob ballari dastlabki hisoblanadi va keyinroq aniqlashtirilishi mumkin.</div></div></details>`;
      }
    }
    if (isOna(q)) { yyTree(box); yyTree(document.getElementById('currentQGrade')); }
    var qEl = document.getElementById('questionText');
    qEl.textContent = (idx + 1) + '. ' + q.question;
    qEl.style.whiteSpace = 'pre-wrap';

    var container = document.getElementById('optionsContainer');
    var old = document.getElementById('caseOpenWrap'); if (old) old.remove();
    container.innerHTML = '';
    if (q.ctype === 'mcq') {
      container.style.display = '';
      ['A', 'B', 'C', 'D'].forEach(function (L) {
        var text = q.options[L];
        if (!text) return;
        var card = document.createElement('div');
        card.className = 'option-card';
        if (st.userAnswers[idx] === L) card.classList.add('selected');
        var le = document.createElement('div'); le.className = 'option-letter'; le.textContent = L;
        var te = document.createElement('div'); te.className = 'option-text'; te.textContent = text;
        card.appendChild(le); card.appendChild(te);
        card.addEventListener('click', function () { st.userAnswers[idx] = L; hooks.save(); hooks.rerender(); });
        container.appendChild(card);
      });
    } else {
      container.style.display = 'none';
      var wrap = document.createElement('div');
      wrap.id = 'caseOpenWrap';
      wrap.style.cssText = 'margin-top:0.4rem;';
      var ta = document.createElement('textarea');
      ta.id = 'caseOpenText';
      ta.rows = 9;
      var np = needsParts(q);
      ta.placeholder = np
        ? T("1) ...\n2) ...\n3) ...\n4) ...\n\nJavobni shu yerga o'zingiz yozing (kamida 40 so'z). Har bir band yangi qatordan o'z raqami bilan boshlansin.")
        : T("Javobingizni shu yerga o'zingiz yozing (kamida 40 so'z, 4–6 gap). Savoldagi har bir bandga alohida to'xtaling.");
      if (np) {
        var hint = document.createElement('div');
        hint.id = 'casePartsHint';
        hint.style.cssText = 'margin-bottom:0.45rem; padding:0.55rem 0.75rem; background:#fffbeb; border:1px solid #f59e0b; border-radius:8px; font-size:0.88rem; line-height:1.45; color:#78350f;';
        hint.innerHTML = T("<b>✍️ Javob 1), 2), 3), 4) bandlarga ajratib yoziladi.</b> Savoldagi har bir bandga javobni yangi qatordan o'sha band raqami bilan boshlang: <b>1)</b> ... <b>2)</b> ... <b>3)</b> ... <b>4)</b> ... Har bir band alohida baholanadi. Bandlarga ajratilmagan javob mazmuni to'g'ri bo'lsa ham 0,5 balldan oshmaydi.");
        wrap.appendChild(hint);
      }
      ta.style.cssText = 'width:100%; box-sizing:border-box; padding:0.75rem; border:2px solid #cbd5e1; border-radius:8px; font:inherit; font-size:0.97rem; line-height:1.5; resize:vertical;';
      ta.value = st.userAnswers[idx] || '';
      var info = document.createElement('div');
      info.id = 'caseOpenInfo';
      info.style.cssText = 'margin-top:0.35rem; font-size:0.82rem; color:#64748b;';
      function bandTxt(t) {
        if (!np) return '';
        var b = bandState(t);
        return ' Bandlar: ' + b.map(function (x, i) { return (i + 1) + ') ' + (x === 'ok' ? '✓' : x === 'empty' ? "bo'sh" : "yo'q"); }).join(', ') + '.';
      }
      function cpTxt(t) {
        return copiedWords(t, q.question) > 0 ? ' Topshiriq matnidan ko\'chirilgan iboralar sanalmaydi.' : '';
      }
      function upd() {
        var t = ta.value;
        var n = countWords(t, q.question);
        info.textContent = T('So\'zlar soni: ' + n + (n < 40 ? ' (kamida 40 so\'z yozing)' : '') + '.' + cpTxt(t) + bandTxt(t) + ' Javobni o\'zingiz yozing: nusxa qo\'yish o\'chirilgan.');
        info.style.color = (np && t.trim() && partMarks(t) < 4) ? '#b45309' : '#64748b';
        if (t.trim()) st.userAnswers[idx] = t; else delete st.userAnswers[idx];
        hooks.save(true); hooks.nav();
      }
      ta.addEventListener('input', upd);
      // telefon klaviaturasidagi "buferdan qo'yish" tugmasi paste hodisasini bermasligi mumkin: beforeinput orqali ham to'sib qo'yamiz
      ta.addEventListener('beforeinput', function (e) {
        var t = e.inputType || '';
        var big = (t === 'insertText' || t === 'insertReplacementText') && e.data && e.data.length > 40;
        if (/^(insertFromPaste|insertFromPasteAsQuotation|insertFromDrop|insertFromYank)$/.test(t) || big) {
          e.preventDefault();
          if (hooks.toast) hooks.toast(T("Javobni o'zingiz yozing: nusxa qo'yish o'chirilgan."), '✍️');
        }
      });
      ta.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      ['paste', 'drop', 'dragover'].forEach(function (ev) {
        ta.addEventListener(ev, function (e) { e.preventDefault(); if (hooks.toast) hooks.toast(T("Javobni o'zingiz yozing: nusxa qo'yish o'chirilgan."), '✍️'); });
      });
      wrap.appendChild(ta); wrap.appendChild(info);
      container.parentNode.insertBefore(wrap, container.nextSibling);
      var n0 = countWords(ta.value, q.question);
      info.textContent = T('So\'zlar soni: ' + n0 + (n0 < 25 ? ' (kamida 25–40 so\'z yozish tavsiya etiladi)' : '') + '.' + cpTxt(ta.value) + bandTxt(ta.value) + ' Javobni o\'zingiz yozing: nusxa qo\'yish o\'chirilgan.');
      info.style.color = (np && ta.value.trim() && partMarks(ta.value) < 4) ? '#b45309' : '#64748b';
    }
  }

  // ---- natija ekrani: har bir topshiriq tahlili ----
  function reviewItem(q, ans, idx) {
    var d = document.createElement('div');
    var sc = score(q, ans);
    var cls = sc >= 0.999 ? 'correct' : (sc > 0 ? 'partial' : 'wrong');
    d.className = 'review-item ' + (cls === 'partial' ? 'wrong' : cls);
    var col = cls === 'correct' ? 'var(--accent)' : (cls === 'partial' ? '#d97706' : 'var(--danger)');
    var label = cls === 'correct' ? "✓ To'liq to'g'ri" : (cls === 'partial' ? '◐ Qisman (' + (Math.round(sc * 100) / 100) + ' ball)' : (ans ? "✗ Noto'g'ri" : '✗ Javobsiz'));
    var head = '';
    if (q.itemIdx === 0) {
      head = '<div style="margin:0 0 0.6rem; padding:0.7rem 0.9rem; background:#eff6ff; border-left:5px solid #2563eb; border-radius:8px; font-size:0.92rem; line-height:1.5;"><b style="color:#2563eb;">📌 ' + (RAWC(q) ? '<span data-raw="1">' + esc(q.topic) + '</span>' : esc(q.topic)) + '</b><br>' + (RAWC(q) ? '<span data-raw="1">' + esc(q.caseText) + '</span>' : esc(q.caseText)) + '</div>';
    }
    var body = '';
    if (q.ctype === 'mcq') {
      var best = q.answer ? q.answer + ') ' + q.options[q.answer] : '';
      var mine = ans ? ans + ') ' + q.options[ans] : 'Belgilanmagan (javob berilmadi)';
      body = '<div class="review-ans-row"><div><span style="font-size:0.8rem; color:var(--text-muted);">Sizning javobingiz:</span><br><span class="ans-badge ' + (cls === 'correct' ? 'user-correct' : 'user-wrong') + '">' + esc(mine) + '</span></div>' +
        (cls !== 'correct' ? '<div><span style="font-size:0.8rem; color:var(--text-muted);">Eng maqbul javob:</span><br><span class="ans-badge correct-ans">' + esc(best) + '</span></div>' : '') + '</div>' +
        (cls === 'partial' ? '<div style="margin-top:0.5rem; font-size:0.84rem; color:#92400e;">Tanlangan javob qisman maqbul: yo\'nalish to\'g\'ri, lekin to\'liq emas.</div>' : '');
    } else {
      var t = (ans || '').trim();
      var res = t ? scoreOpen(t, q.blockKey, q.caseText, q.question) : { met: [], vals: [], rubric: rubricFor(q.blockKey), short: false };
      var rows = res.rubric.map(function (c, i) {
        var vv = res.vals ? res.vals[i] : (res.met[i] ? 1 : 0), ok = vv > 0;
        return '<div style="display:flex; gap:0.5rem; font-size:0.88rem; padding:2px 0;"><b style="color:' + (vv >= 1 ? '#059669' : (ok ? '#d97706' : '#dc2626')) + ';">' + (vv >= 1 ? '✓' : (ok ? '◐' : '✗')) + '</b><span>' + esc(c.k) + '</span></div>';
      }).join('');
      body = '<div style="margin-top:0.5rem; font-size:0.8rem; color:var(--text-muted);">Sizning javobingiz:</div>' +
        '<div data-raw="1" style="white-space:pre-wrap; padding:0.6rem 0.8rem; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; font-size:0.92rem;">' + (t ? esc(t) : '<i>Javob yozilmagan</i>') + '</div>' +
        '<div style="margin-top:0.6rem; font-size:0.84rem; font-weight:700;">Javobda mezonlar bo\'yicha nimalar ko\'rinadi:</div>' + rows +
        (t && res.note ? '<div style="margin-top:0.4rem; font-size:0.82rem; color:#92400e;">' + (res.note === 'short' ? 'Javob juda qisqa (15 so\'zdan kam): ball berilmadi.' : res.note === 'mid' ? 'Javob qisqa (40 so\'zdan kam): ball cheklandi.' : res.note === 'noparts' ? 'Javob 1)–4) bandlarga bo\'lib yozilmagan: ball cheklandi.' : 'Javobda so\'zlar takrorlangan: ball mutaxassis ko\'rigidan keyin aniqlashtiriladi.') + '</div>' : '') +
        '<div style="margin-top:0.5rem; padding:0.5rem 0.75rem; background:var(--bg); border-radius:var(--radius-sm); font-size:0.82rem; color:var(--text-muted);">📖 <b>Eslatma:</b> ochiq javoblar dastlab avtomatik, so\'ng mutaxassis ko\'rigi bilan aniqlashtiriladi.</div>';
    }
    d.innerHTML = head +
      '<div class="review-q-header"><span><b>' + (idx + 1) + '-topshiriq</b> (' + (RAWC(q) ? '<span data-raw="1">' + esc(q.topic) + '</span>' : esc(q.topic)) + ')</span><span style="font-weight:700; color:' + col + ';">' + label + '</span></div>' +
      '<div class="review-q-text">' + esc(q.question) + '</div>' + body;
    if (isOna(q)) yyTree(d);
    return d;
  }

  function summary(questions, answers) {
    var total = questions.length, sum = 0, full = 0, part = 0;
    questions.forEach(function (q, i) {
      var s = q && q.isCase ? score(q, answers[i]) : ((q && q.answer && answers[i] && String(answers[i]).toUpperCase() === String(q.answer).toUpperCase()) ? 1 : 0);
      sum += s; if (s >= 0.999) full++; else if (s > 0) part++;
    });
    return { total: total, score: Math.round(sum * 10) / 10, full: full, part: part, none: total - full - part };
  }

  window.CaseEngine = { countWords: countWords, copiedWords: copiedWords, bandState: bandState, yy: yy, needsParts: needsParts, partMarks: partMarks, applies: applies, build: build, score: score, isFull: isFull, encode: encode, byId: byId, evalStored: evalStored, scoreOpen: scoreOpen, renderQuestion: renderQuestion, clear: clear, reviewItem: reviewItem, summary: summary, hybridCount: hybridCount, hybridPool: hybridPool, timeLimitFor: timeLimitFor, TIME_LIMIT_MIN: TIME_LIMIT_MIN, _norm: norm };
})();
