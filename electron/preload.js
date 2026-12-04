const { contextBridge, ipcRenderer } = require('electron');

// Hardened Context-Isolated Preload Bridge (Zero direct Node.js access exposed to DOM)
const desktopBridge = {
  isDesktopApp: true,
  platform: process.platform,
  getAppInfo: () => ipcRenderer.invoke('klarity:get-app-info'),
  setThemeSource: (mode) => ipcRenderer.invoke('klarity:set-theme-source', mode),
  checkForUpdates: (opts) => ipcRenderer.invoke('klarity:check-for-updates', opts),
  installUpdateNow: () => ipcRenderer.invoke('klarity:install-update-now'),
  getWhatsNew: () => ipcRenderer.invoke('klarity:get-whats-new'),
  dismissWhatsNew: () => ipcRenderer.invoke('klarity:dismiss-whats-new'),
  signInWithGoogle: () => ipcRenderer.invoke('klarity:google-sign-in'),
  getSession: () => ipcRenderer.invoke('klarity:get-session'),
  saveSession: (session) => ipcRenderer.invoke('klarity:save-session', session),
  clearSession: () => ipcRenderer.invoke('klarity:clear-session'),
  onUpdateStatus: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, status) => callback(status);
    ipcRenderer.on('klarity:update-status', handler);
    return () => ipcRenderer.removeListener('klarity:update-status', handler);
  },
  onLocalAiStatus: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, status) => callback(status);
    ipcRenderer.on('klarity:local-ai-status', handler);
    return () => ipcRenderer.removeListener('klarity:local-ai-status', handler);
  },
  getAdBlockStats: () => ipcRenderer.invoke('klarity:browser-get-adblock-stats'),
  toggleAdBlock: (enabled) => ipcRenderer.invoke('klarity:browser-toggle-adblock', enabled),
  resetAdBlockCount: () => ipcRenderer.invoke('klarity:browser-reset-adblock-count'),
  clearBrowserData: () => ipcRenderer.invoke('klarity:browser-clear-data'),
  getBrowserPrefs: () => ipcRenderer.invoke('klarity:browser-get-prefs'),
  updateBrowserPrefs: (prefs) => ipcRenderer.invoke('klarity:browser-update-prefs', prefs),
  selectBrowserDownloadDir: () => ipcRenderer.invoke('klarity:browser-select-download-dir'),
  getBrowserDownloads: () => ipcRenderer.invoke('klarity:browser-get-downloads'),
  openBrowserDownload: (id) => ipcRenderer.invoke('klarity:browser-open-download', id),
  showBrowserDownloadInFolder: (id) => ipcRenderer.invoke('klarity:browser-show-download', id),
  openBrowserDownloadsFolder: () => ipcRenderer.invoke('klarity:browser-open-downloads-folder'),
  cancelBrowserDownload: (id) => ipcRenderer.invoke('klarity:browser-cancel-download', id),
  removeBrowserDownload: (id) => ipcRenderer.invoke('klarity:browser-remove-download', id),
  clearBrowserDownloads: () => ipcRenderer.invoke('klarity:browser-clear-downloads'),
  getSponsorSegments: (videoId) => ipcRenderer.invoke('klarity:browser-get-sponsor-segments', videoId),
  getDeArrowBranding: (videoId) => ipcRenderer.invoke('klarity:browser-get-dearrow-branding', videoId),
  onBrowserDownloads: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, items) => callback(items);
    ipcRenderer.on('klarity:browser-downloads', handler);
    return () => ipcRenderer.removeListener('klarity:browser-downloads', handler);
  },
  onAdBlockStats: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, stats) => callback(stats);
    ipcRenderer.on('klarity:adblock-stats', handler);
    return () => ipcRenderer.removeListener('klarity:adblock-stats', handler);
  },
  openBrowserAuthWindow: (url) => ipcRenderer.invoke('klarity:browser-open-auth-window', url),
  allowInlineAuthOnce: (webContentsId) => ipcRenderer.invoke('klarity:browser-allow-inline-auth', webContentsId),
  openExternalUrl: (url) => ipcRenderer.invoke('klarity:browser-open-external', url),
  onBrowserExternalAuthHandoff: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('klarity:browser-external-auth-handoff', handler);
    return () => ipcRenderer.removeListener('klarity:browser-external-auth-handoff', handler);
  },
  captureViewportRect: (rect) => ipcRenderer.invoke('klarity:browser-capture-rect', rect),
  copyImageDataUrl: (dataUrl) => ipcRenderer.invoke('klarity:browser-copy-image-data-url', dataUrl),
  onBrowserOpenTab: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('klarity:browser-open-tab', handler);
    return () => ipcRenderer.removeListener('klarity:browser-open-tab', handler);
  },
  onBrowserAuthWindowClosed: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('klarity:browser-auth-window-closed', handler);
    return () => ipcRenderer.removeListener('klarity:browser-auth-window-closed', handler);
  },
  onBrowserLoginDetected: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, candidate) => callback(candidate);
    ipcRenderer.on('klarity:browser-login-detected', handler);
    return () => ipcRenderer.removeListener('klarity:browser-login-detected', handler);
  },
  setBrowserTabActive: (active) => ipcRenderer.send('klarity:set-browser-tab-active', Boolean(active)),
  onBrowserNavCommand: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('klarity:browser-nav-command', handler);
    return () => ipcRenderer.removeListener('klarity:browser-nav-command', handler);
  },
  onConfirmCloseRequest: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = () => callback();
    ipcRenderer.on('klarity:confirm-close-request', handler);
    return () => ipcRenderer.removeListener('klarity:confirm-close-request', handler);
  },
  ackConfirmCloseRequest: () => ipcRenderer.send('klarity:confirm-close-ack'),
  respondConfirmCloseRequest: (shouldClose) => ipcRenderer.send('klarity:confirm-close-response', Boolean(shouldClose))
};

contextBridge.exposeInMainWorld('klarityDesktop', desktopBridge);
