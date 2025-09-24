// MENU RESPONSIVO
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
toggle.addEventListener('click', ()=> navLinks.classList.toggle('active'));

// ROLAGEM SUAVE
document.querySelectorAll('.nav-links a, .btn, .btn-agendar, .btn-outline').forEach(el=>{
  el.addEventListener('click', e=>{
    const href = el.getAttribute('href');
    if(!href || !href.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    // fecha menu no mobile
    navLinks.classList.remove('active');
  });
});
