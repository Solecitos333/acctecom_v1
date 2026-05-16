document.addEventListener('DOMContentLoaded',()=>{
  /* ── Loader ─────── */
  const loader=document.getElementById('pageLoader');
  if(loader){setTimeout(()=>{loader.classList.add('done');setTimeout(()=>loader.remove(),700)},1600)}

  /* ── Header scroll ─ */
  const hdr=document.querySelector('.site-header');
  let lastY=0,ticking=false;
  function updateHeader(){
    const y=scrollY;
    if(hdr){
      hdr.classList.toggle('is-scrolled',y>60);
      hdr.classList.toggle('is-hidden',y>400&&y>lastY);
    }
    /* progress bar */
    const prog=document.getElementById('pageProgress');
    if(prog){const h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(y/h*100)+'%'}
    lastY=y;ticking=false;
  }
  window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateHeader);ticking=true}},{passive:true});

  /* ── Mobile menu ─── */
  const toggle=document.getElementById('menuToggle'),mnav=document.getElementById('mobileNav');
  if(toggle&&mnav){
    toggle.addEventListener('click',()=>{toggle.classList.toggle('is-active');mnav.classList.toggle('open');document.body.style.overflow=mnav.classList.contains('open')?'hidden':''});
    mnav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('is-active');mnav.classList.remove('open');document.body.style.overflow=''}));
  }

  /* ── Active nav ──── */
  const sections=document.querySelectorAll('section[id]'),navLinks=document.querySelectorAll('.main-nav a');
  const navObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){const id=e.target.id;navLinks.forEach(l=>{l.classList.toggle('is-active',l.getAttribute('href')==='#'+id)})}})},{threshold:.2,rootMargin:'-80px 0px -50% 0px'});
  sections.forEach(s=>navObs.observe(s));

  /* ── Reveal ──────── */
  const revealObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealObs.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

  /* ── Hero Carousel ── */
  const carousel = document.getElementById('heroCarousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.hero-carousel-slide'));
    const prevBtn = carousel.querySelector('.hero-carousel-arrow--prev');
    const nextBtn = carousel.querySelector('.hero-carousel-arrow--next');
    const dotsContainer = carousel.querySelector('.hero-carousel-dots');
    const navbar = document.querySelector('.site-header');

    if (slides.length > 1) {
      let current = 0;
      let autoTimer = null;
      const AUTO_INTERVAL = 6000;
      let startX = 0;
      let isDragging = false;

      // Build Dots
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'hero-carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', i === 0 ? 'Inicio' : `Promoción ${i}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      });
      const dots = Array.from(dotsContainer.querySelectorAll('.hero-carousel-dot'));

      function updateNavbarState(slideIndex) {
        const slide = slides[slideIndex];
        const isHeroSlide = slide && slide.dataset.slide === 'hero';
        if (navbar) {
          navbar.classList.toggle('hero-slide-active', isHeroSlide);
          navbar.classList.toggle('banner-slide-active', !isHeroSlide);
        }
      }

      function goTo(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        current = index;

        slides.forEach((s, i) => {
          s.classList.toggle('active', i === current);
          s.setAttribute('aria-hidden', i !== current ? 'true' : 'false');
        });
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
        updateNavbarState(current);
        resetAutoPlay();
      }

      function next() { goTo(current + 1); }
      function prev() { goTo(current - 1); }

      if (prevBtn) prevBtn.addEventListener('click', prev);
      if (nextBtn) nextBtn.addEventListener('click', next);

      carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      });

      function startAutoPlay() {
        stopAutoPlay();
        autoTimer = setInterval(next, AUTO_INTERVAL);
      }
      function stopAutoPlay() {
        if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      }
      function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
      }

      carousel.addEventListener('mouseenter', stopAutoPlay);
      carousel.addEventListener('mouseleave', startAutoPlay);

      carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoPlay();
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) next();
          else prev();
        }
        startAutoPlay();
      }, { passive: true });

      goTo(0);
      startAutoPlay();

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) startAutoPlay();
            else stopAutoPlay();
          });
        }, { threshold: 0.15 });
        obs.observe(carousel);
      }
    } else {
      // Si solo hay un slide (solo hero corporativo), escondemos flechas/dots
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
    }
  }

  /* ── Lucide icons ── */
  if(typeof lucide!=='undefined')lucide.createIcons();
});
