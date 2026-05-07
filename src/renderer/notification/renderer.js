const jokeTextEl = document.getElementById('joke-text');
const categoryEl = document.getElementById('joke-category');

window.electronAPI.onShowJoke((data) => {
  jokeTextEl.textContent = data.text;
  categoryEl.textContent = data.category;
});
