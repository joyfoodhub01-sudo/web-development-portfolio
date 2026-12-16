const theme = document.querySelector('#theme');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
}
try { applyTheme(localStorage.getItem('theme') === 'dark'); } catch {}
theme.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('dark'));
  try { localStorage.setItem('theme', document.body.className); } catch {}
});

const search = document.querySelector('#search');
const notes = document.querySelectorAll('article');
if (search) {
  search.addEventListener('input', () => {
    const term = search.value.toLowerCase().trim();
    let count = 0;
    for (const note of notes) {
      note.hidden = !note.textContent.toLowerCase().includes(term);
      if (!note.hidden) count++;
    }
    document.querySelector('#count').textContent = count ? count + ' of 15 notes' : 'No matches. Try a shorter word.';
  });
}

for (const note of notes) {
  const button = note.querySelector('button');
  button.addEventListener('click', async () => {
    const code = note.querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = 'Copied!';
      setTimeout(() => button.textContent = 'Copy code', 1500);
    } catch {
      window.prompt('Copy this example manually', code);
    }
  });
}
