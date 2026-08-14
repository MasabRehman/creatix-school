/* ==========================================================================
   Creatix School - Main Application JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initAnimatedCounters();
  initTabbedExplorer();
  initNewsFilter();
  initModals();
  initFeeCalculator();
  initSearch();
  initForms();
});

/* --------------------------------------------------------------------------
   1. Sticky Header
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   2. Animated Stat Counters
   -------------------------------------------------------------------------- */
function initAnimatedCounters() {
  const statElements = document.querySelectorAll('.stat-value');
  if (!statElements.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statElements.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target') || '0');
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const isDecimal = target % 1 !== 0;
          
          let current = 0;
          const duration = 1800;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   3. Tabbed Learning Explorer
   -------------------------------------------------------------------------- */
function initTabbedExplorer() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const activeContent = document.getElementById(targetId);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. News & Events Filter
   -------------------------------------------------------------------------- */
function initNewsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const newsCards = document.querySelectorAll('.news-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      newsCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Modals Management (Apply, Fee, Search, Tour)
   -------------------------------------------------------------------------- */
function initModals() {
  // Generic Modal Triggers
  document.querySelectorAll('[data-modal-target]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-modal-target');
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Generic Modal Close Buttons & Backdrop click
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.modal-close')) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Fee & Scholarship Calculator
   -------------------------------------------------------------------------- */
function initFeeCalculator() {
  const gradeSelect = document.getElementById('calc-grade');
  const boardingCheckbox = document.getElementById('calc-boarding');
  const siblingCheckbox = document.getElementById('calc-sibling');
  const scholarshipSlider = document.getElementById('calc-scholarship');
  const scholarshipVal = document.getElementById('scholarship-val');
  const totalDisplay = document.getElementById('calc-total-display');

  if (!gradeSelect || !totalDisplay) return;

  const baseFees = {
    'elc': 18500,
    'junior': 24000,
    'middle': 29500,
    'senior': 34500
  };

  const boardingFee = 16000;

  function calculate() {
    const grade = gradeSelect.value;
    let base = baseFees[grade] || 24000;

    if (boardingCheckbox && boardingCheckbox.checked) {
      base += boardingFee;
    }

    if (siblingCheckbox && siblingCheckbox.checked) {
      base *= 0.90; // 10% sibling discount
    }

    const scholarshipPercent = parseInt(scholarshipSlider ? scholarshipSlider.value : '0', 10);
    if (scholarshipVal) scholarshipVal.textContent = scholarshipPercent + '%';

    if (scholarshipPercent > 0) {
      base *= (1 - scholarshipPercent / 100);
    }

    const formatted = new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      maximumFractionDigits: 0
    }).format(base);

    totalDisplay.textContent = formatted + ' / year';
  }

  [gradeSelect, boardingCheckbox, siblingCheckbox, scholarshipSlider].forEach(el => {
    if (el) el.addEventListener('input', calculate);
  });

  calculate();
}

/* --------------------------------------------------------------------------
   7. Real-Time Search Modal Logic
   -------------------------------------------------------------------------- */
function initSearch() {
  const searchInput = document.getElementById('search-modal-input');
  const resultsContainer = document.getElementById('search-results');
  if (!searchInput || !resultsContainer) return;

  const searchDatabase = [
    { title: 'Early Learning Centre (ELC)', desc: 'Co-ed program for ages 3 and 4 with play-based inquiry learning.', link: '#programs' },
    { title: 'Junior School (Prep to Year 6)', desc: 'Building strong foundations in literacy, STEM, arts, and character.', link: '#programs' },
    { title: 'Senior School (Years 7 to 12)', desc: 'Academic extension, leadership programs, and ATAR excellence.', link: '#programs' },
    { title: 'Creatix STEM & Robotics Academy', desc: 'Hands-on engineering, coding, 3D prototyping, and racing teams.', link: '#programs' },
    { title: 'Student Wellbeing Framework', desc: 'Proactive resilience, peer support programs, and mental wellness.', link: '#wellbeing' },
    { title: 'Fees & Scholarships', desc: 'Academic, music, and merit-based scholarship application details.', link: '#fees' },
    { title: 'Campus Virtual Tour', desc: 'Explore state-of-the-art facilities, science hubs, and sports pavilion.', link: '#campus' },
    { title: 'Enrolment Application Form', desc: 'Submit your child’s application for 2026/2027 entry.', link: '#apply' },
    { title: 'Contact & Campus Visit', desc: 'Schedule a private campus tour or talk with admissions officers.', link: '#contact' }
  ];

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    resultsContainer.innerHTML = '';

    if (!query) {
      resultsContainer.innerHTML = '<li style="color: #94A3B8; text-align: center; padding: 1rem;">Type a keyword to search Creatix School...</li>';
      return;
    }

    const matches = searchDatabase.filter(item => 
      item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      resultsContainer.innerHTML = '<li style="color: #94A3B8; text-align: center; padding: 1rem;">No matching results found. Try searching for "STEM", "Fees", or "Admissions".</li>';
      return;
    }

    matches.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${item.title}</strong><br><small style="color: #64748B;">${item.desc}</small>`;
      li.addEventListener('click', () => {
        const modal = document.getElementById('search-modal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
        window.location.href = item.link;
      });
      resultsContainer.appendChild(li);
    });
  });
}

/* --------------------------------------------------------------------------
   8. Form Submission Handlers & Toast Helper
   -------------------------------------------------------------------------- */
function initForms() {
  const applyForm = document.getElementById('apply-form');
  if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const modal = document.getElementById('apply-modal');
      if (modal) modal.classList.remove('active');
      document.body.style.overflow = '';
      showToast('Application Submitted!', 'Thank you! The Creatix Admissions team will contact you within 24 hours.');
      applyForm.reset();
    });
  }
}

function showToast(title, message) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <i class="fa-solid fa-circle-check" style="color: #06B6D4; font-size: 1.5rem;"></i>
    <div>
      <strong style="display: block; font-size: 0.95rem;">${title}</strong>
      <span style="font-size: 0.85rem; color: #CBD5E1;">${message}</span>
    </div>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
