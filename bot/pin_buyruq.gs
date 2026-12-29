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
