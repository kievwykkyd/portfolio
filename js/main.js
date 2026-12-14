'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollSpy();
  initProjectHoverFocus();
  initCertificateModal();
  initContactFormValidation();
  initFooterYear();
});

/**
 * Responsive mobile hamburger navbar and collapsible drawer (< 1024px).
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  const mobileBrand = document.querySelector('.mobile-brand');

  if (!toggleBtn || !mobileMenu || !backdrop) {
    return;
  }

  const mobileLinks = Array.from(mobileMenu.querySelectorAll('.nav-link'));
  const desktopQuery = window.matchMedia('(min-width: 1024px)');

  const openMenu = () => {
    mobileMenu.hidden = false;
    backdrop.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (mobileMenu.hidden) {
      return;
    }

    mobileMenu.hidden = true;
    backdrop.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');

    if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener('click', () => {
    if (mobileMenu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  backdrop.addEventListener('click', () => closeMenu());

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  if (mobileBrand) {
    mobileBrand.addEventListener('click', () => closeMenu());
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      event.preventDefault();
      closeMenu({ restoreFocus: true });
    }
  });

  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}

/**
 * Synchronizes sidebar navigation active state with visible sections.
 */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main .section[id]'));

  if (!navLinks.length || !sections.length) {
    return;
  }

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href')?.slice(1);
      if (targetId) {
        setActiveLink(targetId);
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Ensure the final section activates when scrolled to the bottom of the page
  window.addEventListener(
    'scroll',
    () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 24) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          setActiveLink(lastSection.id);
        }
      }
    },
    { passive: true }
  );
}

/**
 * Desktop Project Card Hover Focus:
 * Highlights the active project card and slightly dims sibling cards.
 */
function initProjectHoverFocus() {
  const projectsList = document.getElementById('projects-list');
  if (!projectsList) {
    return;
  }

  const cards = Array.from(projectsList.querySelectorAll('.project-card'));
  if (!cards.length) {
    return;
  }

  const desktopHoverQuery = window.matchMedia('(min-width: 1024px) and (hover: hover)');

  const clearHoverFocus = () => {
    projectsList.classList.remove('has-hover');
    cards.forEach((card) => card.classList.remove('is-hovered'));
  };

  const activateCard = (activeCard) => {
    if (!desktopHoverQuery.matches) {
      return;
    }

    projectsList.classList.add('has-hover');
    cards.forEach((card) => {
      card.classList.toggle('is-hovered', card === activeCard);
    });
  };

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => activateCard(card));
    card.addEventListener('focusin', () => activateCard(card));
    card.addEventListener('mouseleave', clearHoverFocus);
    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget)) {
        clearHoverFocus();
      }
    });
  });

  desktopHoverQuery.addEventListener('change', (event) => {
    if (!event.matches) {
      clearHoverFocus();
    }
  });
}

/**
 * Accessible lightbox modal for previewing Sololearn certificate images.
 */
function initCertificateModal() {
  const modal = document.getElementById('cert-modal');
  const modalDialog = modal?.querySelector('.cert-modal-dialog');
  const modalBackdrop = modal?.querySelector('[data-modal-close]');
  const closeBtn = document.getElementById('cert-modal-close');
  const modalImg = document.getElementById('cert-modal-img');
  const modalIssuer = document.getElementById('cert-modal-issuer');
  const modalDate = document.getElementById('cert-modal-date');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalId = document.getElementById('cert-modal-id');
  const certCards = Array.from(document.querySelectorAll('.cert-card'));

  if (
    !modal ||
    !modalDialog ||
    !modalBackdrop ||
    !closeBtn ||
    !modalImg ||
    !modalIssuer ||
    !modalDate ||
    !modalTitle ||
    !modalId ||
    !certCards.length
  ) {
    return;
  }

  let lastFocusedCard = null;

  const getFocusableElements = () =>
    Array.from(
      modalDialog.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const openModal = (card) => {
    const img = card.querySelector('.cert-thumbnail img');
    const issuer = card.querySelector('.pill');
    const date = card.querySelector('.cert-date');
    const title = card.querySelector('.cert-title');
    const certId = card.querySelector('.cert-id span');

    if (!img) {
      return;
    }

    lastFocusedCard = card;

    modalImg.setAttribute('src', img.getAttribute('src') || '');
    modalImg.setAttribute('alt', img.getAttribute('alt') || '');
    modalIssuer.textContent = issuer ? issuer.textContent.trim() : '';
    modalDate.textContent = date ? date.textContent.trim() : '';
    modalTitle.textContent = title ? title.textContent.trim() : '';
    modalId.textContent = certId ? certId.textContent.trim() : '';

    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) {
      return;
    }

    modal.hidden = true;
    document.body.classList.remove('modal-open');
    modalImg.removeAttribute('src');
    modalImg.setAttribute('alt', '');

    if (lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
      lastFocusedCard.focus();
    }
    lastFocusedCard = null;
  };

  certCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        openModal(card);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableElements();
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || !modalDialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modalDialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/**
 * Real-time validation and confirmation state for the contact form.
 */
function initContactFormValidation() {
  const form = document.getElementById('contact-form');
  const successPanel = document.getElementById('form-success');
  const successSummary = document.getElementById('success-summary');
  const mailtoLaunch = document.getElementById('mailto-launch');
  const resetBtn = document.getElementById('reset-form-btn');

  if (!form || !successPanel || !successSummary || !mailtoLaunch || !resetBtn) {
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      errorEl: document.getElementById('name-error'),
      touched: false,
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) {
          return 'Please enter your name.';
        }
        if (trimmed.length < 2) {
          return 'Name must be at least 2 characters.';
        }
        return '';
      },
    },
    email: {
      input: document.getElementById('contact-email'),
      errorEl: document.getElementById('email-error'),
      touched: false,
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) {
          return 'Please enter your email address.';
        }
        if (!emailPattern.test(trimmed)) {
          return 'Please enter a valid email address (e.g., name@example.com).';
        }
        return '';
      },
    },
    message: {
      input: document.getElementById('contact-message'),
      errorEl: document.getElementById('message-error'),
      touched: false,
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) {
          return 'Please enter a message.';
        }
        if (trimmed.length < 10) {
          return 'Message must be at least 10 characters.';
        }
        return '';
      },
    },
  };

  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.errorEl) {
      return true;
    }

    const errorMessage = field.validate(field.input.value);
    field.errorEl.textContent = errorMessage;

    if (errorMessage) {
      field.input.setAttribute('aria-invalid', 'true');
      return false;
    }

    field.input.removeAttribute('aria-invalid');
    return true;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) {
      return;
    }

    field.input.addEventListener('blur', () => {
      field.touched = true;
      validateField(key);
    });

    field.input.addEventListener('input', () => {
      if (field.touched || field.input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    let allValid = true;

    Object.keys(fields).forEach((key) => {
      fields[key].touched = true;
      const isValid = validateField(key);
      if (!isValid) {
        allValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = fields[key].input;
        }
      }
    });

    if (!allValid) {
      firstInvalidInput?.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();
    const senderMessage = fields.message.input.value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${senderMessage}`
    );

    mailtoLaunch.setAttribute('href', `mailto:choloespina2005@gmail.com?subject=${subject}&body=${body}`);
    successSummary.textContent = `Thanks, ${senderName}! Your message from ${senderEmail} has been validated and is ready to send to choloespina2005@gmail.com.`;

    form.hidden = true;
    successPanel.hidden = false;
    resetBtn.focus();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      field.touched = false;
      field.errorEl.textContent = '';
      field.input.removeAttribute('aria-invalid');
    });

    successPanel.hidden = true;
    form.hidden = false;
    fields.name.input.focus();
  });
}

/**
 * Keeps the footer copyright year up to date.
 */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
