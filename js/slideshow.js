(function () {
  function buildDots(dotsContainer, totalSlides, onSelectSlide) {
    if (!dotsContainer || totalSlides <= 0) {
      return { dots: [], updateDots: () => {} };
    }

    dotsContainer.innerHTML = '';
    const dots = [];

    for (let i = 0; i < totalSlides; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slide-dot' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `Slide ${i + 1}`);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelectSlide(i);
      });
      dotsContainer.appendChild(btn);
      dots.push(btn);
    }

    function updateDots(activeIndex) {
      dots.forEach((dot, i) => {
        dot.style.display = '';
        dot.classList.toggle('active', i === activeIndex);
      });
    }

    updateDots(0);
    return { dots, updateDots };
  }

  function initSlideshow() {
    // 1. SLIDESHOW BERANDA
    const homeSlideshow = document.querySelector('[data-home-slideshow]');
    if (homeSlideshow) {
      const homeSlides = Array.from(homeSlideshow.querySelectorAll('.home-slide-item'));
      const homePrevBtn = homeSlideshow.querySelector('.slide-btn.prev');
      const homeNextBtn = homeSlideshow.querySelector('.slide-btn.next');
      const homeDotsContainer = homeSlideshow.querySelector('.slide-dots');

      let homeIndex = 0;
      let homeTimer = null;
      const homeInterval = 3000;

      const homeDotController = buildDots(
        homeDotsContainer,
        homeSlides.length,
        (targetIndex) => {
          renderHomeSlide(targetIndex);
          startHomeTimer();
        }
      );

      function renderHomeSlide(index) {
        if (!homeSlides.length) return;
        homeIndex = ((index % homeSlides.length) + homeSlides.length) % homeSlides.length;

        homeSlides.forEach((slide, i) => {
          slide.classList.toggle('active', i === homeIndex);
        });

        homeDotController.updateDots(homeIndex);
      }

      function stopHomeTimer() {
        if (homeTimer !== null) {
          window.clearInterval(homeTimer);
          homeTimer = null;
        }
      }

      function startHomeTimer() {
        stopHomeTimer();
        if (homeSlides.length > 1) {
          homeTimer = window.setInterval(() => {
            renderHomeSlide(homeIndex + 1);
          }, homeInterval);
        }
      }

      if (homePrevBtn) {
        homePrevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          renderHomeSlide(homeIndex - 1);
          startHomeTimer();
        });
      }

      if (homeNextBtn) {
        homeNextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          renderHomeSlide(homeIndex + 1);
          startHomeTimer();
        });
      }

      let homeStartX = 0;
      let homeDragging = false;

      homeSlideshow.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('a')) return;
        homeDragging = true;
        homeStartX = e.clientX;
        stopHomeTimer();
      });

      window.addEventListener('pointerup', (e) => {
        if (!homeDragging) return;
        homeDragging = false;
        const diff = e.clientX - homeStartX;
        if (Math.abs(diff) > 45) {
          renderHomeSlide(diff < 0 ? homeIndex + 1 : homeIndex - 1);
        }
        startHomeTimer();
      });

      homeSlideshow.addEventListener('mouseenter', stopHomeTimer);
      homeSlideshow.addEventListener('mouseleave', () => {
        if (!homeDragging) startHomeTimer();
      });

      renderHomeSlide(0);
      startHomeTimer();
    }

    // 2. SLIDESHOW ARTIKEL
    const articleSlideshow = document.querySelector('[data-slideshow]');
    if (articleSlideshow) {
      const track = articleSlideshow.querySelector('.slides-track');
      const slides = track ? Array.from(track.querySelectorAll('.slide-item')) : [];
      const prevBtn = articleSlideshow.querySelector('.slide-btn.prev');
      const nextBtn = articleSlideshow.querySelector('.slide-btn.next');
      const dotsContainer = articleSlideshow.querySelector('.slide-dots');

      let currentIndex = 0;
      let autoTimer = null;
      const intervalTime = 3000;

      const articleDotController = buildDots(
        dotsContainer,
        slides.length,
        (targetIndex) => {
          renderArticleSlide(targetIndex);
          startArticleTimer();
        }
      );

      function renderArticleSlide(index) {
        if (!track || !slides.length) return;
        currentIndex = ((index % slides.length) + slides.length) % slides.length;
        track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

        articleDotController.updateDots(currentIndex);
      }

      function stopArticleTimer() {
        if (autoTimer !== null) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      function startArticleTimer() {
        stopArticleTimer();
        if (slides.length > 1) {
          autoTimer = window.setInterval(() => {
            renderArticleSlide(currentIndex + 1);
          }, intervalTime);
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          renderArticleSlide(currentIndex - 1);
          startArticleTimer();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          renderArticleSlide(currentIndex + 1);
          startArticleTimer();
        });
      }

      let startX = 0;
      let isDragging = false;

      articleSlideshow.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('a')) return;
        isDragging = true;
        startX = e.clientX;
        stopArticleTimer();
      });

      window.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const diff = e.clientX - startX;
        if (Math.abs(diff) > 45) {
          renderArticleSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        }
        startArticleTimer();
      });

      articleSlideshow.addEventListener('mouseenter', stopArticleTimer);
      articleSlideshow.addEventListener('mouseleave', () => {
        if (!isDragging) startArticleTimer();
      });

      renderArticleSlide(0);
      startArticleTimer();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlideshow);
  } else {
    initSlideshow();
  }
})();