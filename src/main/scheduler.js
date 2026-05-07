class JokeScheduler {
  constructor(jokeStore, showJokeCallback) {
    this.jokeStore = jokeStore;
    this.showJoke = showJokeCallback;
    this.timer = null;
    this.frequencyMinutes = 30;
    this.paused = false;
  }

  start() {
    if (this.paused) return;
    this._scheduleNext();
  }

  stop() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  _scheduleNext() {
    if (this.paused) return;
    this.stop();

    const baseMs = this.frequencyMinutes * 60 * 1000;
    // Random jitter: 0.8 ~ 1.2x the base interval
    const jitter = 0.8 + Math.random() * 0.4;
    const delay = Math.round(baseMs * jitter);

    this.timer = setTimeout(() => {
      this._dispatch();
      this._scheduleNext();
    }, delay);
  }

  _dispatch() {
    const joke = this.jokeStore.getRandom();
    this.showJoke(joke.text, joke.category);
  }

  triggerNow() {
    this.stop();
    this._dispatch();
    if (!this.paused) {
      this._scheduleNext();
    }
  }

  setFrequency(minutes) {
    this.frequencyMinutes = minutes;
    if (!this.paused) {
      this._scheduleNext();
    }
  }

  setPaused(paused) {
    this.paused = paused;
    if (paused) {
      this.stop();
    } else {
      this._scheduleNext();
    }
  }
}

module.exports = JokeScheduler;
