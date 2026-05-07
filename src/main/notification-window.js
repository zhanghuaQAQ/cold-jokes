const { BrowserWindow, screen } = require('electron');
const path = require('path');

class NotificationWindow {
  constructor() {
    this.win = null;
    this.dismissTimer = null;
    this.animTimer = null;
    this.offScreenX = 0;
    this.onScreenX = 0;
    this.targetY = 28;
  }

  _create() {
    const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;
    const winW = 420;
    const winH = 110;

    // Start off-screen (right side)
    this.offScreenX = screenWidth + 50;
    this.onScreenX = screenWidth - winW - 16;

    this.win = new BrowserWindow({
      width: winW,
      height: winH,
      x: this.offScreenX,
      y: 28,
      show: false,
      frame: false,
      transparent: true,
      vibrancy: 'hud',
      resizable: false,
      movable: false,
      focusable: false,
      skipTaskbar: true,
      hasShadow: false,
      alwaysOnTop: true,
      type: 'panel',
      backgroundColor: '#00000000',
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });

    this.win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    this.win.loadFile(path.join(__dirname, '..', 'renderer', 'notification', 'index.html'));
  }

  _calculatePosition() {
    const cursorPoint = screen.getCursorScreenPoint();
    const currentDisplay = screen.getDisplayNearestPoint(cursorPoint);
    const { x: displayX, width: displayWidth } = currentDisplay.workArea;
    const [winW] = this.win.getSize();
    this.onScreenX = displayX + displayWidth - winW - 16;
    this.targetY = currentDisplay.workArea.y + 28;
    this.offScreenX = displayX + displayWidth + 50;
  }

  _animateTo(targetX, callback) {
    if (this.animTimer) clearInterval(this.animTimer);

    const [currentX] = this.win.getPosition();
    const startX = currentX;
    const distance = targetX - startX;
    const duration = 350; // ms
    const startTime = Date.now();

    this.animTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const newX = Math.round(startX + distance * eased);

      this.win.setPosition(newX, this.targetY);

      if (progress >= 1) {
        clearInterval(this.animTimer);
        this.animTimer = null;
        if (callback) callback();
      }
    }, 16); // ~60fps
  }

  show(text, category) {
    if (this.win && !this.win.isDestroyed()) {
      this.win.webContents.send('show-joke', { text, category });
      this.win.show();
      this.win.setAlwaysOnTop(true, 'floating');
      this._animateTo(this.onScreenX);

      if (this.dismissTimer) clearTimeout(this.dismissTimer);
      this.dismissTimer = setTimeout(() => {
        this._slideOut();
      }, 5000);
      return;
    }

    // First time: create window off-screen
    this._create();
    // Wait for window to be ready, then show
    this.win.webContents.once('did-finish-load', () => {
      this.show(text, category);
    });
  }

  _slideOut() {
    if (this.dismissTimer) clearTimeout(this.dismissTimer);
    this._animateTo(this.offScreenX, () => {
      this.hide();
    });
  }

  hide() {
    if (this.win && !this.win.isDestroyed()) {
      this.win.hide();
    }
  }

  close() {
    if (this.animTimer) clearInterval(this.animTimer);
    if (this.dismissTimer) clearTimeout(this.dismissTimer);
    if (this.win && !this.win.isDestroyed()) {
      this.win.close();
      this.win = null;
    }
  }
}

module.exports = NotificationWindow;
