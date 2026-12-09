export function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const offset = 80;
  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}
