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

const sectionNav = siteHeader.querySelector("[data-track-sections]");
if (sectionNav) {
  const destinations = [...sectionNav.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(({ section }) => section);
  let currentLink;

  function updateCurrentSection() {
    const anchorOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const visibleTop = Math.max(siteHeader.getBoundingClientRect().bottom, anchorOffset) + 2;
    const nextLink = destinations.find(({ section }) => {
      const { top, bottom } = section.getBoundingClientRect();
      return top <= visibleTop && bottom > visibleTop;
    })?.link;

    if (nextLink === currentLink) return;
    currentLink?.removeAttribute("aria-current");
    nextLink?.setAttribute("aria-current", "location");
    currentLink = nextLink;
  }

  window.addEventListener("scroll", updateCurrentSection, { passive: true });
  window.addEventListener("resize", updateCurrentSection);
  window.addEventListener("pageshow", updateCurrentSection);
  updateCurrentSection();
}
