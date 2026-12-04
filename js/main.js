/**
 * Cholo Magbaril Portfolio — Main JavaScript
 * Handles scrollspy navigation, desktop project card hover focus,
 * and real-time contact form validation.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initScrollSpy();
  initProjectHoverFocus();
  initContactFormValidation();
  initFooterYear();
});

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
