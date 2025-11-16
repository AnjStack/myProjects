(() => {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || items.length === 0) {
    // Fallback: show immediately
    items.forEach(el => el.classList.add('reveal--visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        io.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.2,
    rootMargin: '0px 0px -10% 0px'
  });

  items.forEach(el => io.observe(el));
})();
