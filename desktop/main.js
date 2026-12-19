// Console du créateur de Ligne de Front : une fenêtre qui ouvre la console en ligne.
// Elle charge toujours la version du site, donc elle se met à jour toute seule.
const { app, BrowserWindow, shell, Menu, session } = require('electron');
const path = require('path');

const CONSOLE = 'https://taylox33.github.io/ligne-de-front/admin.html';
const ORIGIN = 'https://taylox33.github.io';
const ours = u => { try { const x = new URL(u); return x.origin === ORIGIN && x.pathname.startsWith('/ligne-de-front/'); } catch (e) { return false; } };
const outside = u => { if (/^https:\/\//i.test(u)) shell.openExternal(u); };

if (!app.requestSingleInstanceLock()) app.quit();
let win = null, loaded = false, wd = null;
const OFF = why => win && win.loadFile(path.join(__dirname, 'offline.html'), { query: { why } });
// recharge la console sans rien garder en mémoire de l'ancienne version
const fresh = () => win.webContents.session.clearCache().catch(() => {}).then(() => win.loadURL(CONSOLE));

function create() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 760, minHeight: 540,
    title: 'Console du créateur', backgroundColor: '#0b1220', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  });
  const wc = win.webContents;
  // les liens vers d'autres sites (Firebase, GitHub…) s'ouvrent dans le navigateur habituel
  wc.setWindowOpenHandler(({ url }) => { outside(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, url) => { if (!ours(url)) { e.preventDefault(); outside(url); } });
  wc.on('did-fail-load', (e, code, desc, url, main) => { if (main && code !== -3) OFF('net'); });
  // si la page n'a pas fini de s'ouvrir au bout de 25 secondes, on le dit au lieu de laisser une fenêtre vide
  wc.on('did-start-navigation', (e) => { if (e.isMainFrame && !e.isSameDocument) { loaded = false; clearTimeout(wd); wd = setTimeout(() => { if (!loaded) OFF('slow'); }, 25000); } });
  wc.on('did-finish-load', () => { loaded = true; clearTimeout(wd); });
  wc.on('render-process-gone', () => OFF('crash'));
  wc.on('unresponsive', () => OFF('crash'));
  // F5 ou Ctrl+R : recharger ; Ctrl+molette ou Ctrl + / - : zoom
  wc.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    const k = i.key.toLowerCase();
    if (k === 'f5' || (i.control && k === 'r')) { e.preventDefault(); fresh(); }
    else if (k === 'f12') { e.preventDefault(); wc.toggleDevTools(); }
    else if (i.control && (k === '+' || k === '=')) { e.preventDefault(); wc.setZoomLevel(Math.min(4, wc.getZoomLevel() + 0.5)); }
    else if (i.control && k === '-') { e.preventDefault(); wc.setZoomLevel(Math.max(-3, wc.getZoomLevel() - 0.5)); }
    else if (i.control && k === '0') { e.preventDefault(); wc.setZoomLevel(0); }
  });
  wc.on('page-title-updated', e => e.preventDefault());
  fresh();
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
// au démarrage : vide le cache et les anciens « service workers » du site (ils peuvent garder une vieille version)
app.whenReady().then(async () => {
  try { await session.defaultSession.clearCache(); await session.defaultSession.clearStorageData({ storages: ['serviceworkers', 'cachestorage'] }); } catch (e) {}
  create();
});
app.on('window-all-closed', () => app.quit());
