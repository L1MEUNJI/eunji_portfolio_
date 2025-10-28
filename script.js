// Section navigation (button-based) + fade transitions
document.addEventListener('DOMContentLoaded', () => {
  const navBtns = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.section');

  function setActive(id) {
    // deactivate all
    sections.forEach(s => {
      if (s.id === id) {
        s.classList.add('active');
        // reset internal scroll to top when entering
        const inner = s.querySelector('.scrollable');
        if (inner) inner.scrollTop = 0;
      } else {
        s.classList.remove('active');
      }
    });
    navBtns.forEach(b => b.classList.toggle('active', b.dataset.target === id));
  }

  // Nav button clicks
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setActive(btn.dataset.target);
    });
  });

  // Keyboard left/right support
  let order = Array.from(sections).map(s => s.id);
  let current = order.indexOf(document.querySelector('.section.active').id);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      current = Math.min(order.length - 1, current + 1);
      setActive(order[current]);
    } else if (e.key === 'ArrowLeft') {
      current = Math.max(0, current - 1);
      setActive(order[current]);
    }
  });

  // Make initial active section 'hero' if none
  if (!document.querySelector('.section.active')) setActive('hero');

  // Small enhancement: fade-in inner elements when section becomes active
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      if (m.type === 'attributes' && m.target.classList.contains('active')) {
        const inner = m.target.querySelector('.section-inner');
        if (inner) {
          inner.style.opacity = 0;
          inner.style.transform = 'translateY(8px)';
          setTimeout(() => {
            inner.style.transition = 'opacity .6s ease, transform .6s ease';
            inner.style.opacity = 1;
            inner.style.transform = 'translateY(0)';
          }, 60);
        }
      }
    });
  });

  document.querySelectorAll('.section').forEach(s => observer.observe(s, { attributes: true }));

  // ensure sections array order matches nav order (if needed)
  // Done
});
