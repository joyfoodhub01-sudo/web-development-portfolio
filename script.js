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
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.textContent = 'Clear search';
  clear.hidden = true;
  search.after(clear);

  function filterNotes() {
    const term = search.value.trim().toLowerCase();
    clear.hidden = search.value.length === 0;
    let count = 0;
    for (const note of notes) {
      const content = Array.from(note.querySelectorAll('h2, p, code'))
        .map(part => part.textContent).join(' ').toLowerCase();
      note.hidden = !content.includes(term);
      if (!note.hidden) count++;
    }
    document.querySelector('#count').textContent = count
      ? count + ' of ' + notes.length + ' notes'
      : 'No matches. Try a shorter word or clear your search.';
  }

  search.addEventListener('input', filterNotes);
  clear.addEventListener('click', () => {
    search.value = '';
    filterNotes();
    search.focus();
  });
  filterNotes();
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
