/* ===========================
   TVL — script.js
   Shared logic for all pages
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
  initScrollAnimations();
  initNavbarScroll();
});

/* ============================
   NAVBAR INJECTION
   ============================ */
function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/solutions/')) return '../';
  return './';
}

function injectNavbar() {
  const base = getBasePath();
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.id = 'navbar';
  nav.innerHTML = `
    <div class="navbar-inner">
      <a href="${base}index.html" class="navbar-brand">
        <div class="brand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
        Total Vision Link
      </a>
      <div class="navbar-links" id="navLinks">
        <div class="nav-dropdown" id="solutionsDropdown">
          <a class="nav-dropdown-toggle" id="solutionsToggle">
            Solutions
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
          <div class="nav-dropdown-menu">
            <a href="${base}solutions/generator.html">
              <div class="menu-icon">⚡</div>
              <div class="menu-text">Generator Monitoring<span>Real-time power analytics</span></div>
            </a>
            <a href="${base}solutions/mining.html">
              <div class="menu-icon">⛏️</div>
              <div class="menu-text">Mining Equipment<span>Fleet & asset monitoring</span></div>
            </a>
            <a href="${base}solutions/condition.html">
              <div class="menu-icon">📡</div>
              <div class="menu-text">Condition Monitoring<span>Predictive maintenance</span></div>
            </a>
          </div>
        </div>
        <a href="${base}products.html">Products</a>
        <a href="${base}index.html#why-us">Why Us?</a>
        <a href="${base}index.html#process">Process</a>
        <a href="${base}index.html#contact" class="nav-cta">Request Demo</a>
      </div>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;
  document.body.prepend(nav);

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Solutions dropdown
  const dropdownToggle = document.getElementById('solutionsToggle');
  const dropdown = document.getElementById('solutionsDropdown');
  dropdownToggle.addEventListener('click', (e) => {
    e.preventDefault();
    dropdown.classList.toggle('open');
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a:not(.nav-dropdown-toggle)').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

/* ============================
   FOOTER INJECTION
   ============================ */
function injectFooter() {
  const base = getBasePath();
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${base}index.html" class="navbar-brand">
            <div class="brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            Total Vision Link
          </a>
          <p>Intelligent monitoring solutions for generators, mining equipment, and industrial assets. Maximum uptime, zero blind spots.</p>
          <div class="footer-social">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Solutions</h4>
          <a href="${base}solutions/generator.html">Generator Monitoring</a>
          <a href="${base}solutions/mining.html">Mining Equipment</a>
          <a href="${base}solutions/condition.html">Condition Monitoring</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="${base}products.html">Products</a>
          <a href="${base}index.html#why-us">Why Choose Us</a>
          <a href="${base}index.html#process">Our Process</a>
        </div>
        <div class="footer-col">
          <h4>Get in Touch</h4>
          <a href="mailto:info@totalvisionlink.com">info@totalvisionlink.com</a>
          <a href="#">Request a Demo</a>
          <a href="#">Support Portal</a>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} Total Vision Link. All rights reserved.
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

/* ============================
   SCROLL ANIMATIONS
   ============================ */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ============================
   NAVBAR SCROLL EFFECT
   ============================ */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}
