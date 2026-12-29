/* ================================================================
 * KRS testi (pedagog.umamatov.uz): PIN va tizim holatini serverda tekşiriş.
 * Bot loyihasiga alohida fayl bölib qöşiladi.
 *
 * doPost ichida, `if (update.tur) return miniApp_(update);` qatoridan OLDIN:
 *   if (update.tur === 'pinTekshir' || update.tur === 'holat') return pinServer_(update);
 *
 * doPost ichida, `var menyuTugmasi = ...` qatoridan KEYIN:
 *   if (admin && /^\/pin(@\w+)?(\s|$)/i.test(text)) { pinOrnat_(chatId, msg, text, !!kalit); return ok_(); }
 *
 * Script Properties: UNIVERSAL_PIN = yangi 4 xonali kod (kodga yozilmaydi).
 * PIN_JADVAL özgaruvçisi botning asosiy faylida bor.
 * Javobda heç qaçon PIN qaytarilmaydi.
 * ================================================================ */

var PIN_XATO_CHEGARA = 200;            // 10 daqiqada jami notöğri urinişlar

// Admin botga «/pin 1234» yuboradi. PIN jurnalga ham, javobga ham yozilmaydi.
function pinOrnat_(chatId, msg, text, kalitBor) {
  och_(chatId, msg.message_id);
  if (chatId !== ADMIN_ID || !msg.from || String(msg.from.id) !== ADMIN_ID) return;
  var javob;
  var m = /^\/pin(@\w+)?\s+(\d{4})$/i.exec(text);
  if (!kalitBor) javob = '⚠️ PIN saqlanmadi: botda WEBHOOK_KALIT sozlanmagan.';
  else if (!m) javob = 'PIN saqlanmadi. /pin dan keyin böş joy qoldirib, 4 xonali son yozing.';
  else {
    try {
      PropertiesService.getScriptProperties().setProperty('UNIVERSAL_PIN', m[2]);
      javob = '✅ Yangi universal PIN saqlandi.';
    } catch (e) {
      javob = '⚠️ PIN saqlanmadi, birozdan keyin qayta yuboring.';
    }
  }
  vaqtincha_(chatId, javob);
}

function pinServer_(d) {
  var out;
  try {
    out = d.tur === 'holat' ? pinHolat_() : pinTekshir_(d);
  } catch (e) {
    console.error('pinServer: ' + e);
    out = { ok: false, sabab: 'server' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// BOSHQARUV varağining 2-qatori: A = qöşimça PIN, B = holat, C = izoh
function boshqaruv_() {
  var d = SpreadsheetApp.openById(PIN_JADVAL).getSheetByName('BOSHQARUV').getDataRange().getDisplayValues();
  var r = d[1] || [];
  return { pin: String(r[0] || '').trim(), status: String(r[1] || '').trim() || 'Ochiq', notice: String(r[2] || '').trim() };
}

function pinHolat_() {
  var c = CacheService.getScriptCache(), kesh = c.get('PIN_HOLAT');
  if (kesh) return JSON.parse(kesh);
  var b = boshqaruv_(), out = { ok: true, status: b.status, notice: b.notice };
  c.put('PIN_HOLAT', JSON.stringify(out), 60);
  return out;
}

// sana → shu kunning PIN-kodlari
function pinJadvali_() {
  var d = SpreadsheetApp.openById(PIN_JADVAL).getSheetByName('PIN_KODLAR_JADVALI').getDataRange().getValues();
  var m = {};
  for (var r = 1; r < d.length; r++) {
    var s = d[r][0] instanceof Date ? Utilities.formatDate(d[r][0], 'Asia/Tashkent', 'yyyy-MM-dd') : String(d[r][0]).replace(/^\uFEFF/, '').trim().slice(0, 10);
    var p = String(d[r][2]).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s) && /^\d{4}$/.test(p)) (m[s] = m[s] || []).push(p);
  }
  return m;
}

function pinTekshir_(d) {
  var pin = String(d.pin || '').trim();
  if (!/^\d{4}$/.test(pin)) return { ok: false, sabab: 'xato' };

  var c = CacheService.getScriptCache(), kk = 'PIN_XATO_' + Math.floor(Date.now() / 600000);
  var xato = Number(c.get(kk) || 0);
  if (xato >= PIN_XATO_CHEGARA) return { ok: false, sabab: 'kuting' };

  var universal = String(PropertiesService.getScriptProperties().getProperty('UNIVERSAL_PIN') || '').trim();
  if (universal && pin === universal) return { ok: true, universal: true };

  var bugun = Utilities.formatDate(new Date(), 'Asia/Tashkent', 'yyyy-MM-dd');
  var sana = /^\d{4}-\d{2}-\d{2}$/.test(String(d.sana || '')) ? String(d.sana) : '';
  var seans = Number(d.seans) || 4;
  var b = boshqaruv_(), j = pinJadvali_();
  var togri = (b.pin && pin === b.pin) ||
    (j[bugun] || []).indexOf(pin) >= 0 ||
    (sana && sana <= bugun && (j[sana] || []).indexOf(pin) >= 0);

  if (!togri) {
    c.put(kk, String(xato + 1), 900);
    return { ok: false, sabab: 'xato' };
  }
  if (b.status.toLowerCase() === 'yopiq') return { ok: false, sabab: 'yopiq', notice: b.notice };
  if (seans > 3 && sana && sana > bugun) return { ok: false, sabab: 'erta' };
  return { ok: true };
}

/* Bir marta, QÖLDA işga tuşiriladi (sayt va bot yangilangandan keyin):
 * ertadan boşlab hamma KRS kunlariga yangi tasodifiy PIN yozadi. */
function yangiPinlarniYoz() {
  var sh = SpreadsheetApp.openById(PIN_JADVAL).getSheetByName('PIN_KODLAR_JADVALI');
  var d = sh.getDataRange().getValues(), bugun = Utilities.formatDate(new Date(), 'Asia/Tashkent', 'yyyy-MM-dd');
  var universal = String(PropertiesService.getScriptProperties().getProperty('UNIVERSAL_PIN') || '').trim();
  var kun = {}, band = {}, n = 0;
  if (universal) band[universal] = true;
  for (var r = 1; r < d.length; r++) {
    var s = d[r][0] instanceof Date ? Utilities.formatDate(d[r][0], 'Asia/Tashkent', 'yyyy-MM-dd') : String(d[r][0]).replace(/^\uFEFF/, '').trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || s <= bugun || !/^\d{4}$/.test(String(d[r][2]).trim())) continue;
    if (!kun[s]) {
      var p;
      do { p = String(1000 + Math.floor(Math.random() * 9000)); } while (band[p]);
      band[p] = true;
      kun[s] = p;
    }
    sh.getRange(r + 1, 3).setValue(kun[s]);
    n++;
  }
  console.log(n + ' ta qatorga yangi PIN yozildi');
}
