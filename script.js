
// Mobile menu toggle
const toggle = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
if (toggle && links){
  toggle.addEventListener('click', ()=> links.classList.toggle('show'));
}

// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
    links && links.classList.remove('show');
  });
});

// Fade-in section tints on scroll (one-time)
const sections = document.querySelectorAll('.section');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(sec => io.observe(sec));
