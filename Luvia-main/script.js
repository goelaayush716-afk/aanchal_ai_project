/* =============================================
   YOUR STYLE — Luxury Designer Bags
   Modern Animations & Interactivity
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     PRODUCT DATA — Luxury Bags
     ========================================== */
  const products = {
    handbag: {
      category: 'Designer Collection',
      title: 'Royal Luxe Leather Handbag',
      tagline: 'Timeless sophistication for the modern woman.',
      description: 'Crafted from premium Italian leather with gold-finished hardware for timeless sophistication. Features a spacious interior with multiple compartments, secure magnetic closure, and scratch-resistant leather that ages beautifully.',
      price: '₹18,999',
      image: 'images/designer-handbag.png',
      features: [
        'Premium Italian leather',
        'Gold-plated hardware',
        'Spacious interior with organizer pockets',
        'Secure magnetic snap closure',
        'Scratch-resistant finish',
        'Detachable shoulder strap'
      ]
    },
    clutch: {
      category: 'Evening Collection',
      title: 'Crystal Noir Evening Clutch',
      tagline: 'Elegance in every detail.',
      description: 'A stunning evening clutch adorned with hand-set crystal embellishments on premium satin. Features a concealed chain strap, plush velvet lining, and enough room for your essentials. The perfect accessory for weddings, galas, and special occasions.',
      price: '₹8,999',
      image: 'images/evening-clutch.png',
      features: [
        'Hand-set crystal embellishments',
        'Premium satin exterior',
        'Velvet-lined interior',
        'Concealed gold chain strap',
        'Secure clasp closure',
        'Compact yet spacious design'
      ]
    },
    tote: {
      category: 'Tote Collection',
      title: 'Emerald Luxe Leather Tote',
      tagline: 'Spacious sophistication for the modern woman.',
      description: 'The Emerald Luxe Tote redefines everyday luxury. Crafted from full-grain leather in a rich emerald hue with gold-plated zippers and hardware. The spacious interior accommodates laptops, documents, and daily essentials while maintaining an elegant silhouette.',
      price: '₹14,999',
      image: 'images/luxury-tote.png',
      features: [
        'Full-grain leather construction',
        'Gold-plated zipper & hardware',
        'Padded laptop compartment',
        'Interior organizer pockets',
        'Reinforced handles',
        'Durable metal base studs'
      ]
    },
    limited: {
      category: 'Limited Edition',
      title: 'Royal Heritage Collection',
      tagline: 'Exclusively crafted. Hand-numbered.',
      description: 'The Royal Heritage bag is our most exclusive creation. Only 100 pieces will ever exist, each hand-numbered and crafted from rose gold metallic leather with an intricate embossed monogram pattern. Gold chain handles and crystal accents complete this collector\'s masterpiece.',
      price: '₹45,000',
      image: 'images/limited-edition-bag.png',
      features: [
        'Rose gold metallic leather',
        'Hand-embossed monogram pattern',
        'Gold chain handle with leather grip',
        'Swarovski crystal accents',
        'Hand-numbered certificate',
        'Luxury collector\'s packaging'
      ]
    }
  };

  /* ==========================================
     LOADING SCREEN
     ========================================== */
  const loader = document.getElementById('loader');
  const loaderProgress = document.getElementById('loaderProgress');

  if (loader && loaderProgress) {
    let progress = 0;
    const loadInterval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loadInterval);
        setTimeout(() => loader.classList.add('hidden'), 400);
      }
      loaderProgress.style.width = progress + '%';
    }, 150);
  }

  /* ==========================================
     CUSTOM CURSOR
     ========================================== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  if (cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    // Smooth ring follow with lerp
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .product-card, .gallery-thumb, input, select, .dot');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('hover');
        cursorRing.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('hover');
        cursorRing.classList.remove('hover');
      });
    });
  }

  /* ==========================================
     HERO PARTICLES
     ========================================== */
  const particleContainer = document.getElementById('heroParticles');
  if (particleContainer) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (6 + Math.random() * 6) + 's';
      particle.style.width = particle.style.height = (2 + Math.random() * 3) + 'px';
      particleContainer.appendChild(particle);
    }
  }

  /* ==========================================
     TEXT REVEAL ANIMATION
     ========================================== */
  const textRevealElements = document.querySelectorAll('.text-reveal');
  textRevealElements.forEach(el => {
    const text = el.innerHTML;
    const lines = text.split('<br>');
    el.innerHTML = lines.map(line =>
      `<span class="line"><span class="line-inner">${line.trim()}</span></span>`
    ).join('');
  });

  /* ==========================================
     NAVBAR SCROLL & PARALLAX
     ========================================== */
  const navbar = document.getElementById('navbar');
  const heroBg = document.getElementById('heroBg');

  function onScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (heroBg) {
      heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.15}px)`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==========================================
     MOBILE MENU
     ========================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ==========================================
     SCROLL REVEAL with Stagger
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger delay for items in grids
        const delay = entry.target.closest('.collection-grid, .about-values, .craft-features')
          ? index * 100
          : 0;
        setTimeout(() => entry.target.classList.add('active'), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================
     3D CARD TILT EFFECT
     ========================================== */
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  /* ==========================================
     MAGNETIC BUTTON EFFECT
     ========================================== */
  const magneticBtns = document.querySelectorAll('.magnetic');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  /* ==========================================
     TESTIMONIAL SLIDER
     ========================================== */
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('#testimonialDots .dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    if (!track) return;
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  if (dots.length) {
    dots.forEach(dot => {
      dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide)));
    });
    setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
  }

  /* ==========================================
     COUNTDOWN TIMER
     ========================================== */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  if (cdDays) {
    const dropDate = new Date();
    dropDate.setDate(dropDate.getDate() + 30);

    function updateCountdown() {
      const now = Date.now();
      const diff = dropDate - now;
      if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMins.textContent = '00';
        cdSecs.textContent = '00';
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      cdDays.textContent = String(d).padStart(2, '0');
      cdHours.textContent = String(h).padStart(2, '0');
      cdMins.textContent = String(m).padStart(2, '0');
      cdSecs.textContent = String(s).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ==========================================
     QUICK VIEW MODAL
     ========================================== */
  const modalOverlay = document.getElementById('quickViewModal');

  window.openModal = function (productKey) {
    const product = products[productKey];
    if (!product || !modalOverlay) return;

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.title;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalTagline').textContent = product.tagline;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;

    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = product.features.map(f => `<li>${f}</li>`).join('');

    modalOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function () {
    if (modalOverlay) {
      modalOverlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  };

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ==========================================
     BUTTON RIPPLE EFFECT
     ========================================== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ==========================================
     PRODUCT PAGE: Gallery
     ========================================== */
  const galleryMain = document.querySelector('.gallery-main img');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  if (galleryMain && thumbs.length) {
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        // Smooth image transition
        galleryMain.style.opacity = '0';
        setTimeout(() => {
          galleryMain.src = thumb.querySelector('img').src;
          galleryMain.style.opacity = '1';
        }, 200);
      });
    });

    // Add smooth opacity transition to gallery main
    galleryMain.style.transition = 'opacity 0.3s ease, transform 0.4s ease';

    // Zoom on hover (follow mouse)
    const galleryContainer = document.querySelector('.gallery-main');
    if (galleryContainer) {
      galleryContainer.addEventListener('mousemove', (e) => {
        const rect = galleryContainer.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        galleryMain.style.transformOrigin = `${x}% ${y}%`;
      });

      galleryContainer.addEventListener('mouseleave', () => {
        galleryMain.style.transformOrigin = 'center center';
      });
    }
  }

  /* ==========================================
     SMOOTH SECTION SEPARATOR ANIMATION
     ========================================== */
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.position = 'relative';
  });

});
