/**
 * Kesar Bakes — Interactive Frontend Logic (Vanilla JS)
 * Handles menu rendering, category filtering, mobile navigation,
 * enquiry form validation (frontend-only simulated submission),
 * optional LocalStorage enquiry log, and WhatsApp message preparation.
 */

(function () {
  'use strict';

  const config = window.KESAR_CONFIG;
  if (!config) return;

  const STORAGE_KEY = 'kesar_bakes_enquiries';

  const ICONS = {
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    enquire:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  };

  /* ------------------------------------------------------------------
   * Utility Helpers
   * ------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isWhatsAppPlaceholder() {
    const raw = String(config.whatsappNumber || '').trim();
    const digitsOnly = raw.replace(/\D/g, '');
    return !raw || /x/i.test(raw) || digitsOnly.length < 10;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg || 'Copied to clipboard!'))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard!');
    } catch (e) {
      showToast('Please select and copy the text manually.');
    }
    document.body.removeChild(temp);
  }

  /* ------------------------------------------------------------------
   * WhatsApp Message Builder & Safe Placeholder Modal
   * ------------------------------------------------------------------ */
  function buildWhatsAppMessage(details = {}) {
    const lines = [
      `Hello ${config.businessName}! I would like to enquire about an order.`,
    ];

    if (details.product) {
      lines.push(`Product: ${details.product}`);
    }
    if (details.category && details.category !== 'All') {
      lines.push(`Category: ${details.category}`);
    }
    if (details.quantity) {
      lines.push(`Quantity: ${details.quantity}`);
    }
    if (details.priceLabel) {
      lines.push(`Menu Price: ${details.priceLabel}`);
    }
    if (details.deliveryDate) {
      lines.push(`Preferred Delivery Date: ${details.deliveryDate}`);
    }
    if (details.customerName) {
      lines.push(`Name: ${details.customerName}`);
    }
    if (details.phone) {
      lines.push(`Mobile: ${details.phone}`);
    }
    if (details.email) {
      lines.push(`Email: ${details.email}`);
    }
    if (details.message) {
      lines.push(`Special Notes: ${details.message}`);
    }

    lines.push('Please share availability and order details. Thank you!');
    return lines.join('\n');
  }

  function openWhatsAppModal(message) {
    const modal = document.getElementById('whatsapp-modal');
    const msgBox = document.getElementById('wa-message-preview');
    const numberLabel = document.getElementById('wa-config-value');
    if (!modal || !msgBox) return;

    msgBox.value = message;
    if (numberLabel) {
      numberLabel.textContent = config.whatsappNumber;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const copyBtn = document.getElementById('wa-copy-btn');
    if (copyBtn) copyBtn.focus();
  }

  function closeWhatsAppModal() {
    const modal = document.getElementById('whatsapp-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function triggerWhatsApp(details) {
    const message = buildWhatsAppMessage(details);
    if (isWhatsAppPlaceholder()) {
      openWhatsAppModal(message);
      return;
    }
    const cleanDigits = String(config.whatsappNumber).replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  function setupWhatsAppModalEvents() {
    const modal = document.getElementById('whatsapp-modal');
    const closeBtn = document.getElementById('wa-modal-close');
    const closeBtnFooter = document.getElementById('wa-modal-done');
    const copyBtn = document.getElementById('wa-copy-btn');
    const msgBox = document.getElementById('wa-message-preview');

    [closeBtn, closeBtnFooter].forEach((btn) => {
      if (btn) btn.addEventListener('click', closeWhatsAppModal);
    });

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeWhatsAppModal();
      });
    }

    if (copyBtn && msgBox) {
      copyBtn.addEventListener('click', () => {
        copyText(msgBox.value, 'WhatsApp message copied!');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        closeWhatsAppModal();
      }
    });
  }

  /* ------------------------------------------------------------------
   * Sticky Header, Mobile Navigation & Active Link Highlighting
   * ------------------------------------------------------------------ */
  function setupNavigation() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const backdrop = document.getElementById('nav-backdrop');
    const links = Array.from(document.querySelectorAll('.nav-link'));

    function setMenuOpen(open) {
      if (!navLinks || !toggle || !backdrop) return;
      navLinks.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isOpen = navLinks && navLinks.classList.contains('open');
        setMenuOpen(!isOpen);
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => setMenuOpen(false));
    }

    links.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks && navLinks.classList.contains('open')) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && navLinks && navLinks.classList.contains('open')) {
        setMenuOpen(false);
      }
    });

    // Header scroll shadow
    function handleScroll() {
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 18);
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Active nav highlight via IntersectionObserver
    const sections = links
      .map((link) => {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const targetHref = `#${entry.target.id}`;
              links.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === targetHref);
              });
            }
          });
        },
        { rootMargin: '-28% 0px -62% 0px', threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ------------------------------------------------------------------
   * Menu Filters & Product Cards
   * ------------------------------------------------------------------ */
  let activeCategory = 'All';

  function renderFilterButtons() {
    const filterBar = document.getElementById('menu-filters');
    if (!filterBar) return;

    filterBar.innerHTML = config.categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-btn${cat === activeCategory ? ' active' : ''}"
            data-category="${escapeHtml(cat)}"
            aria-pressed="${cat === activeCategory}"
          >
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category') || 'All';
        filterBar.querySelectorAll('.filter-btn').forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle('active', isActive);
          other.setAttribute('aria-pressed', String(isActive));
        });
        renderMenuCards();
      });
    });
  }

  function renderMenuCards() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const filtered =
      activeCategory === 'All'
        ? config.products
        : config.products.filter((item) => item.category === activeCategory);

    if (!filtered.length) {
      grid.innerHTML = '<p style="text-align:center;grid-column:1/-1;">No items found in this category.</p>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
          <article class="product-card" data-product-id="${escapeHtml(item.id)}">
            <div class="product-media">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.alt)}"
                width="800"
                height="600"
                loading="lazy"
              />
              <span class="product-category-pill">${escapeHtml(item.category)}</span>
              <span class="product-eggless-dot" title="Eggless by default" aria-label="Eggless option"></span>
            </div>
            <div class="product-body">
              <h3 class="product-title">${escapeHtml(item.name)}</h3>
              <p class="product-weight">${escapeHtml(item.packSize)} &bull; Eggless by default</p>
              <p class="product-desc">${escapeHtml(item.description)}</p>
              <div class="product-price-row">
                <span class="product-price">${escapeHtml(item.priceLabel)}</span>
                ${
                  item.advanceNotice
                    ? '<span class="product-badge-notice">24h notice</span>'
                    : ''
                }
              </div>
              <div class="product-actions">
                <button
                  type="button"
                  class="btn btn-primary btn-sm js-enquire-product"
                  data-id="${escapeHtml(item.id)}"
                >
                  ${ICONS.enquire}
                  <span>Enquire Now</span>
                </button>
                <button
                  type="button"
                  class="btn btn-whatsapp btn-sm js-whatsapp-product"
                  data-id="${escapeHtml(item.id)}"
                >
                  ${ICONS.whatsapp}
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join('');

    grid.querySelectorAll('.js-enquire-product').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = config.products.find((p) => p.id === btn.getAttribute('data-id'));
        if (product) prefillEnquiryForm(product);
      });
    });

    grid.querySelectorAll('.js-whatsapp-product').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = config.products.find((p) => p.id === btn.getAttribute('data-id'));
        if (!product) return;
        const qtyInput = document.getElementById('enquiry-qty');
        const qty = qtyInput && Number(qtyInput.value) > 0 ? qtyInput.value : '1';
        triggerWhatsApp({
          product: `${product.name} (${product.packSize})`,
          category: product.category,
          priceLabel: product.priceLabel,
          quantity: qty,
        });
      });
    });
  }

  /* ------------------------------------------------------------------
   * Reviews Renderer
   * ------------------------------------------------------------------ */
  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;

    const starsMarkup = ICONS.star.repeat(5);

    grid.innerHTML = config.reviews
      .map(
        (review) => `
          <article class="review-card">
            <div class="review-quote-mark" aria-hidden="true">&ldquo;</div>
            <div class="review-stars" role="img" aria-label="5 out of 5 stars (sample review)">
              ${starsMarkup}
            </div>
            <p class="review-text">&ldquo;${escapeHtml(review.quote)}&rdquo;</p>
            <div class="review-footer">
              <span class="review-author">${escapeHtml(review.label)}</span>
              <span class="review-tag">${escapeHtml(review.tag)}</span>
            </div>
          </article>
        `
      )
      .join('');
  }

  /* ------------------------------------------------------------------
   * Enquiry Form: Dropdown Sync, Prefill, Validation & Submission
   * ------------------------------------------------------------------ */
  function populateCategoryDropdown() {
    const catSelect = document.getElementById('enquiry-category');
    if (!catSelect) return;

    const categories = config.categories.filter((c) => c !== 'All');
    catSelect.innerHTML =
      '<option value="">Select a category</option>' +
      categories
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join('');
  }

  function populateProductDropdown(selectedCategory, selectedProductName) {
    const prodSelect = document.getElementById('enquiry-product');
    if (!prodSelect) return;

    const list = selectedCategory
      ? config.products.filter((p) => p.category === selectedCategory)
      : config.products;

    prodSelect.innerHTML =
      '<option value="">Select a product</option>' +
      list
        .map((p) => {
          const fullLabel = `${p.name} (${p.packSize}) – ${p.priceLabel}`;
          const isSelected = selectedProductName && p.name === selectedProductName;
          return `<option value="${escapeHtml(p.name)}"${isSelected ? ' selected' : ''}>${escapeHtml(fullLabel)}</option>`;
        })
        .join('');

    updateAdvanceNoticeHint();
  }

  function updateAdvanceNoticeHint() {
    const prodSelect = document.getElementById('enquiry-product');
    const hint = document.getElementById('product-notice-hint');
    if (!prodSelect || !hint) return;

    const product = config.products.find((p) => p.name === prodSelect.value);
    if (product && product.advanceNotice) {
      hint.textContent = 'Note: Custom Birthday Cakes require at least 24 hours’ advance notice.';
      hint.classList.add('notice-accent');
    } else {
      hint.textContent = 'All products are eggless unless requested otherwise in the message.';
      hint.classList.remove('notice-accent');
    }
  }

  function prefillEnquiryForm(product) {
    const catSelect = document.getElementById('enquiry-category');
    const prodSelect = document.getElementById('enquiry-product');
    const formSection = document.getElementById('enquiry');

    if (catSelect) catSelect.value = product.category;
    populateProductDropdown(product.category, product.name);
    if (prodSelect) {
      prodSelect.value = product.name;
      clearFieldError('enquiry-category');
      clearFieldError('enquiry-product');
    }
    updateAdvanceNoticeHint();

    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast(`${product.name} selected in the enquiry form.`);

    setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 450);
  }

  function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errEl = document.getElementById(`${fieldId}-error`);
    if (input) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
    }
    if (errEl) {
      errEl.textContent = message;
    }
  }

  function clearFieldError(fieldId) {
    const input = document.getElementById(fieldId);
    const errEl = document.getElementById(`${fieldId}-error`);
    if (input) {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
    }
    if (errEl) {
      errEl.textContent = '';
    }
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function collectFormValues() {
    return {
      customerName: (document.getElementById('enquiry-name')?.value || '').trim(),
      email: (document.getElementById('enquiry-email')?.value || '').trim(),
      phone: (document.getElementById('enquiry-phone')?.value || '').trim(),
      category: document.getElementById('enquiry-category')?.value || '',
      product: document.getElementById('enquiry-product')?.value || '',
      quantity: (document.getElementById('enquiry-qty')?.value || '').trim(),
      deliveryDate: document.getElementById('enquiry-date')?.value || '',
      message: (document.getElementById('enquiry-message')?.value || '').trim(),
    };
  }

  function validateEnquiryForm(values) {
    let valid = true;
    let firstInvalidId = null;

    function fail(id, msg) {
      setFieldError(id, msg);
      valid = false;
      if (!firstInvalidId) firstInvalidId = id;
    }

    // Clear previous
    [
      'enquiry-name',
      'enquiry-email',
      'enquiry-phone',
      'enquiry-category',
      'enquiry-product',
      'enquiry-qty',
      'enquiry-date',
    ].forEach(clearFieldError);

    if (values.customerName.length < 2) {
      fail('enquiry-name', 'Please enter your full name (at least 2 characters).');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(values.email)) {
      fail('enquiry-email', 'Please enter a valid email address (e.g., name@example.com).');
    }

    const cleanedPhone = values.phone.replace(/[\s\-()]/g, '');
    const indianMobileRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
    if (!indianMobileRegex.test(cleanedPhone)) {
      fail('enquiry-phone', 'Please enter a valid 10-digit Indian mobile number.');
    }

    if (!values.category) {
      fail('enquiry-category', 'Please choose a product category.');
    }

    if (!values.product) {
      fail('enquiry-product', 'Please select a product from the menu.');
    }

    const qtyNum = Number(values.quantity);
    if (!values.quantity || !Number.isInteger(qtyNum) || qtyNum < 1 || qtyNum > 50) {
      fail('enquiry-qty', 'Please enter a whole quantity between 1 and 50.');
    }

    if (!values.deliveryDate) {
      fail('enquiry-date', 'Please choose your preferred delivery date.');
    } else if (values.deliveryDate < getTodayISO()) {
      fail('enquiry-date', 'Delivery date cannot be in the past.');
    } else {
      const selectedProduct = config.products.find((p) => p.name === values.product);
      if (selectedProduct && selectedProduct.advanceNotice && values.deliveryDate === getTodayISO()) {
        fail(
          'enquiry-date',
          'Custom Birthday Cakes require 24 hours’ advance notice. Please select tomorrow or a later date.'
        );
      }
    }

    if (!valid && firstInvalidId) {
      const firstEl = document.getElementById(firstInvalidId);
      if (firstEl) firstEl.focus();
    }

    return valid;
  }

  function saveEnquiryLocally(record) {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      existing.unshift(record);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 20)));
      return true;
    } catch (e) {
      return false;
    }
  }

  function setupEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    const catSelect = document.getElementById('enquiry-category');
    const prodSelect = document.getElementById('enquiry-product');
    const dateInput = document.getElementById('enquiry-date');
    const waFromFormBtn = document.getElementById('enquiry-whatsapp-btn');
    const feedback = document.getElementById('enquiry-feedback');

    populateCategoryDropdown();
    populateProductDropdown('', '');

    if (dateInput) {
      dateInput.setAttribute('min', getTodayISO());
    }

    if (catSelect) {
      catSelect.addEventListener('change', () => {
        populateProductDropdown(catSelect.value, '');
        clearFieldError('enquiry-category');
      });
    }

    if (prodSelect) {
      prodSelect.addEventListener('change', () => {
        const selected = config.products.find((p) => p.name === prodSelect.value);
        if (selected && catSelect && catSelect.value !== selected.category) {
          catSelect.value = selected.category;
          clearFieldError('enquiry-category');
        }
        clearFieldError('enquiry-product');
        updateAdvanceNoticeHint();
      });
    }

    // Clear individual field errors as the user edits
    ['enquiry-name', 'enquiry-email', 'enquiry-phone', 'enquiry-qty', 'enquiry-date'].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', () => clearFieldError(id));
        }
      }
    );

    if (waFromFormBtn) {
      waFromFormBtn.addEventListener('click', () => {
        const values = collectFormValues();
        const productObj = config.products.find((p) => p.name === values.product);
        triggerWhatsApp({
          product: productObj ? `${productObj.name} (${productObj.packSize})` : values.product,
          category: values.category,
          priceLabel: productObj ? productObj.priceLabel : '',
          quantity: values.quantity || '1',
          deliveryDate: values.deliveryDate,
          customerName: values.customerName,
          phone: values.phone,
          email: values.email,
          message: values.message,
        });
      });
    }

    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        feedback.className = 'form-feedback';
        feedback.innerHTML = '';

        const values = collectFormValues();
        if (!validateEnquiryForm(values)) {
          feedback.className = 'form-feedback show error';
          feedback.innerHTML =
            '<strong>Please check the highlighted fields.</strong>Some required enquiry details are missing or invalid.';
          return;
        }

        const enquiryRef = `KB-ENQ-${Date.now().toString().slice(-6)}`;
        const productObj = config.products.find((p) => p.name === values.product);
        const saved = saveEnquiryLocally({
          referenceId: enquiryRef,
          createdAt: new Date().toISOString(),
          ...values,
        });

        const safeName = escapeHtml(values.customerName);
        const safeProduct = escapeHtml(
          productObj ? `${productObj.name} (${productObj.packSize})` : values.product
        );
        const safeQty = escapeHtml(values.quantity);
        const safeDate = escapeHtml(values.deliveryDate);

        feedback.className = 'form-feedback show success';
        feedback.innerHTML = `
          <strong>Enquiry Received (Demo Submission — Not a Confirmed Order)</strong>
          Thank you, ${safeName}! Your enquiry for <b>${safeQty} &times; ${safeProduct}</b> (preferred date: ${safeDate}) has been recorded on this page with reference <b>${escapeHtml(enquiryRef)}</b>.
          <div class="feedback-meta">
            This is a frontend-only enquiry form (no backend or payment processing). To confirm availability with the bakery, click <b>Enquire on WhatsApp</b> with your details.
            ${saved ? ' Saved locally in your browser via LocalStorage.' : ''}
          </div>
        `;

        showToast('Enquiry submitted (demo preview).');
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  /* ------------------------------------------------------------------
   * Promo Code Copy, General WhatsApp & Placeholder Social Buttons
   * ------------------------------------------------------------------ */
  function setupGlobalActions() {
    // Promo code copy button
    const copyCodeBtn = document.getElementById('copy-promo-btn');
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', () => {
        copyText(config.promoCode, `Promo code ${config.promoCode} copied!`);
      });
    }

    // Generic WhatsApp CTA buttons (Hero, Footer, etc.)
    document.querySelectorAll('.js-whatsapp-general').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerWhatsApp({});
      });
    });

    // Social link placeholders
    document.querySelectorAll('.js-social-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        const platform = link.getAttribute('data-platform');
        const configuredUrl = config.socialLinks && config.socialLinks[platform];
        if (configuredUrl) {
          link.setAttribute('href', configuredUrl);
          return;
        }
        e.preventDefault();
        const label = platform ? platform.charAt(0).toUpperCase() + platform.slice(1) : 'Social';
        showToast(`${label} URL is a placeholder — update js/config.js with the live link.`);
      });
    });

    // Email placeholder click
    const emailEl = document.getElementById('footer-email-link');
    if (emailEl) {
      emailEl.textContent = config.emailPlaceholder;
      emailEl.setAttribute('href', `mailto:${config.emailPlaceholder}`);
      emailEl.addEventListener('click', (e) => {
        if (config.emailPlaceholder.includes('placeholder')) {
          e.preventDefault();
          showToast('Email is a placeholder — replace it in js/config.js before going live.');
        }
      });
    }

    // Footer year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------
   * Initialize App
   * ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    renderFilterButtons();
    renderMenuCards();
    renderReviews();
    setupEnquiryForm();
    setupWhatsAppModalEvents();
    setupGlobalActions();
  });
})();
