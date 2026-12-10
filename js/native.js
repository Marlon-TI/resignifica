/* Ponte com o app nativo (Android/iOS via Capacitor). No navegador, nada aqui é ativado. */
'use strict';
(function (RS) {
  const cap = window.Capacitor;
  const isNative = !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
  const reg = (name) => (isNative && window.capacitorExports ? window.capacitorExports.registerPlugin(name) : null);
  const Filesystem = reg('Filesystem');
  const Share = reg('Share');
  const Notif = reg('LocalNotifications');
  const REMINDER_ID = 1001;
  const REMINDER_TEXT = 'Que tal um momento para você? Se quiser, registre como está.';

  const blobToBase64 = (blob) => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(',')[1] || '');
    r.onerror = () => rej(r.error);
    r.readAsDataURL(blob);
  });

  /* Grava o arquivo no cache privado do app e abre o menu do sistema (Salvar em Arquivos, Drive, e-mail...).
     O arquivo temporário é apagado em seguida. Retorna 'shared' ou 'cancelled'. */
  async function shareFile(blob, name, title) {
    const data = await blobToBase64(blob);
    const w = await Filesystem.writeFile({ path: name, data, directory: 'CACHE' });
    try {
      await Share.share({ title: title || name, files: [w.uri], dialogTitle: 'Salvar ou enviar arquivo' });
      return 'shared';
    } catch (e) {
      if (/cancel/i.test(String(e && (e.message || e.code)))) return 'cancelled';
      throw e;
    } finally {
      setTimeout(() => { Filesystem.deleteFile({ path: name, directory: 'CACHE' }).catch(() => {}); }, 60000);
    }
  }

  /* Lembrete diário agendado pelo sistema: chega mesmo com o app fechado. Texto neutro, sem conteúdo pessoal. */
  async function syncReminder(reminder, askPermission) {
    if (!Notif) return 'unsupported';
    try {
      await Notif.cancel({ notifications: [{ id: REMINDER_ID }] });
      if (!reminder || !reminder.enabled) return 'off';
      let p = await Notif.checkPermissions();
      if (p.display !== 'granted' && askPermission) p = await Notif.requestPermissions();
      if (p.display !== 'granted') return 'denied';
      const [hour, minute] = String(reminder.time || '20:00').split(':').map(Number);
      await Notif.schedule({ notifications: [{
        id: REMINDER_ID, title: 'ReSignifica', body: REMINDER_TEXT,
        schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true },
        isExactNotification: false, // lembrete gentil: alguns minutos de folga evitam a permissão de alarme exato
        extra: { route: '#/momento' },
      }] });
      return 'scheduled';
    } catch (e) { console.error(e); return 'error'; }
  }

  async function reminderPermission() {
    if (!Notif) return 'unsupported';
    try { const p = await Notif.checkPermissions(); return p.display === 'granted' ? 'granted' : p.display === 'denied' ? 'denied' : 'default'; } catch (e) { return 'unsupported'; }
  }

  if (Notif) {
    Notif.addListener('localNotificationActionPerformed', (ev) => {
      const route = ev && ev.notification && ev.notification.extra && ev.notification.extra.route;
      if (route) location.hash = route;
    }).catch(() => {});
  }

  RS.native = { isNative, shareFile, syncReminder, reminderPermission };
})(window.RS);
