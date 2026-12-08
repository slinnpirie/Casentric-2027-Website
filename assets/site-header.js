const siteHeader = document.querySelector('.site-header');
const siteMenu = siteHeader.querySelector('.site-header__menu');

siteMenu.addEventListener('click', () => {
  const isOpen = siteMenu.getAttribute('aria-expanded') === 'true';
  siteMenu.setAttribute('aria-expanded', String(!isOpen));
});

siteHeader.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    siteMenu.setAttribute('aria-expanded', 'false');
  }
});

siteHeader.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteMenu.getAttribute('aria-expanded') === 'true') {
    siteMenu.setAttribute('aria-expanded', 'false');
    siteMenu.focus();
  }
});
