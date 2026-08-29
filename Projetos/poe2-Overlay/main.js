const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 450,
    height: 250,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  //win.loadURL('http://localhost:5173'); 
  win.loadFile(path.join(__dirname, 'dist', 'index.html')); // Adiciona essa

  // Cria o atalho Alt+T para mostrar ou esconder a janela
  globalShortcut.register('Alt+T', () => {
    if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
    }
  });
}

app.whenReady().then(createWindow);

// Limpa os atalhos da memória quando o app for fechado
app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});