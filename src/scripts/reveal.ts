const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (motionAllowed.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      if (motionAllowed.matches && !entry.target.matches(':focus-within')) {
        entry.target.setAttribute('data-revealed', '');
      }

      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    observer.observe(element);
  });
}
