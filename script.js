document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the bottom navigation item for the section currently in view.
const dockLinks = [...document.querySelectorAll('.dock-link[href^="#"]')];
const sections = dockLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    dockLinks.forEach(link => {
      const selected = link.getAttribute('href') === '#' + visible.target.id;
      link.classList.toggle('active', selected);

      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }, {
    rootMargin: '-25% 0px -55% 0px',
    threshold: [0, 0.15, 0.35, 0.6]
  });

  sections.forEach(section => sectionObserver.observe(section));
}
