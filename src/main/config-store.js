const fs = require('fs');
const path = require('path');

const DEFAULTS = {
  frequencyMinutes: 30,
  paused: false
};

class ConfigStore {
  constructor(userDataPath) {
    this.filePath = path.join(userDataPath, 'config.json');
    this.data = { ...DEFAULTS };
    this._load();
  }

  _load() {
    try {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      this.data = { ...DEFAULTS, ...JSON.parse(raw) };
    } catch {
      this._save();
    }
  }

  _save() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
  }

  get(key) {
    return this.data[key];
  }

  set(key, value) {
    this.data[key] = value;
    this._save();
  }
}

module.exports = ConfigStore;
