// mobile menu toggle
const btn = document.getElementById('menu-toggle');
const nav = document.getElementById('nav-links');
btn && btn.addEventListener('click', () => nav.classList.toggle('show'));

// smooth scroll for internal links (close menu on click mobile)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      nav.classList.remove('show');
    }
  });
});
