const { Tray, Menu, nativeImage } = require('electron');
const path = require('path');

class TrayManager {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.frequency = 30;
    this.paused = false;
    this.tray = null;
    this._create();
  }

  _create() {
    const iconPath = path.join(__dirname, '..', '..', 'assets', 'tray-icon.png');
    const icon = nativeImage.createFromPath(iconPath);
    icon.setTemplateImage(true);

    if (!this.tray) {
      this.tray = new Tray(icon);
      this.tray.setToolTip('随时随地冷笑话');
    } else {
      this.tray.setImage(icon);
    }

    const menu = Menu.buildFromTemplate([
      {
        label: '下一则冷笑话',
        click: () => this.callbacks.triggerJoke()
      },
      { type: 'separator' },
      {
        label: '添加灵感',
        click: () => this.callbacks.showAddJokeWindow()
      },
      { type: 'separator' },
      {
        label: this.paused ? '恢复' : '暂停',
        click: () => {
          this.paused = !this.paused;
          this.callbacks.togglePause(this.paused);
          this._rebuild();
        }
      },
      { type: 'separator' },
      {
        label: '频率设置',
        submenu: [
          {
            label: '每 15 分钟',
            type: 'radio',
            checked: this.frequency === 15,
            click: () => this._setFrequency(15)
          },
          {
            label: '每 30 分钟',
            type: 'radio',
            checked: this.frequency === 30,
            click: () => this._setFrequency(30)
          },
          {
            label: '每 60 分钟',
            type: 'radio',
            checked: this.frequency === 60,
            click: () => this._setFrequency(60)
          },
          {
            label: '每 120 分钟',
            type: 'radio',
            checked: this.frequency === 120,
            click: () => this._setFrequency(120)
          }
        ]
      },
      { type: 'separator' },
      {
        label: '退出',
        click: () => {
          this.callbacks.quit();
        }
      }
    ]);

    this.tray.setContextMenu(menu);
  }

  _rebuild() {
    this._create();
  }

  _setFrequency(minutes) {
    this.frequency = minutes;
    this.callbacks.setFrequency(minutes);
    this._rebuild();
  }

  setPaused(paused) {
    this.paused = paused;
    this._rebuild();
  }

  setFrequency(minutes) {
    this.frequency = minutes;
    this._rebuild();
  }
}

module.exports = TrayManager;
