(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-purelane-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('[data-slide]')];
    const dots = [...slider.querySelectorAll('[data-slide-to]')];
    if (!slides.length) return;
    let index = 0;
    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.hidden = i !== index);
      dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
    };
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    if (!reduce && slides.length > 1) setInterval(() => show(index + 1), 4200);
    show(0);
  });
})();
