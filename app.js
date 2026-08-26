/**
 * ZENITH REALTY — INTERACTIVE LOGIC & ANIMATION ENGINE
 */

// Property Database
const PROPERTIES_DATA = {
  1: {
    id: 1,
    title: "Aether Heights",
    price: "$345,000",
    priceNum: 345000,
    location: "USA/California/Malibu",
    area: "300 m²",
    floors: "1 floor",
    beds: "4 beds",
    baths: "2 baths",
    badge: "Exclusive",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
    description: "Nestled along the pristine cliffs of Malibu, Aether Heights represents the pinnacle of modern monolithic design. Floor-to-ceiling acoustic glass walls open directly onto private ocean-facing terraces, framing unbroken sunsets over the Pacific.",
    amenities: [
      "Solar Biophilic Roof",
      "Subterranean 3-Car Garage",
      "Smart Acoustic Glass",
      "Private Cliffside Access",
      "Integrated Climate Automation",
      "Infinity Dipping Pool"
    ]
  },
  2: {
    id: 2,
    title: "Azure Sanctuary",
    price: "$225,000",
    priceNum: 225000,
    location: "Caribbean/Bahamas/Nassau",
    area: "250 m²",
    floors: "1 floor",
    beds: "4 beds",
    baths: "1 bath",
    badge: "Verified",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80",
    description: "An oasis of tranquility surrounded by turquoise waters. Azure Sanctuary features an expansive sunken reflection lounge, private boat dockage, and open-air courtyards engineered for natural trade-wind cooling.",
    amenities: [
      "Private Yacht Berth",
      "Sunken Reflection Pool",
      "Outdoor Gourmet Kitchen",
      "Coral-Stone Finishes",
      "Smart Reverse Osmosis System",
      "24/7 Island Concierge"
    ]
  },
  3: {
    id: 3,
    title: "Summit Pavilion",
    price: "$510,000",
    priceNum: 510000,
    location: "USA/Colorado/Vail",
    area: "400 m²",
    floors: "3 floors",
    beds: "6 beds",
    baths: "3 baths",
    badge: "Prime",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80",
    description: "A three-tier alpine masterpiece in the heart of Vail. Engineered with thermal mass concrete and expansive cantilevered decks, offering direct ski-in/ski-out access and unobstructed 360-degree mountain views.",
    amenities: [
      "Ski-in / Ski-out Access",
      "3 Heated Balcony Decks",
      "Heated Driveway & Ramp",
      "Cedar Barrel Sauna & Spa",
      "Oxygen-Enriched Master Suite",
      "Wine & Tasting Cellar"
    ]
  },
  4: {
    id: 4,
    title: "The Lumina Pavilion",
    price: "$1,450,000",
    priceNum: 1450000,
    location: "USA/Colorado/Aspen",
    area: "520 m²",
    floors: "2 floors",
    beds: "5 beds",
    baths: "5 baths",
    badge: "Architectural Spotlight",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80",
    description: "Awarded Best Architectural Private Residence 2026. Features a triple-height glass atrium, cantilevered infinity terrace, and a fully automated subterranean art gallery and spa enclave.",
    amenities: [
      "Triple-Glazed Envelope",
      "Cantilevered Infinity Deck",
      "Biophilic Internal Garden",
      "Private Security Enclave",
      "Subterranean Spa & Hammam",
      "Dedicated Helipad Access"
    ]
  }
};

// Global App State
let savedProperties = JSON.parse(localStorage.getItem('zenith_saved_props') || '[]');
let currentActivePropId = null;

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Initialize Smooth Scrolling (Lenis)
  initSmoothScroll();

  // Initialize Custom Cursor
  initCustomCursor();

  // Initialize Header Scroll Effect
  initHeaderScroll();

  // Initialize Video Player Controls
  initHeroVideoControls();

  // Initialize Property Filters & Search
  initPropertyInteractions();

  // Initialize Mortgage Calculator
  initMortgageCalculator();

  // Initialize Modal Listeners
  initModalListeners();

  // Initialize Saved Drawer
  updateSavedBadge();

  // Initialize GSAP Animations
  initGSAPAnimations();
});

/* ==========================================================================
   SMOOTH SCROLL (LENIS + GSAP SYNC)
   ========================================================================== */
function initSmoothScroll() {
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.8,
    });

    // Synchronize Lenis with GSAP ScrollTrigger for zero-lag smoothness
    if (typeof gsap !== 'undefined') {
      lenis.on('scroll', () => {
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
      });
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // Smooth scroll for all internal anchor links (Properties, Mortgage, etc.)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, {
              offset: -40,
              duration: 0.95,
            });
          }
        }
      });
    });
  }
}

/* ==========================================================================
   CUSTOM MOUSE CURSOR
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function renderFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderFollower);
  }
  renderFollower();

  // Hover states on interactive elements
  const hoverElements = document.querySelectorAll('a, button, input, select, .property-card, .hotspot-pin');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ==========================================================================
   HEADER SCROLL EFFECT & MOBILE MENU
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function checkScroll() {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', checkScroll);
  checkScroll();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    // Close mobile drawer when clicking links
    mobileDrawer.querySelectorAll('a, button').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   HERO VIDEO CONTROLS (Plays once & holds final frame)
   ========================================================================== */
function initHeroVideoControls() {
  const video = document.getElementById('heroVideo');
  const playBtn = document.getElementById('videoPlayToggle');
  const playIcon = document.getElementById('playIcon');
  const playLabel = document.getElementById('playLabel');
  const soundBtn = document.getElementById('videoSoundToggle');
  const volumeIcon = document.getElementById('volumeIcon');
  const soundLabel = document.getElementById('soundLabel');

  if (!video) return;

  // Ensure loop is disabled so the car enters and stays parked
  video.loop = false;

  // Auto-play attempt
  video.play().then(() => {
    if (playIcon) playIcon.setAttribute('data-lucide', 'pause');
    if (playLabel) playLabel.textContent = 'Pause Tour';
    if (window.lucide) window.lucide.createIcons();
  }).catch(() => {
    // Autoplay blocked by browser policy
    if (playIcon) playIcon.setAttribute('data-lucide', 'play');
    if (playLabel) playLabel.textContent = 'Play Tour';
    if (window.lucide) window.lucide.createIcons();
  });

  // When video completes, stay frozen on final parked car frame
  video.addEventListener('ended', () => {
    video.pause();
    if (playIcon) playIcon.setAttribute('data-lucide', 'play');
    if (playLabel) playLabel.textContent = 'Replay Tour';
    if (window.lucide) window.lucide.createIcons();
  });

  // Play / Pause Toggle (Manual click)
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (video.paused || video.ended) {
        if (video.ended) {
          video.currentTime = 0;
        }
        video.play();
        if (playIcon) playIcon.setAttribute('data-lucide', 'pause');
        if (playLabel) playLabel.textContent = 'Pause Tour';
      } else {
        video.pause();
        if (playIcon) playIcon.setAttribute('data-lucide', 'play');
        if (playLabel) playLabel.textContent = 'Play Tour';
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // Mute / Unmute Toggle
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (video.muted) {
        if (volumeIcon) volumeIcon.setAttribute('data-lucide', 'volume-x');
        if (soundLabel) soundLabel.textContent = 'Unmute';
        showToast("Audio muted", "info");
      } else {
        if (volumeIcon) volumeIcon.setAttribute('data-lucide', 'volume-2');
        if (soundLabel) soundLabel.textContent = 'Mute';
        showToast("Audio unmuted", "info");
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }
}

/* ==========================================================================
   PROPERTY INTERACTIONS & FILTERING
   ========================================================================== */
function initPropertyInteractions() {
  // Filter pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.property-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || (filter === 'luxury' && Number(card.getAttribute('data-price')) >= 300000)) {
          card.style.display = 'flex';
          gsap.fromTo(card, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4 });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Dropdown filter triggers
  document.querySelectorAll('.dropdown-link[data-filter]').forEach(link => {
    link.addEventListener('click', (e) => {
      const filter = link.getAttribute('data-filter');
      const targetPill = document.querySelector(`.filter-pill[data-filter="${filter}"]`) || document.querySelector('.filter-pill[data-filter="all"]');
      if (targetPill) targetPill.click();
    });
  });

  // Quick Search Submit
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');
  if (searchSubmitBtn) {
    searchSubmitBtn.addEventListener('click', () => {
      const loc = document.getElementById('searchLocation').value;
      const budget = document.getElementById('searchBudget').value;

      let matchCount = 0;
      cards.forEach(card => {
        const cardLocation = card.querySelector('.property-location').textContent;
        const cardPrice = Number(card.getAttribute('data-price'));

        let matchLoc = (loc === 'all' || cardLocation.toLowerCase().includes(loc.toLowerCase()));
        let matchBudget = (budget === 'all' || cardPrice <= Number(budget));

        if (matchLoc && matchBudget) {
          card.style.display = 'flex';
          matchCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Smooth scroll to properties section
      document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
      showToast(`Showing ${matchCount} matching sanctuaries`, 'success');
    });
  }

  // Buy/Rent Switch
  const typeBtns = document.querySelectorAll('.type-btn');
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showToast(`Switched mode to: ${btn.textContent} sanctuaries`, 'info');
    });
  });
}

/* ==========================================================================
   FAVORITES / SAVED PROPERTIES
   ========================================================================== */
function toggleFavorite(id, event) {
  if (event) event.stopPropagation();
  const index = savedProperties.indexOf(id);

  if (index > -1) {
    savedProperties.splice(index, 1);
    showToast(`Removed from saved sanctuaries`, 'info');
  } else {
    savedProperties.push(id);
    const prop = PROPERTIES_DATA[id];
    showToast(`Saved "${prop ? prop.title : 'Property'}" to your collection`, 'success');
  }

  localStorage.setItem('zenith_saved_props', JSON.stringify(savedProperties));
  updateSavedBadge();
  updateCardHeartIcons();
}

function updateSavedBadge() {
  const badge = document.getElementById('favoritesCount');
  if (badge) {
    badge.textContent = savedProperties.length;
  }
  updateCardHeartIcons();
  renderSavedPropertiesList();
}

function updateCardHeartIcons() {
  document.querySelectorAll('.property-card').forEach(card => {
    const id = Number(card.getAttribute('data-id'));
    const btn = card.querySelector('.card-favorite-btn');
    if (btn) {
      if (savedProperties.includes(id)) {
        btn.classList.add('favorited');
      } else {
        btn.classList.remove('favorited');
      }
    }
  });
}

function renderSavedPropertiesList() {
  const listContainer = document.getElementById('savedPropertiesList');
  if (!listContainer) return;

  if (savedProperties.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <i data-lucide="bookmark-check" style="width: 42px; height: 42px; margin-bottom: 1rem; opacity: 0.5;"></i>
        <p style="font-size: 0.95rem; font-weight: 600;">No saved sanctuaries yet.</p>
        <p style="font-size: 0.8rem; margin-top: 0.35rem;">Click the heart icon on any estate to save for confidential review.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  listContainer.innerHTML = savedProperties.map(id => {
    const prop = PROPERTIES_DATA[id];
    if (!prop) return '';
    return `
      <div class="saved-item-card">
        <img src="${prop.image}" alt="${prop.title}" class="saved-item-thumb">
        <div class="saved-item-info">
          <h4 class="saved-item-title">${prop.title}</h4>
          <span class="saved-item-price">${prop.price}</span>
          <span class="saved-item-loc">${prop.location}</span>
        </div>
        <button class="saved-remove-btn" onclick="toggleFavorite(${prop.id})" title="Remove">
          <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
        </button>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

/* ==========================================================================
   PROPERTY DETAIL MODAL
   ========================================================================== */
function openPropertyModal(id) {
  const prop = PROPERTIES_DATA[id];
  if (!prop) return;

  currentActivePropId = id;
  const modal = document.getElementById('propertyModalBackdrop');
  if (!modal) return;

  document.getElementById('modalPropImg').src = prop.image;
  document.getElementById('modalPropBadge').textContent = prop.badge;
  document.getElementById('modalPropLocation').textContent = prop.location;
  document.getElementById('modalPropTitle').textContent = prop.title;
  document.getElementById('modalPropPrice').textContent = prop.price;
  document.getElementById('modalPropDesc').textContent = prop.description;

  // Specs
  const specsContainer = document.getElementById('modalPropSpecs');
  specsContainer.innerHTML = `
    <div class="modal-spec-chip"><i data-lucide="square"></i> ${prop.area} Living Area</div>
    <div class="modal-spec-chip"><i data-lucide="layers"></i> ${prop.floors} Architecture</div>
    <div class="modal-spec-chip"><i data-lucide="bed-double"></i> ${prop.beds} Suites</div>
    <div class="modal-spec-chip"><i data-lucide="bath"></i> ${prop.baths} Bathrooms</div>
  `;

  // Amenities
  const amenitiesContainer = document.getElementById('modalPropAmenities');
  amenitiesContainer.innerHTML = prop.amenities.map(am => `
    <span><i data-lucide="check"></i> ${am}</span>
  `).join('');

  // Update Favorite button state in modal
  const favIcon = document.getElementById('modalFavIcon');
  if (favIcon) {
    if (savedProperties.includes(id)) {
      favIcon.parentElement.style.background = '#FEE2E2';
      favIcon.parentElement.style.color = '#EF4444';
      favIcon.setAttribute('data-lucide', 'heart-off');
    } else {
      favIcon.parentElement.style.background = 'transparent';
      favIcon.parentElement.style.color = 'var(--text-primary)';
      favIcon.setAttribute('data-lucide', 'heart');
    }
  }

  // Update calculator home price
  const calcHomePrice = document.getElementById('calcHomePrice');
  if (calcHomePrice) {
    calcHomePrice.value = prop.priceNum;
    calcHomePrice.dispatchEvent(new Event('input'));
  }

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}

function handleModalFavorite() {
  if (currentActivePropId) {
    toggleFavorite(currentActivePropId);
    openPropertyModal(currentActivePropId); // Refresh modal state
  }
}

/* ==========================================================================
   MORTGAGE CALCULATOR
   ========================================================================== */
function initMortgageCalculator() {
  const homePriceInput = document.getElementById('calcHomePrice');
  const downPaymentInput = document.getElementById('calcDownPayment');
  const loanTermInput = document.getElementById('calcLoanTerm');
  const interestRateInput = document.getElementById('calcInterestRate');

  if (!homePriceInput) return;

  function calculateMortgage() {
    const homePrice = Number(homePriceInput.value);
    const downPercent = Number(downPaymentInput.value);
    const loanTermYears = Number(loanTermInput.value);
    const annualInterestRate = Number(interestRateInput.value);

    // Displays
    document.getElementById('homePriceDisplay').textContent = `$${homePrice.toLocaleString()}`;
    document.getElementById('downPaymentPercentDisplay').textContent = `${downPercent}%`;
    const downPaymentAmount = homePrice * (downPercent / 100);
    document.getElementById('downPaymentAmountDisplay').textContent = `$${Math.round(downPaymentAmount).toLocaleString()}`;

    // Loan details
    const principal = homePrice - downPaymentAmount;
    const monthlyRate = (annualInterestRate / 100) / 12;
    const totalPayments = loanTermYears * 12;

    let monthlyPI = 0;
    if (monthlyRate > 0) {
      monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    } else {
      monthlyPI = principal / totalPayments;
    }

    // Est Tax & Insurance
    const monthlyTax = (homePrice * 0.01) / 12;
    const monthlyInsurance = (homePrice * 0.005) / 12;
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance;

    // Update Result UI
    document.getElementById('monthlyPaymentDisplay').innerHTML = `$${Math.round(totalMonthly).toLocaleString()}<span>/mo</span>`;
    document.getElementById('valPrincipal').textContent = `$${Math.round(monthlyPI).toLocaleString()}`;
    document.getElementById('valTax').textContent = `$${Math.round(monthlyTax).toLocaleString()}`;
    document.getElementById('valInsurance').textContent = `$${Math.round(monthlyInsurance).toLocaleString()}`;

    // Update Bar breakdown
    const piPercent = (monthlyPI / totalMonthly) * 100;
    const taxPercent = (monthlyTax / totalMonthly) * 100;
    const insPercent = (monthlyInsurance / totalMonthly) * 100;

    document.getElementById('segPrincipal').style.width = `${piPercent}%`;
    document.getElementById('segTax').style.width = `${taxPercent}%`;
    document.getElementById('segInsurance').style.width = `${insPercent}%`;
  }

  homePriceInput.addEventListener('input', calculateMortgage);
  downPaymentInput.addEventListener('input', calculateMortgage);
  loanTermInput.addEventListener('change', calculateMortgage);
  interestRateInput.addEventListener('input', calculateMortgage);

  // Initial calculation
  calculateMortgage();

  // Pre-approval button
  const preApproveBtn = document.getElementById('preApproveBtn');
  if (preApproveBtn) {
    preApproveBtn.addEventListener('click', () => {
      openBookModal("Mortgage Pre-Approval Consultation");
    });
  }
}

/* ==========================================================================
   MODALS & SUBMISSIONS
   ========================================================================== */
function initModalListeners() {
  const bookModal = document.getElementById('bookModalBackdrop');
  const propModal = document.getElementById('propertyModalBackdrop');
  const postModal = document.getElementById('postModalBackdrop');
  const savedDrawer = document.getElementById('savedDrawerBackdrop');

  // Open Book Modal Triggers
  const openBookBtns = [
    document.getElementById('heroBookCallBtn'),
    document.getElementById('mobileBookBtn'),
    document.getElementById('bannerBookBtn'),
    document.getElementById('bannerCallBtn'),
    document.getElementById('exclusiveConsultLink'),
    document.getElementById('modalBookTourBtn')
  ];

  openBookBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (propModal) propModal.classList.remove('active');
        openBookModal();
      });
    }
  });

  // Open Post Property Modal
  const postBtns = [
    document.getElementById('postPropertyBtn'),
    document.getElementById('mobilePostBtn')
  ];
  postBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        if (postModal) postModal.classList.add('active');
      });
    }
  });

  // Open Saved Drawer
  const savedBtn = document.getElementById('savedPropertiesBtn');
  if (savedBtn && savedDrawer) {
    savedBtn.addEventListener('click', () => {
      renderSavedPropertiesList();
      savedDrawer.classList.add('active');
    });
  }

  // Close buttons
  document.getElementById('closeBookModal')?.addEventListener('click', () => bookModal.classList.remove('active'));
  document.getElementById('closePropertyModal')?.addEventListener('click', () => propModal.classList.remove('active'));
  document.getElementById('closePostModal')?.addEventListener('click', () => postModal.classList.remove('active'));
  document.getElementById('closeSavedDrawer')?.addEventListener('click', () => savedDrawer.classList.remove('active'));

  // Inquire All Saved Button
  document.getElementById('inquireSavedBtn')?.addEventListener('click', () => {
    savedDrawer.classList.remove('active');
    openBookModal("Portfolio Inquiry for Saved Sanctuaries");
  });

  // Close on backdrop click
  [bookModal, propModal, postModal, savedDrawer].forEach(backdrop => {
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove('active');
        }
      });
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [bookModal, propModal, postModal, savedDrawer].forEach(m => m?.classList.remove('active'));
    }
  });
}

function openBookModal(targetProperty) {
  const modal = document.getElementById('bookModalBackdrop');
  if (!modal) return;

  if (targetProperty) {
    const select = document.getElementById('consultProperty');
    if (select) {
      // Find matching option or select default
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text.includes(targetProperty)) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }

  modal.classList.add('active');
}

/* ==========================================================================
   FORM HANDLERS
   ========================================================================== */
function handleConsultSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('consultName').value;
  const modal = document.getElementById('bookModalBackdrop');
  if (modal) modal.classList.remove('active');
  event.target.reset();

  showToast(`Thank you, ${name}. A Senior Architectural Advisor will reach out shortly.`, 'success');
}

function handlePostPropertySubmit(event) {
  event.preventDefault();
  const modal = document.getElementById('postModalBackdrop');
  if (modal) modal.classList.remove('active');
  event.target.reset();

  showToast(`Property submitted successfully. Our curation team will review within 24 hours.`, 'success');
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('newsletterEmail');
  if (input) input.value = '';
  showToast(`You have been added to the confidential private list.`, 'success');
}

/* ==========================================================================
   TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'luxury-toast';
  
  let iconName = type === 'success' ? 'check-circle' : 'info';
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="color: ${type === 'success' ? '#22C55E' : '#B4975A'}; width: 20px; height: 20px;"></i>
    <span style="font-size: 0.88rem; font-weight: 500;">${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================================================
   GSAP & SCROLLTRIGGER ANIMATIONS
   ========================================================================== */
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero section entrance animation
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });
  heroTl
    .from('.hero-title-overlay', { y: 35, opacity: 0, delay: 0.2 })
    .from('.hero-subtitle-overlay', { y: 20, opacity: 0 }, '-=0.7')
    .from('.hero-btn-wrap', { y: 15, opacity: 0 }, '-=0.7')
    .from('.hero-bottom-bar', { y: 20, opacity: 0 }, '-=0.6');

  // Featured Properties cards reveal
  gsap.from('.property-card', {
    scrollTrigger: {
      trigger: '#propertiesGrid',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    stagger: 0.18,
    duration: 0.9,
    ease: 'power3.out'
  });

  // Exclusive split animation
  gsap.from('.exclusive-editorial-col', {
    scrollTrigger: {
      trigger: '#exclusive',
      start: 'top 75%',
    },
    x: -40,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });

  gsap.from('.exclusive-showcase-col', {
    scrollTrigger: {
      trigger: '#exclusive',
      start: 'top 75%',
    },
    x: 40,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });

  // Journal cards stagger
  gsap.from('.journal-card', {
    scrollTrigger: {
      trigger: '.journal-grid',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out'
  });
}
