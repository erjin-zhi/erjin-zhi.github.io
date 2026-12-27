function markSection() {
  let active = '#home';
  if ($('#notes').getBoundingClientRect().top <= 115) active = '#notes';
  if (
    $('#about').getBoundingClientRect().top <= 115 ||
    (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3)
  ) {
    active = '#about';
  }
  for (const link of $$('nav a')) {
    if (link.hash === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();
