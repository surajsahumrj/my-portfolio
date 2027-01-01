const palette = document.querySelector<HTMLDialogElement>('#commands')!;
const launcher = document.querySelector<HTMLButtonElement>('#launcher')!;
const search = palette.querySelector('input')!;
const entries = [...palette.querySelectorAll<HTMLElement>('.command-list :is(button,a)')];
const noResult = document.getElementById('no-result')!;

function filterCommands() {
  const filter = search.value.toLowerCase().trim();
  entries.forEach(entry => {
    entry.hidden = !entry.textContent?.toLowerCase().includes(filter);
  });
  noResult.hidden = entries.some(entry => !entry.hidden);
}

function show(target: HTMLDialogElement) {
  if (palette.open) palette.close();
  if (target === palette) {
    search.value = '';
    filterCommands();
  }
  target.showModal();
  target.scrollTop = 0;
  if (target === palette) {
    search.focus();
    palette.querySelector('.command-list')!.scrollTop = 0;
  }
}

export function setupCommands(theme: HTMLButtonElement) {
  if (typeof palette.showModal !== 'function') return;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const shortcut = isMac ? '⌘ K' : 'Ctrl K';
  launcher.querySelector('kbd')!.textContent = shortcut;
  launcher.title = `Quick actions (${shortcut})`;

  document.querySelectorAll<HTMLButtonElement>('[data-dialog]').forEach(button => {
    const target = document.getElementById(button.dataset.dialog!);
    if (!(target instanceof HTMLDialogElement)) return;
    button.hidden = false;
    button.addEventListener('click', () => show(target));
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('.close')!.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });
  document.addEventListener('keydown', event => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    if (event.repeat || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (palette.open) return palette.close();
    document.querySelector<HTMLDialogElement>('dialog[open]')?.close();
    show(palette);
  });
  palette.querySelectorAll('a').forEach(link => link.addEventListener('click', () => palette.close()));
  document.getElementById('toggle-scene')!.addEventListener('click', () => {
    palette.close();
    theme.click();
  });
  search.addEventListener('input', filterCommands);
  palette.addEventListener('keydown', event => {
    // A populated search field otherwise consumes Escape before the dialog does.
    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault();
      palette.close();
      return;
    }
    const shown = entries.filter(entry => !entry.hidden);
    if (event.key === 'Enter' && event.target === search) {
      event.preventDefault();
      shown[0]?.click();
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const list: HTMLElement[] = [search, ...shown];
      const step = event.key === 'ArrowUp' ? -1 : 1;
      const index = list.indexOf(document.activeElement as HTMLElement);
      list[(Math.max(0, index) + step + list.length) % list.length].focus();
    }
  });
}
