/**
 * Slides Controller
 * Handles navigation, transitions, swipe, keyboard, and hash tracking
 */
(function() {
  'use strict';

  class SlidesController {
    constructor(container) {
      this.container = container;
      this.viewport = container.querySelector('.slides-viewport');
      this.slides = Array.from(container.querySelectorAll('.slide'));
      this.nav = container.querySelector('.slides-nav');
      this.prevBtn = container.querySelector('.arrow-prev');
      this.nextBtn = container.querySelector('.arrow-next');
      this.header = container.querySelector('.slides-header');
      this.footer = container.querySelector('.slides-footer');

      // Header/footer visibility config
      this.headerFirstOnly = container.classList.contains('header-first-only');
      this.footerLastOnly = container.classList.contains('footer-last-only');
      
      this.currentIndex = 0;
      this.isTransitioning = false;
      this.transitionDuration = 600; // Match CSS transition duration
      
      // Touch/swipe tracking
      this.touchStartX = 0;
      this.touchStartY = 0;
      this.touchEndX = 0;
      this.touchEndY = 0;
      this.swipeThreshold = 50;
      
      this.init();
    }

    init() {
      this.ensureActiveSlide();
      this.generateDots();
      this.bindEvents();
      this.handleInitialHash();
      this.updateNavigation();
      this.updateHeaderFooter();
    }

    ensureActiveSlide() {
      // If no slide has active class, add it to the first slide
      const hasActive = this.slides.some(slide => slide.classList.contains('active'));
      if (!hasActive && this.slides.length > 0) {
        this.slides[0].classList.add('active');
      }
    }

    // ======================
    // DOT NAVIGATION
    // ======================
    generateDots() {
      if (!this.nav) return;
      
      this.nav.innerHTML = '';
      
      this.slides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.className = 'slides-nav-dot';
        dot.setAttribute('aria-label', `Go to section ${index + 1}`);
        dot.dataset.index = index;
        
        if (index === this.currentIndex) {
          dot.classList.add('active');
        }
        
        this.nav.appendChild(dot);
      });
      
      this.dots = Array.from(this.nav.querySelectorAll('.slides-nav-dot'));
    }

    updateDots() {
      if (!this.dots) return;
      
      this.dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === this.currentIndex);
      });
    }

    // ======================
    // EVENT BINDING
    // ======================
    bindEvents() {
      // Arrow buttons
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prev());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }
      
      // Dot navigation
      if (this.nav) {
        this.nav.addEventListener('click', (e) => {
          const dot = e.target.closest('.slides-nav-dot');
          if (dot) {
            const index = parseInt(dot.dataset.index, 10);
            this.goTo(index);
          }
        });
      }
      
      // Keyboard navigation
      document.addEventListener('keydown', (e) => this.handleKeyboard(e));
      
      // Touch/swipe events
      this.container.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
      this.container.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });
      
      // Hash change
      window.addEventListener('hashchange', () => this.handleHashChange());
    }

    // ======================
    // NAVIGATION
    // ======================
    prev() {
      if (this.currentIndex > 0) {
        this.goTo(this.currentIndex - 1);
      }
    }

    next() {
      if (this.currentIndex < this.slides.length - 1) {
        this.goTo(this.currentIndex + 1);
      }
    }

    goTo(index) {
      // Bounds check
      if (index < 0 || index >= this.slides.length) return;

      // Already there or transitioning
      if (index === this.currentIndex || this.isTransitioning) return;

      const direction = index > this.currentIndex ? 'forward' : 'backward';
      const currentSlide = this.slides[this.currentIndex];
      const nextSlide = this.slides[index];

      this.isTransitioning = true;
      this.container.classList.add('is-transitioning');

      // Position the entering slide without transition first
      nextSlide.style.transition = 'none';
      nextSlide.classList.add(`entering-${direction}`);
      nextSlide.offsetHeight; // Force reflow

      // Re-enable transitions and animate
      nextSlide.style.transition = '';
      currentSlide.classList.add('transitioning', `leaving-${direction}`);
      nextSlide.classList.add('transitioning', 'active');
      nextSlide.classList.remove(`entering-${direction}`);
      currentSlide.classList.remove('active');

      // Update state
      this.currentIndex = index;
      this.updateDots();
      this.updateNavigation();
      this.updateHeaderFooter();

      // Reset scroll position on new slide
      nextSlide.scrollTop = 0;

      // Clean up after transition
      setTimeout(() => {
        currentSlide.classList.remove('transitioning', `leaving-${direction}`);
        nextSlide.classList.remove('transitioning');
        this.isTransitioning = false;
        this.container.classList.remove('is-transitioning');
      }, this.transitionDuration);
    }

    updateNavigation() {
      if (this.prevBtn) {
        this.prevBtn.disabled = this.currentIndex === 0;
      }
      if (this.nextBtn) {
        this.nextBtn.disabled = this.currentIndex === this.slides.length - 1;
      }
    }

    updateHeaderFooter() {
      // Header: hide if not on first slide (when header-first-only)
      if (this.header && this.headerFirstOnly) {
        this.header.classList.toggle('hidden', this.currentIndex > 0);
      }

      // Footer: hide if not on last slide (when footer-last-only)
      if (this.footer && this.footerLastOnly) {
        this.footer.classList.toggle('hidden', this.currentIndex < this.slides.length - 1);
      }
    }

    // ======================
    // KEYBOARD NAVIGATION
    // ======================
    handleKeyboard(e) {
      // Check if user is typing in an input or textarea
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      const isVertical = this.container.classList.contains('direction-vertical');
      
      switch (e.key) {
        case 'ArrowLeft':
          if (!isVertical) {
            e.preventDefault();
            this.prev();
          }
          break;
        case 'ArrowRight':
          if (!isVertical) {
            e.preventDefault();
            this.next();
          }
          break;
        case 'ArrowUp':
          if (isVertical) {
            // Only navigate if at top of current slide's scroll
            const currentSlide = this.slides[this.currentIndex];
            if (currentSlide.scrollTop === 0) {
              e.preventDefault();
              this.prev();
            }
          }
          break;
        case 'ArrowDown':
          if (isVertical) {
            // Only navigate if at bottom of current slide's scroll
            const currentSlide = this.slides[this.currentIndex];
            const isAtBottom = currentSlide.scrollTop + currentSlide.clientHeight >= currentSlide.scrollHeight - 1;
            if (isAtBottom) {
              e.preventDefault();
              this.next();
            }
          }
          break;
        case 'Home':
          e.preventDefault();
          this.goTo(0);
          break;
        case 'End':
          e.preventDefault();
          this.goTo(this.slides.length - 1);
          break;
      }
    }

    // ======================
    // TOUCH/SWIPE
    // ======================
    handleTouchStart(e) {
      this.touchStartX = e.changedTouches[0].screenX;
      this.touchStartY = e.changedTouches[0].screenY;
    }

    handleTouchEnd(e) {
      this.touchEndX = e.changedTouches[0].screenX;
      this.touchEndY = e.changedTouches[0].screenY;
      this.handleSwipe();
    }

    handleSwipe() {
      const deltaX = this.touchEndX - this.touchStartX;
      const deltaY = this.touchEndY - this.touchStartY;
      const isVertical = this.container.classList.contains('direction-vertical');
      
      // Determine if swipe was primarily horizontal or vertical
      const isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);
      
      if (isVertical) {
        // Vertical navigation
        if (!isHorizontalSwipe && Math.abs(deltaY) > this.swipeThreshold) {
          const currentSlide = this.slides[this.currentIndex];
          
          if (deltaY < 0) {
            // Swipe up - go to next
            const isAtBottom = currentSlide.scrollTop + currentSlide.clientHeight >= currentSlide.scrollHeight - 1;
            if (isAtBottom) {
              this.next();
            }
          } else {
            // Swipe down - go to prev
            if (currentSlide.scrollTop === 0) {
              this.prev();
            }
          }
        }
      } else {
        // Horizontal navigation
        if (isHorizontalSwipe && Math.abs(deltaX) > this.swipeThreshold) {
          if (deltaX < 0) {
            // Swipe left - go to next
            this.next();
          } else {
            // Swipe right - go to prev
            this.prev();
          }
        }
      }
    }

    // ======================
    // HASH/URL TRACKING
    // ======================
    handleInitialHash() {
      const hash = window.location.hash;
      if (hash) {
        const targetSlide = this.container.querySelector(hash);
        if (targetSlide) {
          const index = this.slides.indexOf(targetSlide);
          if (index !== -1) {
            // Set initial state without animation
            this.slides[this.currentIndex].classList.remove('active');
            this.slides[index].classList.add('active');
            this.currentIndex = index;
          }
        }
      }
    }

    handleHashChange() {
      const hash = window.location.hash;
      if (hash) {
        const targetSlide = this.container.querySelector(hash);
        if (targetSlide) {
          const index = this.slides.indexOf(targetSlide);
          if (index !== -1 && index !== this.currentIndex) {
            this.goTo(index);
          }
        }
      }
    }

    updateHash() {
      const currentSlide = this.slides[this.currentIndex];
      if (currentSlide.id) {
        history.replaceState(null, null, `#${currentSlide.id}`);
      }
    }
  }

  // ======================
  // CONTENT ENTRANCE EFFECTS
  // ======================
  function initContentEffects() {
    const fadeElements = document.querySelectorAll('.fade-from-left, .fade-from-right, .fade-from-top, .fade-from-bottom');

    if (fadeElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      threshold: 0.1
    });

    fadeElements.forEach(el => observer.observe(el));
  }

  // ======================
  // INITIALIZATION
  // ======================
  function init() {
    const containers = document.querySelectorAll('.slides-container');
    containers.forEach(container => {
      new SlidesController(container);
    });

    initContentEffects();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
