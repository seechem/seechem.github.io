const copy = document.querySelector('#copy');
const status = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#bibtex').textContent);
      status.textContent = 'Citation copied.';
    } catch {
      status.textContent = 'Clipboard unavailable. Select the BibTeX above to copy it.';
    }
  });
}
