const fs = require('fs');
const path = require('path');
const { BUILT_IN_JOKES } = require('./jokes-builtin');

class JokeStore {
  constructor(userDataPath) {
    this.filePath = path.join(userDataPath, 'jokes.json');
    this.personalJokes = [];
    this._load();
  }

  _load() {
    try {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      const data = JSON.parse(raw);
      this.personalJokes = data.personalJokes || [];
    } catch {
      this._save();
    }
  }

  _save() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify({
      personalJokes: this.personalJokes
    }, null, 2));
  }

  getAllJokes() {
    return [...BUILT_IN_JOKES, ...this.personalJokes];
  }

  getRandom() {
    const all = this.getAllJokes();
    if (all.length === 0) return { text: '还没有冷笑话，先添加一条吧。', category: '提示' };
    return all[Math.floor(Math.random() * all.length)];
  }

  addPersonal(text, category) {
    const joke = {
      id: `personal-${Date.now()}`,
      text,
      category,
      createdAt: new Date().toISOString()
    };
    this.personalJokes.push(joke);
    this._save();
    return joke;
  }

  addMultiplePersonal(jokes) {
    const added = jokes.map(({ text, category }) => {
      const joke = {
        id: `personal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text,
        category,
        createdAt: new Date().toISOString()
      };
      this.personalJokes.push(joke);
      return joke;
    });
    this._save();
    return added;
  }

  deletePersonal(id) {
    const idx = this.personalJokes.findIndex(j => j.id === id);
    if (idx !== -1) {
      this.personalJokes.splice(idx, 1);
      this._save();
      return true;
    }
    return false;
  }
}

module.exports = JokeStore;
