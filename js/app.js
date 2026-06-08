// JavaScript Code for Srinivasan Jewellery Website

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. STATE & PRODUCT DATABASE ---
  let wishlist = JSON.parse(localStorage.getItem('sj_wishlist')) || [];
  let basket = JSON.parse(localStorage.getItem('sj_basket')) || [];

  // Current Gold and Silver Rates
  let currentRates = {
    gold22k: 7180,
    gold24k: 7833,
    silver: 94.00
  };

  // Sample Products Database
  const products = [
    {
      id: 'p1',
      title: 'Vedic Temple Nakshi Haram',
      category: 'gold',
      type: 'necklace',
      weight: 48.5,
      va: 12,
      badge: 'Heritage',
      image: 'assets/hero_bridal_heritage.png'
    },
    {
      id: 'p2',
      title: 'Simha Kada Antique Bangles',
      category: 'gold',
      type: 'bangle',
      weight: 32.0,
      va: 10,
      badge: 'Popular',
      image: 'assets/hero_diamond_exhibition.png'
    },
    {
      id: 'p3',
      title: 'Aura Diamond Solitaire Ring',
      category: 'diamond',
      type: 'ring',
      weight: 4.8,
      va: 0,
      badge: '0% VA',
      image: 'assets/hero_diamond_exhibition.png'
    },
    {
      id: 'p4',
      title: 'Devi Divine Peacock Haram',
      category: 'bridal',
      type: 'necklace',
      weight: 88.2,
      va: 14,
      badge: 'New Arrival',
      image: 'assets/hero_bridal_heritage.png'
    },
    {
      id: 'p5',
      title: 'Antique Lakshmi Jhumkas',
      category: 'gold',
      type: 'earring',
      weight: 18.5,
      va: 11,
      badge: 'Festive',
      image: 'assets/hero_bridal_heritage.png'
    },
    {
      id: 'p6',
      title: 'Zenia Platinum Band',
      category: 'platinum',
      type: 'ring',
      weight: 6.2,
      va: 15,
      badge: 'Platinum',
      image: 'assets/hero_diamond_exhibition.png'
    },
    {
      id: 'p7',
      title: 'Royal Kundan Choker Set',
      category: 'bridal',
      type: 'necklace',
      weight: 62.0,
      va: 12,
      badge: 'Exquisite',
      image: 'assets/hero_bridal_heritage.png'
    },
    {
      id: 'p8',
      title: 'Divine Temple Silver Anklets',
      category: 'silver',
      type: 'bangle',
      weight: 110.0,
      va: 8,
      badge: '92.5 Pure',
      image: 'assets/scheme_gold_savings.png'
    },
    {
      id: 'p9',
      title: 'Minimalist Diamond Studs',
      category: 'diamond',
      type: 'earring',
      weight: 3.5,
      va: 0,
      badge: '0% VA',
      image: 'assets/hero_diamond_exhibition.png'
    },
    {
      id: 'p10',
      title: 'Srinivasan Classic Wedding Chain',
      category: 'gold',
      type: 'necklace',
      weight: 24.0,
      va: 9,
      badge: 'Classic',
      image: 'assets/hero_bridal_heritage.png'
    }
  ];

  // --- 2. LIVE RATES TICKER & PRICE ESTIMATOR ---
  function updateLiveRates() {
    // Simulate minor price fluctuation (typical of live commodities)
    const goldDelta = (Math.random() - 0.45) * 6; // slightly positive bias
    const silverDelta = (Math.random() - 0.5) * 0.15;

    currentRates.gold22k = Math.round(currentRates.gold22k + goldDelta);
    currentRates.gold24k = Math.round(currentRates.gold22k * 1.091); // keep proportional
    currentRates.silver = parseFloat((currentRates.silver + silverDelta).toFixed(2));

    // Update Top Ticker
    document.getElementById('gold-22k-rate').textContent = `₹${currentRates.gold22k.toLocaleString('en-IN')}`;
    document.getElementById('silver-rate').textContent = `₹${currentRates.silver.toLocaleString('en-IN')}`;

    // Update rates details section if exist
    const card22k = document.getElementById('card-gold-22k');
    const card24k = document.getElementById('card-gold-24k');
    const cardSilver = document.getElementById('card-silver');

    if (card22k) card22k.textContent = `₹${currentRates.gold22k.toLocaleString('en-IN')}`;
    if (card24k) card24k.textContent = `₹${currentRates.gold24k.toLocaleString('en-IN')}`;
    if (cardSilver) cardSilver.textContent = `₹${currentRates.silver.toFixed(2)}`;

    // Re-run estimator calculations with new rates
    calculateEstimate();
    calculateScheme();
  }

  // Set interval to fluctuate rates every 10 seconds
  setInterval(updateLiveRates, 10000);

  // Estimator Calculations
  const calcType = document.getElementById('calc-type');
  const calcWeight = document.getElementById('calc-weight');
  const calcVa = document.getElementById('calc-va');
  const calcTotalVal = document.getElementById('calc-total-val');

  function calculateEstimate() {
    if (!calcType || !calcWeight || !calcVa || !calcTotalVal) return;

    const type = calcType.value;
    const weight = parseFloat(calcWeight.value) || 0;
    const vaPercent = parseFloat(calcVa.value) || 0;

    let rate = currentRates.gold22k;
    if (type === '24kgold') rate = currentRates.gold24k;
    if (type === 'silver') rate = currentRates.silver;

    const baseCost = weight * rate;
    const vaCost = baseCost * (vaPercent / 100);
    const totalEstimate = baseCost + vaCost;

    calcTotalVal.textContent = `₹${Math.round(totalEstimate).toLocaleString('en-IN')}`;
  }

  if (calcType) {
    calcType.addEventListener('change', calculateEstimate);
    calcWeight.addEventListener('input', calculateEstimate);
    calcVa.addEventListener('input', calculateEstimate);
  }


  // --- 3. GOLD SCHEME CALCULATOR ---
  const schemeAmountBtns = document.querySelectorAll('.amount-btn');
  const customAmountInput = document.getElementById('custom-amount');
  
  let selectedMonthlyAmount = 2000;

  function calculateScheme() {
    const paidTotal = selectedMonthlyAmount * 11;
    // Gold accumulated = Total investment / current gold rate
    const grams = paidTotal / currentRates.gold22k;
    // VA Saved = approx 14% of the gold value
    const vaSaved = paidTotal * 0.14;
    const benefitTotal = paidTotal + vaSaved;

    // Update UI elements
    const paidEl = document.getElementById('calc-total-paid');
    const gramsEl = document.getElementById('calc-gold-grams');
    const vaEl = document.getElementById('calc-va-saved');
    const benefitEl = document.getElementById('calc-total-benefit');

    if (paidEl) paidEl.textContent = `₹${paidTotal.toLocaleString('en-IN')}`;
    if (gramsEl) gramsEl.textContent = `${grams.toFixed(2)} Grams`;
    if (vaEl) vaEl.textContent = `₹${Math.round(vaSaved).toLocaleString('en-IN')}`;
    if (benefitEl) benefitEl.textContent = `₹${Math.round(benefitTotal).toLocaleString('en-IN')}`;

    // Update modal enrollment inputs
    const enrollAmountEl = document.getElementById('enroll-amount');
    if (enrollAmountEl) {
      if ([2000, 5000, 10000, 20000].includes(selectedMonthlyAmount)) {
        enrollAmountEl.value = selectedMonthlyAmount;
      } else {
        enrollAmountEl.value = 'custom';
      }
    }
  }

  // Click on scheme preset amounts
  schemeAmountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      schemeAmountBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (customAmountInput) customAmountInput.value = '';
      
      selectedMonthlyAmount = parseInt(btn.dataset.val);
      calculateScheme();
    });
  });

  // Type custom scheme amount
  if (customAmountInput) {
    customAmountInput.addEventListener('input', () => {
      schemeAmountBtns.forEach(b => b.classList.remove('active'));
      const val = parseInt(customAmountInput.value);
      if (val >= 1000) {
        selectedMonthlyAmount = val;
      } else {
        selectedMonthlyAmount = 1000; // minimum
      }
      calculateScheme();
    });
  }


  // --- 4. HERO CAROUSEL SLIDER ---
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const indicators = document.querySelectorAll('.indicator');
  
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, 6000);
  }

  function stopAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay();
    });

    indicators.forEach((ind, i) => {
      ind.addEventListener('click', () => {
        showSlide(i);
        startAutoplay();
      });
    });

    startAutoplay();
  }


  // --- 5. CATALOG GALLERY RENDER & FILTER ---
  const productListContainer = document.getElementById('product-list');
  const tabLinks = document.querySelectorAll('.tab-link');
  const iconTabs = document.querySelectorAll('.icon-tab');
  const innerSearchInput = document.getElementById('catalog-inner-search');
  const mainSearchInput = document.getElementById('catalog-search');
  const mainSearchTrigger = document.getElementById('search-trigger');

  let activeMetalFilter = 'all';
  let activeTypeFilter = 'all';
  let activeSearchQuery = '';

  function renderCatalog() {
    if (!productListContainer) return;

    // Filter items
    const filteredProducts = products.filter(product => {
      // 1. Metal tab filter
      const matchesMetal = activeMetalFilter === 'all' || 
                            product.category === activeMetalFilter || 
                            (activeMetalFilter === 'collections' && ['gold', 'silver', 'platinum'].includes(product.category));
      
      // 2. Product type icon filter
      const matchesType = activeTypeFilter === 'all' || product.type === activeTypeFilter;

      // 3. Search query filter
      const query = activeSearchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
                            product.title.toLowerCase().includes(query) ||
                            product.category.toLowerCase().includes(query) ||
                            product.type.toLowerCase().includes(query);

      return matchesMetal && matchesType && matchesSearch;
    });

    // Generate HTML
    productListContainer.innerHTML = '';
    
    if (filteredProducts.length === 0) {
      productListContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 60px 0;">
          <p class="empty-icon">🔍</p>
          <p>No designs match your filter criteria.</p>
          <p style="font-size:12px; color:var(--text-muted);">Try searching another keyword or resetting filters.</p>
        </div>
      `;
      return;
    }

    filteredProducts.forEach(product => {
      const isWishlisted = wishlist.includes(product.id);
      const isInBasket = basket.includes(product.id);
      
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <span class="product-badge">${product.badge}</span>
        <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>
        <div class="product-img-box">
          <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-info">
          <div>
            <div class="product-meta-top">
              <span class="product-category">${product.category} • ${product.type}</span>
              <span class="product-weight">${product.weight} grams</span>
            </div>
            <h4 class="product-title">${product.title}</h4>
          </div>
          <div class="product-actions">
            <button class="btn-card btn-enquire" data-id="${product.id}">WhatsApp Enquiry</button>
            <button class="btn-card btn-add-basket" data-id="${product.id}">
              ${isInBasket ? '✓ In Basket' : '+ Add Basket'}
            </button>
          </div>
        </div>
      `;
      productListContainer.appendChild(card);
    });

    // Rebind listeners inside dynamically rendered grid
    bindProductCardEvents();
  }

  function bindProductCardEvents() {
    // Wishlist clicks
    document.querySelectorAll('.wishlist-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.id;
        toggleWishlist(pid, btn);
      });
    });

    // Add Basket clicks
    document.querySelectorAll('.btn-add-basket').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.id;
        toggleBasket(pid, btn);
      });
    });

    // WhatsApp Direct Product Enquiry clicks
    document.querySelectorAll('.btn-enquire').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.id;
        const prod = products.find(p => p.id === pid);
        if (prod) {
          const text = encodeURIComponent(`Hi Srinivasan Jewellery, I am interested in enquiring about the design: "${prod.title}" (${prod.weight}g, Metal: ${prod.category}). Please provide the current pricing, making charges, and billing breakdown options.`);
          window.open(`https://wa.me/917598615095?text=${text}`, '_blank');
        }
      });
    });
  }

  // Filter Metal Tab clicks
  tabLinks.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabLinks.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeMetalFilter = tab.dataset.cat;
      renderCatalog();
    });
  });

  // Filter Type Icon clicks
  iconTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      iconTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTypeFilter = tab.dataset.type;
      renderCatalog();
    });
  });

  // Search Inputs
  if (innerSearchInput) {
    innerSearchInput.addEventListener('input', () => {
      activeSearchQuery = innerSearchInput.value;
      renderCatalog();
    });
  }

  if (mainSearchInput) {
    mainSearchInput.addEventListener('input', () => {
      activeSearchQuery = mainSearchInput.value;
      if (innerSearchInput) innerSearchInput.value = activeSearchQuery;
      renderCatalog();
    });

    if (mainSearchTrigger) {
      mainSearchTrigger.addEventListener('click', () => {
        const catSect = document.getElementById('catalog');
        if (catSect) catSect.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  // Header quick shop redirection mapping from screenshots
  document.querySelectorAll('.nav-link, .footer-shop-link, .btn-explore').forEach(link => {
    link.addEventListener('click', (e) => {
      const category = link.dataset.category || link.dataset.cat || link.dataset.target;
      if (category) {
        activeMetalFilter = category;
        
        // Sync active state in UI metal tabs
        tabLinks.forEach(tab => {
          if (tab.dataset.cat === category) tab.classList.add('active');
          else tab.classList.remove('active');
        });

        // Reset type filters
        iconTabs.forEach(t => t.classList.remove('active'));
        const allTab = document.querySelector('.icon-tab[data-type="all"]');
        if (allTab) allTab.classList.add('active');
        activeTypeFilter = 'all';

        renderCatalog();

        const catSect = document.getElementById('catalog');
        if (catSect) catSect.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Dropdown child link triggers
  document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener('click', () => {
      const tag = link.dataset.tag;
      if (tag) {
        // Just search tag directly to show matching results
        activeSearchQuery = tag.replace('-', ' ');
        if (innerSearchInput) innerSearchInput.value = activeSearchQuery;
        renderCatalog();
        
        const catSect = document.getElementById('catalog');
        if (catSect) catSect.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // --- 6. WISHLIST & BASKET STATE STORAGE ---
  function toggleWishlist(pid, btnElement) {
    const idx = wishlist.indexOf(pid);
    if (idx === -1) {
      wishlist.push(pid);
      if (btnElement) {
        btnElement.classList.add('active');
        btnElement.title = 'Remove from Wishlist';
      }
    } else {
      wishlist.splice(idx, 1);
      if (btnElement) {
        btnElement.classList.remove('active');
        btnElement.title = 'Add to Wishlist';
      }
    }
    localStorage.setItem('sj_wishlist', JSON.stringify(wishlist));
    updateBadges();
  }

  function toggleBasket(pid, btnElement) {
    const idx = basket.indexOf(pid);
    if (idx === -1) {
      basket.push(pid);
      if (btnElement) btnElement.textContent = '✓ In Basket';
    } else {
      basket.splice(idx, 1);
      if (btnElement) btnElement.textContent = '+ Add Basket';
    }
    localStorage.setItem('sj_basket', JSON.stringify(basket));
    updateBadges();
    renderBasketModal();
  }

  function updateBadges() {
    const wishBadge = document.getElementById('wishlist-count');
    const cartBadge = document.getElementById('cart-count');

    if (wishBadge) wishBadge.textContent = wishlist.length;
    if (cartBadge) cartBadge.textContent = basket.length;
  }


  // --- 7. MODALS & BASKET DIALOGS ---
  const enrollModal = document.getElementById('enrollment-modal');
  const cartModal = document.getElementById('cart-modal');
  
  const closeEnroll = document.getElementById('close-enrollment');
  const closeCart = document.getElementById('close-cart');
  
  const enrollBtn = document.getElementById('enroll-scheme-btn');
  const cartBtn = document.getElementById('cart-btn');
  const continueShoppingBtn = document.getElementById('continue-shopping');

  // Open Scheme Enrollment
  if (enrollBtn && enrollModal) {
    enrollBtn.addEventListener('click', () => {
      // Reset success state
      document.getElementById('scheme-enrollment-form').style.display = 'block';
      document.getElementById('enrollment-success').style.display = 'none';
      
      // Sync selected amount
      const selAmount = document.getElementById('enroll-amount');
      if (selAmount) {
        if ([2000, 5000, 10000, 20000].includes(selectedMonthlyAmount)) {
          selAmount.value = selectedMonthlyAmount;
        } else {
          selAmount.value = 'custom';
        }
      }
      
      enrollModal.classList.add('active');
    });
  }

  // Open Cart Modal
  if (cartBtn && cartModal) {
    cartBtn.addEventListener('click', () => {
      renderBasketModal();
      cartModal.classList.add('active');
    });
  }

  // Close buttons
  if (closeEnroll) closeEnroll.addEventListener('click', () => enrollModal.classList.remove('active'));
  if (closeCart) closeCart.addEventListener('click', () => cartModal.classList.remove('active'));
  if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', () => cartModal.classList.remove('active'));

  // Close modals on clicking backdrop
  window.addEventListener('click', (e) => {
    if (e.target === enrollModal) enrollModal.classList.remove('active');
    if (e.target === cartModal) cartModal.classList.remove('active');
  });

  // Render Basket Modal
  function renderBasketModal() {
    const emptyState = document.getElementById('cart-empty-state');
    const contentState = document.getElementById('cart-content-state');
    const itemsContainer = document.getElementById('cart-items-container');
    const totalItemsEl = document.getElementById('cart-total-items');

    if (!itemsContainer) return;

    if (basket.length === 0) {
      emptyState.style.display = 'block';
      contentState.style.display = 'none';
    } else {
      emptyState.style.display = 'none';
      contentState.style.display = 'block';
      
      itemsContainer.innerHTML = '';
      let basketProducts = products.filter(p => basket.includes(p.id));
      
      totalItemsEl.textContent = `${basketProducts.length} Item${basketProducts.length > 1 ? 's' : ''}`;

      basketProducts.forEach(prod => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';
        itemRow.innerHTML = `
          <div class="cart-item-img">
            <img src="${prod.image}" alt="${prod.title}">
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">${prod.title}</h4>
            <p class="cart-item-sub">${prod.weight}g | Metal: ${prod.category}</p>
          </div>
          <button class="cart-item-remove" data-id="${prod.id}" title="Remove Item">&times;</button>
        `;
        itemsContainer.appendChild(itemRow);
      });

      // Bind remove listeners inside modal
      document.querySelectorAll('.cart-item-remove').forEach(rmBtn => {
        rmBtn.addEventListener('click', () => {
          const pid = rmBtn.dataset.id;
          toggleBasket(pid, null);
          // Sync catalog grid buttons immediately if visible
          const cardBtn = document.querySelector(`.btn-add-basket[data-id="${pid}"]`);
          if (cardBtn) cardBtn.textContent = '+ Add Basket';
        });
      });
    }
  }

  // Submit enquiry basket via WhatsApp
  const submitBasketBtn = document.getElementById('submit-basket-btn');
  if (submitBasketBtn) {
    submitBasketBtn.addEventListener('click', () => {
      let basketProducts = products.filter(p => basket.includes(p.id));
      if (basketProducts.length === 0) return;

      let msg = "Hi Srinivasan Jewellery, I would like to enquire about availability, custom weights, and price estimates for the following designs from your catalog:\n\n";
      basketProducts.forEach((prod, i) => {
        msg += `${i+1}. ${prod.title} (Weight: ${prod.weight}g, Metal: ${prod.category})\n`;
      });
      msg += "\nPlease let me know the quote options. Thank you!";
      
      window.open(`https://wa.me/917598615095?text=${encodeURIComponent(msg)}`, '_blank');
      
      // Clear basket after submission
      basket = [];
      localStorage.setItem('sj_basket', JSON.stringify(basket));
      updateBadges();
      cartModal.classList.remove('active');
      renderCatalog();
    });
  }


  // --- 8. FORM SUBMISSIONS ---

  // Schemes Enrollment Form
  const enrollmentForm = document.getElementById('scheme-enrollment-form');
  const enrollmentSuccess = document.getElementById('enrollment-success');

  if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('enroll-name').value;
      const phone = document.getElementById('enroll-phone').value;
      const amountVal = document.getElementById('enroll-amount').value;
      const mode = document.querySelector('input[name="scheme-mode"]:checked').value;

      let chosenAmount = selectedMonthlyAmount;
      if (amountVal !== 'custom') {
        chosenAmount = parseInt(amountVal);
      }

      // Hide Form, Show Success Card
      enrollmentForm.style.display = 'none';
      enrollmentSuccess.style.display = 'block';
      document.getElementById('succ-amt').textContent = chosenAmount.toLocaleString('en-IN');

      // Create pre-filled WhatsApp link for instant coordinator booking confirmation
      const waMsg = `Hello Srinivasan Jewellery, I would like to enroll in the Gold Savings Scheme.\n\nName: ${name}\nPhone: ${phone}\nMonthly Contribution: Rs. ${chosenAmount}\nSavings Basis: ${mode.toUpperCase()} basis.\n\nPlease guide me with the onboarding details and link to make my first installment payment.`;
      const waLink = document.getElementById('wa-enroll-link');
      if (waLink) {
        waLink.href = `https://wa.me/917598615095?text=${encodeURIComponent(waMsg)}`;
      }
    });
  }

  // Enquiry Contact Form
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('form-success-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const phone = document.getElementById('contact-phone').value;
      const subject = document.getElementById('enquiry-type').value;
      const msg = document.getElementById('contact-message').value;

      // Mock database submission: display success, reset form
      contactForm.style.display = 'none';
      if (contactSuccess) contactSuccess.style.display = 'block';

      // Prefill a WhatsApp enquiry message as alternate
      setTimeout(() => {
        if(confirm("Would you like to send this enquiry directly to our WhatsApp representative for a faster response?")) {
          const text = `Hi Srinivasan Jewellery, I have sent an online enquiry.\n\nName: ${name}\nPhone: ${phone}\nTopic: ${subject.toUpperCase()}\nMessage: ${msg}`;
          window.open(`https://wa.me/917598615095?text=${encodeURIComponent(text)}`, '_blank');
        }
        
        // Reset state after redirection
        contactForm.reset();
        contactForm.style.display = 'block';
        if (contactSuccess) contactSuccess.style.display = 'none';
      }, 1500);
    });
  }

  // Newsletter Form
  const newsForm = document.getElementById('newsletter-form');
  const newsSuccess = document.getElementById('newsletter-success');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsForm.style.display = 'none';
      if (newsSuccess) newsSuccess.style.display = 'block';
    });
  }

  // Showroom video click simulation
  const playVideoBtn = document.getElementById('play-video-btn');
  if (playVideoBtn) {
    playVideoBtn.addEventListener('click', () => {
      alert("🎥 Launching Virtual Showroom Tour:\nOpening the Srinivasan Jewellery video gallery showcase...");
      window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank"); // Standard placeholder video
    });
  }


  // --- 9. INITIALIZATION CALLS ---
  updateBadges();
  calculateScheme();
  renderCatalog();

});
