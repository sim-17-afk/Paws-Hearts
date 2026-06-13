/**
 * ============================================================
 * Paws & Hearts — Pet Adoption Website
 * Complete Interactive JavaScript
 * ============================================================
 *
 * Table of Contents:
 *   0.  Utility Helpers (debounce, showToast)
 *   1.  Loading Animation
 *   2.  Navigation (hamburger, scroll effect, smooth scroll, active link)
 *   3.  Scroll Animations (IntersectionObserver)
 *   4.  Counter Animation (hero stats)
 *   5.  Parallax Effect (hero background)
 *   6.  Typing Effect (hero tagline)
 *   7.  Pet Gallery Filter
 *   8.  Pet Matching Quiz
 *   9.  Rescue Story Timeline Animation
 *  10.  Adoption Process Steps Animation
 *  11.  Volunteer Form
 *  12.  Lost & Found Tabs
 *  13.  Lost & Found Form (drag‑and‑drop file upload)
 *  14.  Donation Cards
 *  15.  Newsletter Form (footer)
 *  16.  Community Gallery Lightbox
 *  17.  Back to Top Button
 * ============================================================
 */

const initApp = () => {
  'use strict';

  /* ==========================================================
   * 0. UTILITY HELPERS
   * ========================================================== */

  /**
   * Debounce — limits how often a function fires.
   * Used for scroll / resize handlers to keep things performant.
   * @param {Function} fn  — callback
   * @param {number}   ms  — delay in milliseconds
   * @returns {Function}
   */
  const debounce = (fn, ms = 15) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), ms);
    };
  };

  /**
   * Reusable toast notification system.
   * Creates a small notification bar, appends it to <body>,
   * and automatically removes it after 3 seconds.
   *
   * @param {string} message — text to display
   * @param {'success'|'error'|'info'} type — visual style
   */
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');

    // Icon map
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    toast.innerHTML = `<span class="toast__icon">${icons[type] || ''}</span>
                        <span class="toast__message">${message}</span>`;

    // Base styles (inline so the component is self‑contained)
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      minWidth: '280px',
      padding: '14px 24px',
      borderRadius: '12px',
      color: '#fff',
      fontSize: '0.95rem',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      zIndex: '10000',
      boxShadow: '0 8px 30px rgba(0,0,0,0.18)',
      opacity: '0',
      transform: 'translateY(20px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      background:
        type === 'success'
          ? 'linear-gradient(135deg, #4caf50, #2e7d32)'
          : type === 'error'
          ? 'linear-gradient(135deg, #e53935, #b71c1c)'
          : 'linear-gradient(135deg, #1e88e5, #1565c0)',
    });

    document.body.appendChild(toast);

    // Trigger entrance animation on the next frame
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });

    // Auto‑remove after 3 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 3000);
  };

  /* ==========================================================
   * 1. LOADING ANIMATION
   * ========================================================== */

  const initLoadingScreen = () => {
    const loader = document.getElementById('loader');
    if (!loader) return;

    let hidden = false;

    const hideLoader = () => {
      if (hidden) return;        // prevent double-fire
      hidden = true;
      loader.classList.add('fade-out');
      const removeLoader = () => {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      };
      loader.addEventListener('transitionend', removeLoader, { once: true });
      // Fallback in case transitionend does not fire
      setTimeout(removeLoader, 900);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }

    // Hard safety timeout — ALWAYS hide after 3 seconds no matter what
    setTimeout(hideLoader, 3000);
  };

  initLoadingScreen();

  /* ==========================================================
   * 2. NAVIGATION
   * ========================================================== */

  const initNavigation = () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    // --- Hamburger toggle ---
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
      });

      // Close mobile menu when a nav link is clicked
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }

    // --- Navbar scroll effect ---
    if (navbar) {
      const onScroll = () => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll(); // initial check
    }

    // --- Smooth scroll for nav links ---
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // --- Active nav link highlighting via IntersectionObserver ---
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    if (sections.length && navAnchors.length) {
      const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      };

      const activateLink = (id) => {
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      };

      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateLink(entry.target.id);
          }
        });
      }, observerOptions);

      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  };

  initNavigation();

  /* ==========================================================
   * 3. SCROLL ANIMATIONS (Intersection Observer)
   * ========================================================== */

  const initScrollAnimations = () => {
    const animatedEls = document.querySelectorAll('.animate-on-scroll');
    if (!animatedEls.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target); // trigger only once
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    animatedEls.forEach((el) => observer.observe(el));
  };

  initScrollAnimations();

  /* ==========================================================
   * 4. COUNTER ANIMATION (hero stats)
   * ========================================================== */

  const initCounterAnimation = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    let hasCounted = false;

    /**
     * Animate a single counter from 0 → target over ~2 seconds.
     * Uses requestAnimationFrame for smooth 60 fps updates.
     */
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;

      const duration = 2000; // ms
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease‑out quad for a satisfying deceleration
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(eased * target);

        el.textContent = current.toLocaleString() + '+';

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    // Use IntersectionObserver on the stats wrapper so counters
    // only fire when the user scrolls to them.
    const statsSection =
      document.querySelector('.hero-stats') ||
      (statNumbers[0] && statNumbers[0].closest('section'));

    if (statsSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasCounted) {
              hasCounted = true;
              statNumbers.forEach((el) => animateCounter(el));
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(statsSection);
    }
  };

  initCounterAnimation();

  /* ==========================================================
   * 5. PARALLAX EFFECT (hero background)
   * ========================================================== */

  const initParallax = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const onScroll = () => {
      const offset = window.scrollY;
      hero.style.backgroundPositionY = `${offset * 0.5}px`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  };

  initParallax();

  /* ==========================================================
   * 6. TYPING EFFECT (hero tagline)
   * ========================================================== */

  const initTypingEffect = () => {
    const tagline = document.querySelector('.hero-tagline');
    if (!tagline) return;

    const fullText = tagline.textContent.trim();
    tagline.textContent = '';
    tagline.style.borderRight = '2px solid currentColor'; // cursor

    let charIndex = 0;

    const type = () => {
      if (charIndex < fullText.length) {
        tagline.textContent += fullText.charAt(charIndex);
        charIndex++;
        setTimeout(type, 50);
      } else {
        // Remove blinking cursor after a pause
        setTimeout(() => {
          tagline.style.borderRight = 'none';
        }, 1200);
      }
    };

    // Start after the loading screen fades
    setTimeout(type, 700);
  };

  initTypingEffect();

  /* ==========================================================
   * 7. PET GALLERY FILTER
   * ========================================================== */

  const initPetGalleryFilter = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const petCards = document.querySelectorAll('.pet-card');
    if (!filterBtns.length || !petCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category') || btn.dataset.filter || 'all';

        petCards.forEach((card) => {
          const cardCat = card.getAttribute('data-category');
          const isMatch = category === 'all' || cardCat === category;

          if (isMatch) {
            // Fade in
            card.style.display = '';
            // Force reflow so transition works after display change
            void card.offsetHeight;
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          } else {
            // Fade out, then hide
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  };

  initPetGalleryFilter();

  /* ==========================================================
   * 8. PET MATCHING QUIZ
   * ========================================================== */

  const initPetQuiz = () => {
    const quizContainer = document.querySelector('.quiz-container');
    if (!quizContainer) return;

    // --- Quiz data ---
    const questions = [
      {
        key: 'living',
        question: 'What is your living situation?',
        options: [
          { text: 'Apartment', icon: '🏢', value: 'apartment' },
          { text: 'House with yard', icon: '🏡', value: 'house' },
        ],
      },
      {
        key: 'lifestyle',
        question: 'What best describes your lifestyle?',
        options: [
          { text: 'Active & Outdoorsy', icon: '🏃', value: 'active' },
          { text: 'Relaxed & Homebody', icon: '🛋️', value: 'relaxed' },
        ],
      },
      {
        key: 'preference',
        question: 'Do you prefer dogs or cats?',
        options: [
          { text: 'Dog', icon: '🐕', value: 'dog' },
          { text: 'Cat', icon: '🐈', value: 'cat' },
        ],
      },
      {
        key: 'experience',
        question: 'What is your experience level?',
        options: [
          { text: 'First-time Owner', icon: '🌱', value: 'firsttime' },
          { text: 'Experienced', icon: '⭐', value: 'experienced' },
        ],
      },
    ];

    let currentIndex = 0;
    const answers = {};

    // Cache DOM elements inside the quiz container
    const questionText = quizContainer.querySelector('.quiz-question');
    const optionsWrap = quizContainer.querySelector('.quiz-options');
    const nextBtn = document.getElementById('quizNext');
    const backBtn = document.getElementById('quizBack');
    const progressBar = document.getElementById('quizProgressBar');
    const stepIndicator = document.getElementById('quizStepIndicator');
    const resultWrap = document.getElementById('quizResult');

    if (!questionText || !optionsWrap) return;

    /** Render the current question. */
    const renderQuestion = () => {
      const q = questions[currentIndex];
      questionText.textContent = q.question;

      optionsWrap.innerHTML = q.options
        .map(
          (opt) => `
        <button class="quiz-option ${answers[q.key] === opt.value ? 'selected' : ''}"
                data-value="${opt.value}">
          <span class="quiz-option__icon">${opt.icon}</span>
          <span class="quiz-option__text">${opt.text}</span>
        </button>`
        )
        .join('');

      // Update progress bar
      if (progressBar) {
        progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
      }

      // Update step indicator
      if (stepIndicator) {
        stepIndicator.textContent = `${currentIndex + 1} / ${questions.length}`;
      }

      // Show / hide back button
      if (backBtn) {
        backBtn.disabled = currentIndex === 0;
      }

      // Update next button text
      if (nextBtn) {
        nextBtn.textContent = currentIndex === questions.length - 1 ? 'See Result →' : 'Next →';
        nextBtn.disabled = !answers[q.key]; // disable until user picks
      }

      // Bind option clicks
      optionsWrap.querySelectorAll('.quiz-option').forEach((optBtn) => {
        optBtn.addEventListener('click', () => {
          // Remove previous selection
          optionsWrap.querySelectorAll('.quiz-option').forEach((b) => b.classList.remove('selected'));
          optBtn.classList.add('selected');
          answers[q.key] = optBtn.dataset.value;
          if (nextBtn) nextBtn.disabled = false;
        });
      });
    };

    /** Calculate & display the result. */
    const showResult = () => {
      // Determine the best match
      let pet;

      if (answers.preference === 'dog' && answers.lifestyle === 'active' && answers.living === 'house') {
        pet = {
          name: 'Max',
          breed: 'Golden Retriever',
          img: 'images/pet-max.png',
          desc: 'Max is an energetic Golden Retriever who loves long runs in the park and has a heart of gold. Perfect for your active lifestyle and spacious yard!',
        };
      } else if (answers.preference === 'cat' && answers.lifestyle === 'relaxed') {
        pet = {
          name: 'Luna',
          breed: 'Persian Cat',
          img: 'images/pet-luna.png',
          desc: "Luna is a calm and elegant Persian who enjoys cozy afternoons and gentle head scratches. She'll be the perfect companion for quiet evenings at home.",
        };
      } else if (answers.preference === 'dog' && answers.lifestyle === 'active' && answers.living === 'apartment') {
        pet = {
          name: 'Rocky',
          breed: 'Indie Dog',
          img: 'images/pet-rocky.png',
          desc: "Rocky is a spirited Indie Dog with boundless energy yet adapts well to apartment life. He'll keep you on your toes and fill your home with joy!",
        };
      } else if (answers.preference === 'dog' && answers.lifestyle === 'relaxed') {
        pet = {
          name: 'Daisy',
          breed: 'Labrador',
          img: 'images/pet-daisy.png',
          desc: "Daisy is a gentle Labrador who loves lazy Sunday mornings and belly rubs. She's incredibly friendly and great with families.",
        };
      } else {
        // Default fallback
        pet = {
          name: 'Buddy',
          breed: 'Mixed Breed',
          img: 'images/pet-max.png',
          desc: 'Buddy is an affectionate mixed-breed pup who adapts to any home and lifestyle. Every day with him is an adventure!',
        };
      }

      // Hide question UI, show result
      questionText.style.display = 'none';
      optionsWrap.style.display = 'none';
      const quizCard = quizContainer.querySelector('.quiz-card');
      if (quizCard) quizCard.style.display = 'none';
      const quizNav = quizContainer.querySelector('.quiz-nav');
      if (quizNav) quizNav.style.display = 'none';

      if (resultWrap) {
        resultWrap.style.display = '';
        resultWrap.innerHTML = `
          <div class="quiz-result-card animate-on-scroll visible">
            <img src="${pet.img}" alt="${pet.name}" class="quiz-result-img" />
            <h3 class="quiz-result-name">${pet.name}</h3>
            <p class="quiz-result-breed">${pet.breed}</p>
            <p class="quiz-result-desc">${pet.desc}</p>
            <button class="btn btn-primary quiz-meet-btn">Meet ${pet.name}</button>
            <button class="btn btn-secondary quiz-retake-btn">Retake Quiz</button>
          </div>
        `;

        // Retake
        resultWrap.querySelector('.quiz-retake-btn')?.addEventListener('click', () => {
          currentIndex = 0;
          Object.keys(answers).forEach((k) => delete answers[k]);
          resultWrap.style.display = 'none';
          const quizCard = quizContainer.querySelector('.quiz-card');
          if (quizCard) quizCard.style.display = '';
          const quizNav = quizContainer.querySelector('.quiz-nav');
          if (quizNav) quizNav.style.display = '';
          renderQuestion();
        });

        // Meet pet CTA
        resultWrap.querySelector('.quiz-meet-btn')?.addEventListener('click', () => {
          showToast(`We'd love to introduce you to ${pet.name}! A counsellor will reach out soon.`, 'success');
        });
      }
    };

    // --- Button bindings ---
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          renderQuestion();
        } else {
          showResult();
        }
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex--;
          renderQuestion();
        }
      });
    }

    // Initial render
    renderQuestion();
  };

  initPetQuiz();

  /* ==========================================================
   * 9. RESCUE STORY TIMELINE ANIMATION
   * ========================================================== */

  const initTimelineAnimation = () => {
    const items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Staggered delay based on element index
            const idx = Array.from(items).indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 200);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    items.forEach((item) => observer.observe(item));
  };

  initTimelineAnimation();

  /* ==========================================================
   * 10. ADOPTION PROCESS STEPS ANIMATION
   * ========================================================== */

  const initProcessSteps = () => {
    const steps = document.querySelectorAll('.process-step');
    if (!steps.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(steps).indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 200);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    steps.forEach((step) => observer.observe(step));
  };

  initProcessSteps();

  /* ==========================================================
   * 11. VOLUNTEER FORM
   * ========================================================== */

  const initVolunteerForm = () => {
    const form = document.querySelector('#volunteer-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation — check all required fields have a value
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('input-error');
        } else {
          field.classList.remove('input-error');
        }
      });

      if (!isValid) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      // Show inline success message
      const successMsg = document.createElement('div');
      successMsg.className = 'form-success';
      successMsg.innerHTML = "🎉 Thank you for volunteering! We'll be in touch soon.";
      Object.assign(successMsg.style, {
        padding: '16px 20px',
        marginTop: '16px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
        color: '#2e7d32',
        fontWeight: '600',
        textAlign: 'center',
        opacity: '0',
        transform: 'translateY(10px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      });

      form.appendChild(successMsg);

      // Trigger animation
      requestAnimationFrame(() => {
        successMsg.style.opacity = '1';
        successMsg.style.transform = 'translateY(0)';
      });

      form.reset();

      // Remove success message after 5 seconds
      setTimeout(() => {
        successMsg.style.opacity = '0';
        successMsg.style.transform = 'translateY(-10px)';
        successMsg.addEventListener('transitionend', () => successMsg.remove(), { once: true });
      }, 5000);
    });
  };

  initVolunteerForm();

  /* ==========================================================
   * 12. LOST & FOUND TABS
   * ========================================================== */

  const initLostFoundTabs = () => {
    const tabs = document.querySelectorAll('.lf-tab');
    const panels = document.querySelectorAll('.lf-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        // Deactivate all
        tabs.forEach((t) => t.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        // Activate clicked
        tab.classList.add('active');
        const tabId = tab.dataset.tab;
        const targetPanel = tabId ? document.getElementById(`panel-${tabId}`) : null;
        if (targetPanel) {
          targetPanel.classList.add('active');
        } else {
          // Fallback: activate the panel at the same index
          const idx = Array.from(tabs).indexOf(tab);
          if (panels[idx]) panels[idx].classList.add('active');
        }
      });
    });
  };

  initLostFoundTabs();

  /* ==========================================================
   * 13. LOST & FOUND FORM (drag‑and‑drop file upload)
   * ========================================================== */

  const initLostFoundForm = () => {
    // Handle ALL file upload areas
    const uploadAreas = document.querySelectorAll('.file-upload');

    uploadAreas.forEach((uploadArea) => {
      const fileInput = uploadArea.querySelector('.file-input');

      // Click to browse
      uploadArea.addEventListener('click', () => {
        if (fileInput) fileInput.click();
      });

      // Drag & drop
      const highlight = () => uploadArea.classList.add('drag-over');
      const unhighlight = () => uploadArea.classList.remove('drag-over');

      ['dragenter', 'dragover'].forEach((evt) =>
        uploadArea.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          highlight();
        })
      );
      ['dragleave', 'drop'].forEach((evt) =>
        uploadArea.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
          unhighlight();
        })
      );

      uploadArea.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length && fileInput) {
          fileInput.files = files;
          showFilePreview(uploadArea, files[0]);
        }
      });

      if (fileInput) {
        fileInput.addEventListener('change', () => {
          if (fileInput.files.length) {
            showFilePreview(uploadArea, fileInput.files[0]);
          }
        });
      }
    });

    function showFilePreview(area, file) {
      const nameEl = area.querySelector('.file-name');
      if (nameEl) {
        nameEl.textContent = `📎 ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      }
    }

    // Handle form submissions
    const lfForms = document.querySelectorAll('.lf-form');
    lfForms.forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Your report has been submitted successfully! We will spread the word.', 'success');
        form.reset();
        // Reset file name displays
        form.querySelectorAll('.file-name').forEach((fn) => (fn.textContent = ''));
      });
    });
  };

  initLostFoundForm();

  /* ==========================================================
   * 14. DONATION CARDS
   * ========================================================== */

  const initDonationCards = () => {
    const cards = document.querySelectorAll('.donation-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        cards.forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Donate Now buttons
    document.querySelectorAll('.donate-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation(); // don't bubble to card
        showToast('Thank you for your generous donation! 🐾❤️', 'success');
      });
    });
  };

  initDonationCards();

  /* ==========================================================
   * 15. NEWSLETTER FORM (footer)
   * ========================================================== */

  const initNewsletterForm = () => {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = form.querySelector('input[type="email"]') || form.querySelector('input');
      if (!emailInput) return;

      const email = emailInput.value.trim();

      // Simple email regex validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      showToast("You've subscribed successfully! Welcome to the pack 🐾", 'success');
      form.reset();
    });
  };

  initNewsletterForm();

  /* ==========================================================
   * 16. COMMUNITY GALLERY LIGHTBOX
   * ========================================================== */

  const initGalleryLightbox = () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (!galleryItems.length) return;

    // Create lightbox overlay (once)
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    Object.assign(lightbox.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '9999',
      background: 'rgba(0,0,0,0.85)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      opacity: '0',
      transition: 'opacity 0.3s ease',
      cursor: 'zoom-out',
    });

    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close lightbox" style="
        position:absolute;top:20px;right:24px;
        background:none;border:none;color:#fff;font-size:2.2rem;cursor:pointer;
        z-index:10;line-height:1;
      ">&times;</button>
      <img class="lightbox-img" src="" alt="" style="
        max-width:90%;max-height:80vh;border-radius:10px;
        box-shadow:0 8px 40px rgba(0,0,0,0.5);
        transform:scale(0.9);transition:transform 0.3s ease;
      " />
      <p class="lightbox-caption" style="
        color:#fff;margin-top:14px;font-size:1rem;text-align:center;max-width:80%;
      "></p>
    `;

    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('.lightbox-img');
    const lbCaption = lightbox.querySelector('.lightbox-caption');
    const lbClose = lightbox.querySelector('.lightbox-close');

    /** Open lightbox with the given image. */
    const openLightbox = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || '';
      lbCaption.textContent = alt || '';
      lightbox.style.display = 'flex';
      requestAnimationFrame(() => {
        lightbox.style.opacity = '1';
        lbImg.style.transform = 'scale(1)';
      });
      document.body.style.overflow = 'hidden';
    };

    /** Close the lightbox. */
    const closeLightbox = () => {
      lightbox.style.opacity = '0';
      lbImg.style.transform = 'scale(0.9)';
      lightbox.addEventListener(
        'transitionend',
        () => {
          lightbox.style.display = 'none';
          document.body.style.overflow = '';
        },
        { once: true }
      );
    };

    // Click handlers
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) openLightbox(img.src, img.alt);
      });
      item.style.cursor = 'zoom-in';
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Keyboard — Escape to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.style.display === 'flex') {
        closeLightbox();
      }
    });
  };

  initGalleryLightbox();

  /* ==========================================================
   * 17. BACK TO TOP BUTTON
   * ========================================================== */

  const initBackToTop = () => {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '&#8679;'; // ⇧ arrow
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      border: 'none',
      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
      color: '#fff',
      fontSize: '1.5rem',
      cursor: 'pointer',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: '0',
      transform: 'translateY(20px)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      zIndex: '8000',
    });

    document.body.appendChild(btn);

    const toggleBtn = debounce(() => {
      if (window.scrollY > 500) {
        btn.style.display = 'flex';
        requestAnimationFrame(() => {
          btn.style.opacity = '1';
          btn.style.transform = 'translateY(0)';
        });
      } else {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        btn.addEventListener('transitionend', () => {
          if (window.scrollY <= 500) btn.style.display = 'none';
        }, { once: true });
      }
    }, 100);

    window.addEventListener('scroll', toggleBtn, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  initBackToTop();

  /* ==========================================================
   * DONE — all features initialised 🐾
   * ========================================================== */
  console.log('🐾 Paws & Hearts JS loaded successfully.');
};

// Run immediately if DOM is already ready, otherwise wait for it
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
