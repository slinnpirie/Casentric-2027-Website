(() => {
  if (window.location.protocol !== 'https:') return;

  const measurementId = 'G-G0GKGL1NDF';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);

  const linkEvents = new Map([
    ['mailto:strategy@casentric.com', 'contact_click'],
    ['faq.html', 'faq_click'],
    ['CaseXpert-Platform-Refined.html', 'casexpert_platform_click'],
    ['CaseXpert-Platform-Refined.html#suite', 'illustrative_claim_click']
  ]);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    const destination = link?.getAttribute('href').split('?')[0];
    const eventName = linkEvents.get(destination);
    if (eventName) window.gtag('event', eventName);
  });
})();
