(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sky = document.querySelector('.sky');
  for (let i = 0; i < 2; i++) {
    const shooting = document.createElement('span');
    shooting.className = 'shooting-star' + (i ? ' second' : '');
    shooting.style.left = i ? '82%' : '42%';
    shooting.style.top = i ? '23%' : '8%';
    sky.append(shooting);
  }
  function sparkleAt(x, y) {
    if (reduced.matches) return;
    const burst = document.createElement('span');
    burst.className = 'sparkle-burst';
    burst.setAttribute('aria-hidden', 'true');
    burst.style.left = x + 'px';
    burst.style.top = y + 'px';
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('i');
      const angle = i * Math.PI / 6;
      const distance = 32 + Math.random() * 35;
      particle.textContent = i % 3 ? '✦' : '♡';
      particle.style.cssText = '--dx:' + Math.cos(angle) * distance + 'px;--dy:' + Math.sin(angle) * distance + 'px;font-size:' + (10 + Math.random() * 9) + 'px';
      burst.append(particle);
    }
    (document.querySelector('dialog[open]') || document.body).append(burst);
    setTimeout(() => burst.remove(), 950);
  }
  document.querySelectorAll('.wish-star').forEach(star => {
    star.setAttribute('aria-pressed', 'false');
    star.addEventListener('click', () => {
      document.querySelectorAll('.wish-star').forEach(other => other.setAttribute('aria-pressed', String(other === star)));
      const message = document.querySelector('#wish-message');
      message.textContent = star.dataset.wish;
      message.classList.remove('revealed');
      void message.offsetWidth;
      message.classList.add('revealed');
      const rect = star.getBoundingClientRect();
      sparkleAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  });
  document.querySelector('.hero-art').addEventListener('click', event => {
    if (event.detail) sparkleAt(event.clientX, event.clientY);
  });
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('scroll-pending');
        entry.target.classList.add('scroll-shown');
        observer.unobserve(entry.target);
      });
    }, {threshold: .08});
    document.querySelectorAll('.section-heading,.memory-card,.wish-panel,.care-card,.surprise-panel').forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('scroll-pending');
      observer.observe(element);
    });
    reduced.addEventListener('change', () => {
      if (reduced.matches) document.querySelectorAll('.scroll-pending').forEach(element => element.classList.remove('scroll-pending'));
    });
  }
})();
