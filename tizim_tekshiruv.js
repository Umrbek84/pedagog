// pedagog.umamatov.uz — tizim sog'lig'ini tekshirish.  Ishlatish:  node tizim_tekshiruv.js        (faqat tekshiradi)
//                                                                  node tizim_tekshiruv.js --build (questions.json dan questions_db.js ni qayta yasaydi)
// Yagona manba: questions.json.  questions_db.js uning nusxasi (sayt shuni yuklaydi).
const fs = require('fs'), c = require('crypto');
let fail = 0; const bad = (m) => { fail++; console.log('  XATO:', m); }; const ok = (m) => console.log('  OK  :', m);
const db = JSON.parse(fs.readFileSync('questions.json', 'utf8'));

if (process.argv.includes('--build')) {
  const head = '// pedagog.umamatov.uz - Rasmiy Savollar Bazasi (tekshirilgan: BMBA tasdiqlanmagan savollar olib tashlandi)';
  fs.writeFileSync('questions_db.js', head + '\nwindow.QUESTIONS_DB = ' + JSON.stringify(db, null, 2) + ';\n');
  console.log('questions_db.js qayta yaratildi:', db.length);
}
console.log('1) Savollar bazasi');
global.window = {}; eval(fs.readFileSync('questions_db.js', 'utf8'));
JSON.stringify(window.QUESTIONS_DB) === JSON.stringify(db) ? ok('questions_db.js == questions.json (' + db.length + ')') : bad('questions_db.js va questions.json farq qiladi (--build)');
const ids = new Set(); db.forEach(q => { if (ids.has(q.id)) bad('takror id ' + q.id); ids.add(q.id); });
let sb = 0, img = 0; for (const q of db) { const o = q.options || {}; if (!['A', 'B', 'C', 'D'].every(k => o[k] && String(o[k]).trim()) || !o[q.answer] || !q.question || !q.subject || !q.session) sb++; if (q.image && !fs.existsSync(String(q.image).split('?')[0])) img++; }
sb ? bad(sb + ' ta savolda sxema xatosi') : ok('barcha savollar sxemasi to\'g\'ri');
img ? bad(img + ' ta rasm fayli yo\'q') : ok('rasm fayllari mavjud (' + db.filter(q => q.image).length + ' ta rasmli savol)');
const core = ['matematika', 'informatika', 'fizika', 'kimyo', 'geografiya', 'tarix', 'huquq', 'biologiya', 'ona tili', 'english', 'rus tili'];
const subs = [...new Set(db.map(q => q.subject))];
for (const s of subs) for (let n = 4; n <= 12; n++) {
  const need = (core.includes(s.toLowerCase()) && (n >= 5 || s === 'English' || s === 'Rus tili')) ? 40 : 25;
  const have = db.filter(q => q.subject === s && +q.session === n).length;
  if (have < need) bad(`${s} ${n}-mashg'ulot: ${have} < ${need}`);
}
ok(subs.length + ' ta fan x 4..12-mashg\'ulot savol soni yetarli (aks holda yuqorida XATO)');
const h = fs.readFileSync('index.html', 'utf8'); const sel = h.match(/id="subjectSelect"[\s\S]*?<\/select>/)[0];
const vals = [...sel.matchAll(/value="([^"]*)"/g)].map(x => x[1]).filter(Boolean);
const miss = subs.filter(s => !vals.includes(s)).concat(vals.filter(v => !subs.includes(v)));
miss.length ? bad('fan ro\'yxati mos emas: ' + miss) : ok('saytdagi fanlar ro\'yxati bazaga mos');

console.log('2) KRS jadvali va PIN-kodlar');
global.document = { addEventListener() { } };
const KRS = new Function(fs.readFileSync('krs_data.js', 'utf8').replace(/const KRS_SCHEDULE/, 'var KRS_SCHEDULE') + ';return KRS_SCHEDULE')();
if (fs.existsSync('pin_kod_krs_jadvali.csv')) { // PIN jadvali repoda saqlanmaydi; fayl qölda bölsagina tekşiriladi
const rows = fs.readFileSync('pin_kod_krs_jadvali.csv', 'utf8').replace(/^﻿/, '').split(/\r?\n/).slice(1).filter(Boolean).map(l => l.match(/^([^,]+),([^,]*),([^,]*),(.*),([^,]*),([^,]*)$/)).filter(Boolean).map(m => ({ date: m[1], pin: m[3], ev: m[4].replace(/^"|"$/g, '') }));
const by = Object.fromEntries(rows.map(r => [r.date, r]));
let mm = 0; for (const g of KRS) for (const d of g.dates) { const r = by[d.date]; if (!r || !r.ev.includes(d.num + '-mashg')) { mm++; console.log('   mos emas:', g.id, d.num, d.date); } }
mm ? bad(mm + ' ta KRS sanasi CSV bilan mos emas') : ok('krs_data.js sanalari == pin_kod_krs_jadvali.csv (' + KRS.length + ' guruh x 12)');
const salt = fs.readFileSync('app.js', 'utf8').match(/salt:\s*["']([^"']+)["']/)[1];
let pm = 0; for (const r of rows) { const p = String(c.createHash('sha256').update(salt + '_' + r.date).digest().readUInt32BE(0) % 9000 + 1000); if (p !== r.pin) pm++; }
pm ? bad(pm + ' ta PIN sayt algoritmiga mos emas') : ok('CSV dagi ' + rows.length + ' ta PIN sayt algoritmi bilan bir xil');
const last = rows[rows.length - 1].date; ok('PIN jadvali oxirgi sana: ' + last);
} else ok('PIN jadvali repoda yöq: PIN tekşiruvi ötkazib yuborildi');
console.log(fail ? '\nNATIJA: ' + fail + ' ta muammo' : '\nNATIJA: hammasi joyida'); process.exit(fail ? 1 : 0);
