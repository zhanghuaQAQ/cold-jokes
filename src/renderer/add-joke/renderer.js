let selectedCategory = 'homophonic';

// --- Tab Switching ---
const tabAdd = document.getElementById('tab-add');
const tabLibrary = document.getElementById('tab-library');

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.dataset.tab;
    if (tab === 'add') {
      tabAdd.style.display = 'flex';
      tabLibrary.style.display = 'none';
    } else {
      tabAdd.style.display = 'none';
      tabLibrary.style.display = 'flex';
      loadLibrary();
    }
  });
});

// --- Batch Input Hint ---
const jokeInput = document.getElementById('joke-input');
const batchHint = document.getElementById('batch-hint');

jokeInput.addEventListener('input', () => {
  const lines = jokeInput.value.split('\n').filter(l => l.trim().length > 0);
  if (lines.length > 1) {
    batchHint.textContent = `检测到 ${lines.length} 条笑话，保存时每行独立录入`;
    batchHint.style.color = 'rgba(255, 255, 255, 0.35)';
  } else if (lines.length === 1) {
    batchHint.textContent = '';
  } else {
    batchHint.textContent = '';
  }
});

// --- Category Buttons ---
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedCategory = btn.dataset.category;
  });
});

// --- Save ---
document.getElementById('btn-save').addEventListener('click', async () => {
  const raw = jokeInput.value.trim();
  if (!raw) return;

  const lines = raw.split('\n').filter(l => l.trim().length > 0);
  const jokes = lines.map(text => ({ text: text.trim(), category: selectedCategory }));

  const btn = document.getElementById('btn-save');
  try {
    await window.electronAPI.saveJokes(jokes);
    btn.textContent = lines.length > 1 ? `已保存 ${lines.length} 条` : '已保存';
    jokeInput.value = '';
    batchHint.textContent = '';
    setTimeout(() => { btn.textContent = '保存'; }, 1000);
  } catch {
    btn.textContent = '出错';
    setTimeout(() => { btn.textContent = '保存'; }, 1500);
  }
});

// --- Cancel ---
document.getElementById('btn-cancel').addEventListener('click', () => {
  window.close();
});

// --- Library ---
const CATEGORY_NAMES = {
  homophonic: '谐音梗',
  nonsensical: '无厘头逻辑',
  workplace: '职场冷幽默'
};

async function loadLibrary() {
  const list = document.getElementById('library-list');
  const count = document.getElementById('library-count');

  try {
    const jokes = await window.electronAPI.getAllJokes();
    count.textContent = `共 ${jokes.length} 条`;

    list.innerHTML = jokes.map(joke => {
      const isBuiltin = joke.id.startsWith('builtin-');
      return `
        <div class="library-item ${isBuiltin ? 'builtin' : 'personal'}">
          <span class="library-item-text">${escapeHtml(joke.text)}</span>
          <div class="library-item-meta">
            <span class="library-item-category">${CATEGORY_NAMES[joke.category] || joke.category}</span>
            <button class="library-item-delete" data-id="${joke.id}" ${isBuiltin ? 'disabled' : ''}>
              ${isBuiltin ? '' : '删除'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Bind delete buttons
    list.querySelectorAll('.library-item-delete').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        await window.electronAPI.deleteJoke(id);
        loadLibrary();
      });
    });
  } catch {
    count.textContent = '加载失败';
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// --- Focus input when window shows ---
window.electronAPI.onFocusInput(() => {
  document.getElementById('joke-input').focus();
});
