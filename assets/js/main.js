/* RUSCOMID · Interacciones de cliente */

(() => {
  'use strict';

  // ---------- Nav móvil ----------
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // ---------- Marcar página activa ----------
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav a').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ---------- Reveal on scroll ----------
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
  }

  // ---------- Pestañas de carta ----------
  const menuNav = document.querySelector('.menu-nav');
  if (menuNav) {
    menuNav.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      const cat = btn.dataset.cat;
      document.querySelectorAll('.menu-nav button').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.menu-category').forEach(c => {
        c.classList.toggle('active', c.dataset.cat === cat);
      });
    });
  }

  // ---------- Formulario reservas ----------
  const reserveForm = document.getElementById('form-reserva');
  if (reserveForm) {
    // Fecha mínima: hoy
    const dateInput = reserveForm.querySelector('input[type="date"]');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
    }
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(reserveForm)) return;
      const success = document.getElementById('reserva-success');
      const data = new FormData(reserveForm);
      const nombre = data.get('nombre');
      const fecha = data.get('fecha');
      const hora = data.get('hora');
      const personas = data.get('personas');
      if (success) {
        success.querySelector('p').textContent =
          `Gracias, ${nombre}. Reservaremos tu mesa para ${personas} el ${fecha} a las ${hora}. Recibirás un correo de confirmación en breve.`;
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      reserveForm.reset();
    });
  }

  // ---------- Formulario contacto ----------
  const contactForm = document.getElementById('form-contacto');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(contactForm)) return;
      const success = document.getElementById('contacto-success');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      contactForm.reset();
    });
  }

  function validate(form) {
    let ok = true;
    form.querySelectorAll('[required]').forEach(input => {
      const field = input.closest('.field');
      const valid = input.checkValidity();
      if (field) field.classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  form?.addEventListener?.('input', (e) => {
    const f = e.target.closest('.field.invalid');
    if (f) f.classList.remove('invalid');
  });

  document.querySelectorAll('form').forEach(f => {
    f.addEventListener('input', (e) => {
      const field = e.target.closest('.field.invalid');
      if (field) field.classList.remove('invalid');
    });
  });

  // ---------- Parallax muy sutil en hero ----------
  const heroImg = document.querySelector('.hero-media .hero-img');
  if (heroImg && window.matchMedia('(min-width: 960px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY * 0.05;
          heroImg.style.transform = `translateY(${Math.min(y, 40)}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---------- Año dinámico en footer ----------
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
