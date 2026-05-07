const { BrowserWindow } = require('electron');
const path = require('path');

class AddJokeWindow {
  constructor() {
    this.win = null;
  }

  _create() {
    this.win = new BrowserWindow({
      width: 520,
      height: 480,
      minWidth: 420,
      minHeight: 380,
      show: false,
      resizable: true,
      maximizable: false,
      minimizable: false,
      titleBarStyle: 'hiddenInset',
      vibrancy: 'sidebar',
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });

    this.win.loadFile(path.join(__dirname, '..', 'renderer', 'add-joke', 'index.html'));

    this.win.on('close', (e) => {
      if (!global.appQuitting) {
        e.preventDefault();
        this.win.hide();
      }
    });
  }

  show() {
    if (!this.win || this.win.isDestroyed()) {
      this._create();
    }
    this.win.show();
    this.win.focus();
  }

  close() {
    if (this.win && !this.win.isDestroyed()) {
      this.win.close();
      this.win = null;
    }
  }
}

module.exports = AddJokeWindow;
