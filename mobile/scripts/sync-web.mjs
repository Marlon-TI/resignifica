// Copia o PWA (raiz do repositório) para mobile/www e injeta o runtime do Capacitor.
// O service worker fica de fora: no app nativo os arquivos já estão dentro do pacote.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const mobile = join(here, '..');
const root = join(mobile, '..');
const www = join(mobile, 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const item of ['index.html', 'manifest.webmanifest', 'css', 'js', 'icons', 'vendor']) {
  cpSync(join(root, item), join(www, item), { recursive: true });
}
copyFileSync(join(mobile, 'node_modules/@capacitor/core/dist/capacitor.js'), join(www, 'vendor/capacitor.js'));

const indexPath = join(www, 'index.html');
let html = readFileSync(indexPath, 'utf8');
const anchor = '<script src="vendor/jspdf.umd.min.js"></script>';
if (!html.includes(anchor)) throw new Error('index.html mudou: ajuste scripts/sync-web.mjs');
html = html.replace(anchor, '<script src="vendor/capacitor.js"></script>\n  ' + anchor);
writeFileSync(indexPath, html);
console.log('www/ atualizado a partir do PWA.');
