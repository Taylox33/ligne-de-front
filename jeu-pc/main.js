// Ligne de Front pour PC : une fenêtre qui ouvre le jeu en ligne.
// Elle charge toujours la version du site, donc le jeu se met à jour tout seul.
// La partie est gardée comme sur le site : sur ton compte et dans l'appli.
const { app, BrowserWindow, shell, Menu, screen, session } = require('electron');
const path = require('path');

const GAME = 'https://taylox33.github.io/ligne-de-front/';
const ORIGIN = 'https://taylox33.github.io';
const ours = u => { try { const x = new URL(u); return x.origin === ORIGIN && x.pathname.startsWith('/ligne-de-front/'); } catch (e) { return false; } };
const outside = u => { if (/^https:\/\//i.test(u)) shell.openExternal(u); };

if (!app.requestSingleInstanceLock()) app.quit();
// les sons et la musique du jeu peuvent démarrer sans attendre un clic
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// sur un vieux PC sans carte graphique compatible, la 3D passe quand même par le processeur (plus lent, mais le jeu s'affiche)
app.commandLine.appendSwitch('enable-unsafe-swiftshader');
let win = null, loaded = false, wd = null;
const OFF = why => win && win.loadFile(path.join(__dirname, 'offline.html'), { query: { why } });
// recharge le jeu sans garder en mémoire l'ancienne version (la partie, elle, est conservée)
const fresh = () => win.webContents.session.clearCache().catch(() => {}).then(() => win.loadURL(GAME));

function create() {
  Menu.setApplicationMenu(null);
  // fenêtre en hauteur, comme un téléphone, à la taille de l'écran
  const wa = screen.getPrimaryDisplay().workAreaSize;
  const h = Math.max(600, Math.min(1100, Math.round(wa.height * 0.94)));
  const w = Math.min(wa.width, Math.round(h * 0.6));
  win = new BrowserWindow({
    width: w, height: h, minWidth: 360, minHeight: 560, center: true,
    title: 'Ligne de front', backgroundColor: '#0b1530', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, backgroundThrottling: false },
  });
  const wc = win.webContents;
  wc.setWindowOpenHandler(({ url }) => { outside(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, url) => { if (!ours(url)) { e.preventDefault(); outside(url); } });
  wc.on('did-fail-load', (e, code, desc, url, main) => { if (main && code !== -3) OFF('net'); });
  // si le jeu n'a pas fini de s'ouvrir au bout de 40 secondes, on le dit au lieu de laisser une fenêtre vide
  wc.on('did-start-navigation', (e) => { if (e.isMainFrame && !e.isSameDocument) { loaded = false; clearTimeout(wd); wd = setTimeout(() => { if (!loaded) OFF('slow'); }, 40000); } });
  wc.on('did-finish-load', () => { loaded = true; clearTimeout(wd); });
  wc.on('render-process-gone', () => OFF('crash'));
  // F11 : plein écran ; F5 : recharger ; Ctrl + / - / 0 : taille de l'affichage ; F12 : diagnostic
  wc.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    const k = i.key.toLowerCase();
    if (k === 'f11') { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); }
    else if (k === 'escape' && win.isFullScreen()) { win.setFullScreen(false); }
    else if (k === 'f5' || (i.control && k === 'r')) { e.preventDefault(); fresh(); }
    else if (k === 'f12') { e.preventDefault(); wc.toggleDevTools(); }
    else if (i.control && (k === '+' || k === '=')) { e.preventDefault(); wc.setZoomLevel(Math.min(3, wc.getZoomLevel() + 0.5)); }
    else if (i.control && k === '-') { e.preventDefault(); wc.setZoomLevel(Math.max(-3, wc.getZoomLevel() - 0.5)); }
    else if (i.control && k === '0') { e.preventDefault(); wc.setZoomLevel(0); }
  });
  wc.on('page-title-updated', e => e.preventDefault());
  fresh();
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
// au démarrage : vide le cache et les anciens « service workers » du site (ils peuvent garder une vieille version).
// La connexion et la sauvegarde ne sont pas touchées.
app.whenReady().then(async () => {
  try { await session.defaultSession.clearCache(); await session.defaultSession.clearStorageData({ storages: ['serviceworkers', 'cachestorage'] }); } catch (e) {}
  create();
});
app.on('window-all-closed', () => app.quit());
