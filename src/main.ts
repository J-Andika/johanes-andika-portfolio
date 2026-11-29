const menuBtn = document.querySelector<HTMLButtonElement>('#menu-btn');
const menu = document.querySelector<HTMLElement>('#menu');

if (menuBtn && menu) {
  const setOpen = (open: boolean) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.dataset.menu = open ? 'open' : '';
    if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
    else menuBtn.focus();
  };

  menuBtn.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) setOpen(false);
  });
}

document.querySelector('#year')?.replaceChildren(String(new Date().getFullYear()));

// CV button only appears once cv.pdf is actually published.
void fetch('/cv.pdf', { method: 'HEAD' })
  .then((res) => {
    if (res.ok) document.querySelector<HTMLAnchorElement>('#cv-link')?.removeAttribute('hidden');
  })
  .catch(() => {});
