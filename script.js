document.addEventListener('DOMContentLoaded', function () {

  /* =========================
     DYNAMIC GREETING
  ========================= */
  // function setGreeting() {
  //   const greetingEl = document.getElementById('greeting');
  //   if (!greetingEl) return;

  //   const hour = new Date().getHours();
  //   let greeting = 'Hi';

  //   if (hour >= 5 && hour < 12) greeting = 'Good morning';
  //   else if (hour >= 12 && hour < 15) greeting = 'Good afternoon';
  //   else greeting = 'Good evening';

  //   greetingEl.innerHTML = `${greeting}, I'm<br>
  //     <span class="gradient-text">Insanity Dzikriyana</span>`;
  // }
  // setGreeting();

  /* =========================
     SCROLL PROGRESS + BACK TO TOP
  ========================= */
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (scrollProgress) {
      const winScroll =
        document.documentElement.scrollTop || document.body.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      scrollProgress.style.width = (winScroll / height) * 100 + '%';
    }

    if (backToTop) {
      backToTop.classList.toggle('show', window.scrollY > 400);
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================
     NAVBAR SCROLL
  ========================= */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  /* =========================
     HAMBURGER MENU
  ========================= */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow =
        navLinks.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* =========================
     SMOOTH SCROLL
  ========================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    });
  });

  /* =========================
     CUSTOM CURSOR
  ========================= */
  const cursor = document.getElementById('customCursor');
  if (
    cursor &&
    !('ontouchstart' in window || navigator.maxTouchPoints > 0)
  ) {
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    document
      .querySelectorAll(
        'a, button, .btn, .project-card, .service-card, .certificate-card'
      )
      .forEach(el => {
        el.addEventListener('mouseenter', () =>
          cursor.classList.add('hover')
        );
        el.addEventListener('mouseleave', () =>
          cursor.classList.remove('hover')
        );
      });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  /* =========================
     CONTACT FORM
  ========================= */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subjectSelect = document.getElementById('subject');
      const subject = subjectSelect.options[subjectSelect.selectedIndex].text;
      const message = document.getElementById('message').value.trim();
      const text = `Halo Insan, saya ${name}.\nEmail: ${email}\nSubjek: ${subject}\n\n${message}`;
      window.open(`https://wa.me/6285126030353?text=${encodeURIComponent(text)}`, '_blank');
    });
  }

  /* =========================
     MODAL IMAGE
  ========================= */
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');

  if (modal && modalImage && modalClose) {
    document
      .querySelectorAll('.gallery-item, .certificate-card')
      .forEach(item => {
        item.addEventListener('click', () => {
          const img = item.querySelector('img');
          if (!img) return;
          modalImage.src = img.src;
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        });
      });

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  /* =========================
     INTERSECTION OBSERVER
  ========================= */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document
    .querySelectorAll(
      '.timeline-card, .service-card, .project-card, .certificate-card, .testimonial-card'
    )
    .forEach(el => observer.observe(el));

  /* =========================
     LEAFLET MAP
  ========================= */
  function initMap() {
    const mapEl = document.getElementById('location-map');
    if (!mapEl || typeof L === 'undefined') return;

    const coords = [-6.914744, 107.60981];
    const map = L.map(mapEl).setView(coords, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    L.marker(coords).addTo(map).bindPopup(
      `<strong>Insanity Dzikriyana</strong><br>Bandung, West Java`
    );
  }
  initMap();

  /* =========================
     FOOTER YEAR
  ========================= */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
/* =========================
   3D TILT PROFILE HOVER (INTERAKTIF)
========================= */
const profileWrapper = document.querySelector('.hero-image-wrapper');
if (profileWrapper && window.innerWidth > 768) {
  const handleMouseMove = (e) => {
    const rect = profileWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Rotasi halus berdasarkan posisi mouse
    const rotateY = ((x - centerX) / centerX) * 4;   // ±4 derajat
    const rotateX = ((centerY - y) / centerY) * 4;  // terbalik (atas = positif)

    profileWrapper.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    const img = profileWrapper.querySelector('img');
    if (img) img.style.transform = `translateZ(30px) scale(1.05)`;
  };

  const resetTransform = () => {
    profileWrapper.style.transform = '';
    const img = profileWrapper.querySelector('img');
    if (img) img.style.transform = '';
  };

  profileWrapper.addEventListener('mousemove', handleMouseMove);
  profileWrapper.addEventListener('mouseleave', resetTransform);
}
});
