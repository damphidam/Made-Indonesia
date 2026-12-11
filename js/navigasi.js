// Toggle menu navigasi mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Scroll Reveal halus
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// Reader Modal untuk Artikel Karya
const articleModal = document.getElementById('articleModal');
const closeReaderBtn = document.getElementById('closeReader');
const readerConsultBtn = document.getElementById('readerConsultBtn');

document.querySelectorAll('.open-article').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('readerCategory').textContent = btn.dataset.category;
    document.getElementById('readerTitle').textContent = btn.dataset.title;
    document.getElementById('readerSpecs').textContent = btn.dataset.specs;
    document.getElementById('readerLead').textContent = btn.dataset.lead;
    document.getElementById('readerP1').textContent = btn.dataset.p1;
    document.getElementById('readerP2').textContent = btn.dataset.p2;
    document.getElementById('readerP3').textContent = btn.dataset.p3;
    articleModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeArticleReader() {
  articleModal.classList.remove('active');
  document.body.style.overflow = '';
}

closeReaderBtn.addEventListener('click', closeArticleReader);
readerConsultBtn.addEventListener('click', closeArticleReader);

articleModal.addEventListener('click', (e) => {
  if (e.target === articleModal) {
    closeArticleReader();
  }
});

// Slideshow Utama Artikel (Otomatis & Manual)
document.addEventListener('DOMContentLoaded', () => {
  // Toggle menu navigasi mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Interaksi Apresiasi & Salin Tautan Artikel
  const appreciateBtn = document.querySelector('[data-appreciate-btn]');
  if (appreciateBtn) {
    const textEl = appreciateBtn.querySelector('[data-appreciate-text]');
    const countEl = appreciateBtn.querySelector('[data-appreciate-count]');
    const storageKey = 'madein_appreciate_' + window.location.pathname;

    let liked = localStorage.getItem(storageKey) === 'true';
    let count = liked ? 1 : 0;

    function renderAppreciate() {
      appreciateBtn.classList.toggle('is-active', liked);
      appreciateBtn.setAttribute('aria-pressed', String(liked));
      if (textEl) textEl.textContent = liked ? 'Diapresiasi' : 'Apresiasi Karya';
      if (countEl) countEl.textContent = `(${count})`;
    }

    appreciateBtn.addEventListener('click', () => {
      liked = !liked;
      count = liked ? 1 : 0;
      localStorage.setItem(storageKey, String(liked));
      renderAppreciate();
    });

    renderAppreciate();
  }

  const copyLinkBtn = document.querySelector('[data-copy-link-btn]');
  if (copyLinkBtn) {
    const defaultLabel = copyLinkBtn.textContent.trim();
    copyLinkBtn.addEventListener('click', async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        }
        copyLinkBtn.textContent = 'Tautan Tersalin';
      } catch (err) {
        copyLinkBtn.textContent = 'Salin Manual dari Address Bar';
      }

      window.setTimeout(() => {
        copyLinkBtn.textContent = defaultLabel;
      }, 2200);
    });
  }

  // Scroll Reveal halus
  const revealElements = document.querySelectorAll('.reveal');

  function checkInitialReveal() {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add('active');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  window.addEventListener('load', checkInitialReveal);
  checkInitialReveal();

  // Slideshow Utama Artikel (Otomatis + Tombol + Swipe/Drag)
  const slideshow = document.querySelector('[data-slideshow]');

  if (slideshow) {
    const track = slideshow.querySelector('.slides-track');
    const slides = track ? Array.from(track.querySelectorAll('.slide-item')) : [];
    const prevBtn = slideshow.querySelector('.slide-btn.prev');
    const nextBtn = slideshow.querySelector('.slide-btn.next');
    const dots = Array.from(slideshow.querySelectorAll('.slide-dot'));

    let currentIndex = 0;
    let autoPlayTimer = null;
    const intervalTime = 4500; // 4,5 detik per slide

    function updateSlides() {
      if (!track || slides.length === 0) return;
      track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goToSlide(index) {
      if (slides.length === 0) return;
      currentIndex = (index + slides.length) % slides.length;
      updateSlides();
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (slides.length > 1) {
        autoPlayTimer = setInterval(() => {
          goToSlide(currentIndex + 1);
        }, intervalTime);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(currentIndex - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(currentIndex + 1);
        startAutoPlay();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToSlide(i);
        startAutoPlay();
      });
    });

    // Geser dengan sentuhan jari (mobile) atau drag mouse
    let startX = 0;
    let isDragging = false;

    slideshow.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      isDragging = true;
      startX = e.clientX;
      stopAutoPlay();
    });

    window.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diffX = e.clientX - startX;

      if (Math.abs(diffX) > 50) {
        if (diffX < 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }
      startAutoPlay();
    });

    slideshow.addEventListener('mouseenter', stopAutoPlay);
    slideshow.addEventListener('mouseleave', () => {
      if (!isDragging) startAutoPlay();
    });

    updateSlides();
    startAutoPlay();
  }
});