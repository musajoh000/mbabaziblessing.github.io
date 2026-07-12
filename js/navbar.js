(() => {
  const cartKey = 'blessFashionCart';
  const authKey = 'blessAuthState';
  const recentKey = 'blessRecentSearches';
  const state = {
    openMenu: null,
    menuCloseTimer: null,
    hoveredMenuKey: null,
    hoveredPanel: false,
    isLoggedIn: localStorage.getItem(authKey) === 'true',
    search: {
      popular: ['Luxury Blazers', 'Custom Uniforms', 'Evening Dresses', 'Gold Accessories', 'Beauty Sets'],
      recent: JSON.parse(localStorage.getItem(recentKey) || '[]'),
      suggestions: [
        'Leather handbags',
        'Formal shoes',
        'Beauty gift sets',
        'Wedding apparel',
        'Kids school wear',
        'Tailored suits',
      ],
    },
    searchQuery: '',
  };

  const nodes = {
    header: document.querySelector('[data-navbar]'),
    menuButtons: Array.from(document.querySelectorAll('.navbar-item.has-dropdown')),
    megaPanel: document.querySelector('.mega-menu-panel'),
    searchOverlay: document.querySelector('.search-overlay'),
    searchInput: document.querySelector('[data-search-input]'),
    popularSearches: document.querySelector('[data-popular-searches]'),
    recentSearches: document.querySelector('[data-recent-searches]'),
    suggestionsList: document.querySelector('[data-suggestions]'),
    cartCounter: document.querySelector('.cart-counter'),
    miniCartDrawer: document.querySelector('.mini-cart-drawer'),
    miniCartItems: document.querySelector('[data-mini-cart-items]'),
    miniCartSummary: document.querySelector('[data-mini-cart-summary]'),
    userToggle: document.querySelector('[data-action="user"]'),
    userPanel: document.querySelector('.user-dropdown'),
    navbarToggle: document.querySelector('.navbar-toggle'),
    mobileDrawer: document.querySelector('.mobile-menu-drawer'),
    mobileSearchInput: document.querySelector('[data-mobile-search]'),
    themeToggle: document.querySelector('[data-theme-toggle]'),
  };

  const products = [
    { id: 'silk-evening-gown', name: 'Silk evening gown', category: 'Evening wear', image: 'images/collection-1.svg', price: 265.0, quantity: 1 },
    { id: 'structured-leather-tote', name: 'Structured leather tote', category: 'Bags', image: 'images/collection-2.svg', price: 180.0, quantity: 1 },
    { id: 'gold-heritage-watch', name: 'Gold heritage watch', category: 'Accessories', image: 'images/collection-3.svg', price: 320.0, quantity: 1 },
  ];

  const getCartItems = () => {
    const raw = localStorage.getItem(cartKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch (err) {
      return [];
    }
  };

  const saveCartItems = (items) => {
    localStorage.setItem(cartKey, JSON.stringify(items));
  };

  const updateCartCount = () => {
    const items = getCartItems();
    const count = items.reduce((total, item) => total + (item.quantity || 1), 0);
    if (nodes.cartCounter) {
      nodes.cartCounter.textContent = count;
    }
  };

  const updateCartItemQuantity = (itemId, delta) => {
    const items = getCartItems().map((item) => (item.id === itemId ? { ...item, quantity: Math.max(0, (item.quantity || 1) + delta) } : item));
    const filteredItems = items.filter((item) => item.quantity > 0);
    saveCartItems(filteredItems);
    updateCartCount();
    renderMiniCart();
  };

  const removeCartItem = (itemId) => {
    const items = getCartItems().filter((item) => item.id !== itemId);
    saveCartItems(items);
    updateCartCount();
    renderMiniCart();
  };

  const renderMiniCart = () => {
    if (!nodes.miniCartItems || !nodes.miniCartSummary) return;
    const items = getCartItems();
    if (!items.length) {
      nodes.miniCartItems.innerHTML = '<p class="empty-state">Your cart is empty. Add a statement piece to see it here.</p>';
      nodes.miniCartSummary.innerHTML = '<div class="order-total"><span>Subtotal</span><strong>¢0.00</strong></div>';
      return;
    }
    nodes.miniCartItems.innerHTML = items.map((item) => `
      <div class="mini-cart-item">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="mini-cart-item-details">
          <p><strong>${item.name}</strong></p>
          <p>¢${item.price.toFixed(2)} × ${item.quantity}</p>
          <div class="mini-cart-controls">
            <button type="button" class="mini-cart-btn" data-action="decrease" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button type="button" class="mini-cart-btn" data-action="increase" data-id="${item.id}">+</button>
          </div>
          <button type="button" class="mini-cart-remove" data-action="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    nodes.miniCartSummary.innerHTML = `
      <div class="order-summary-row"><span>Subtotal</span><strong>¢${subtotal.toFixed(2)}</strong></div>
      <div class="order-summary-row"><span>Shipping</span><strong>¢${subtotal > 250 ? 0 : 12}.00</strong></div>
      <div class="order-summary-row summary-total"><span>Total</span><strong>¢${subtotal > 250 ? subtotal : subtotal + 12}.00</strong></div>
    `;
  };

  const clearMenuCloseTimer = () => {
    if (state.menuCloseTimer) {
      window.clearTimeout(state.menuCloseTimer);
      state.menuCloseTimer = null;
    }
  };

  const setMenuButtonState = (menuKey, isOpen) => {
    document.querySelectorAll('.navbar-item.has-dropdown').forEach((item) => {
      const button = item.querySelector('button');
      if (!button) return;
      const active = item.dataset.menu === menuKey && isOpen;
      button.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  };

  const openMegaMenu = (menuKey) => {
    if (window.innerWidth <= 900) return;
    clearMenuCloseTimer();
    state.openMenu = menuKey;
    window.MegaMenu?.open(menuKey, nodes.megaPanel);
    nodes.megaPanel?.classList.add('open');
    nodes.megaPanel?.setAttribute('aria-hidden', 'false');
    setMenuButtonState(menuKey, true);
  };

  const closeMegaMenu = (immediate = false) => {
    if (window.innerWidth <= 900) return;
    const shouldClose = () => !state.hoveredMenuKey && !state.hoveredPanel;
    if (immediate) {
      clearMenuCloseTimer();
      if (shouldClose()) {
        state.openMenu = null;
        nodes.megaPanel?.classList.remove('open');
        nodes.megaPanel?.setAttribute('aria-hidden', 'true');
        setMenuButtonState(null, false);
      }
      return;
    }

    clearMenuCloseTimer();
    state.menuCloseTimer = window.setTimeout(() => {
      if (shouldClose()) {
        state.openMenu = null;
        nodes.megaPanel?.classList.remove('open');
        nodes.megaPanel?.setAttribute('aria-hidden', 'true');
        setMenuButtonState(null, false);
      }
    }, 250);
  };

  const closeAll = () => {
    clearMenuCloseTimer();
    state.openMenu = null;
    state.hoveredMenuKey = null;
    state.hoveredPanel = false;
    if (nodes.megaPanel) nodes.megaPanel.classList.remove('open');
    if (nodes.searchOverlay) nodes.searchOverlay.classList.remove('open');
    if (nodes.userPanel) {
      nodes.userPanel.style.display = 'none';
      if (nodes.userToggle) nodes.userToggle.setAttribute('aria-expanded', 'false');
      nodes.userPanel.setAttribute('aria-hidden', 'true');
    }
    if (nodes.miniCartDrawer) {
      nodes.miniCartDrawer.classList.remove('open');
      nodes.miniCartDrawer.setAttribute('aria-hidden', 'true');
    }
    if (nodes.mobileDrawer) {
      nodes.mobileDrawer.classList.remove('open');
      nodes.mobileDrawer.setAttribute('aria-hidden', 'true');
      if (nodes.navbarToggle) nodes.navbarToggle.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('.navbar-item.has-dropdown button').forEach((button) => button.setAttribute('aria-expanded', 'false'));
  };

  const openSearch = () => {
    if (!nodes.searchOverlay) return;
    nodes.searchOverlay.classList.add('open');
    nodes.searchOverlay.setAttribute('aria-hidden', 'false');
    if (nodes.searchInput) {
      nodes.searchInput.value = state.searchQuery;
      nodes.searchInput.focus();
    }
    renderSearchLists();
  };

  const closeSearch = () => {
    if (!nodes.searchOverlay) return;
    nodes.searchOverlay.classList.remove('open');
    nodes.searchOverlay.setAttribute('aria-hidden', 'true');
  };

  const openCartDrawer = () => {
    if (!nodes.miniCartDrawer) return;
    renderMiniCart();
    nodes.miniCartDrawer.classList.add('open');
    nodes.miniCartDrawer.setAttribute('aria-hidden', 'false');
  };

  const closeCartDrawer = () => {
    if (!nodes.miniCartDrawer) return;
    nodes.miniCartDrawer.classList.remove('open');
    nodes.miniCartDrawer.setAttribute('aria-hidden', 'true');
  };

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('bless-theme', current);
    if (nodes.themeToggle) {
      const icon = nodes.themeToggle.querySelector('i');
      if (icon) {
        icon.className = current === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
    }
  };

  const renderUserMenu = () => {
    if (!nodes.userPanel) return;
    nodes.userPanel.innerHTML = state.isLoggedIn ? `
      <a href="account.html">My Profile</a>
      <a href="cart.html">My Orders</a>
      <a href="account.html#wishlist">Wishlist</a>
      <a href="account.html#addresses">Saved Addresses</a>
      <a href="account.html#payments">Payment Methods</a>
      <a href="account.html#settings">Settings</a>
      <button type="button" class="user-logout" data-auth-toggle>Logout</button>
    ` : `
      <a href="login.html">Sign In</a>
      <a href="register.html">Create Account</a>
      <a href="cart.html">Track Order</a>
      <a href="contact.html">Help Center</a>
      <div class="user-divider"></div>
      <button type="button" class="user-logout" data-auth-toggle>Demo Sign In</button>
    `;
  };

  const toggleUserMenu = () => {
    if (!nodes.userPanel || !nodes.userToggle) return;
    const open = nodes.userPanel.style.display !== 'grid';
    nodes.userPanel.style.display = open ? 'grid' : 'none';
    nodes.userToggle.setAttribute('aria-expanded', String(open));
    nodes.userPanel.setAttribute('aria-hidden', String(!open));
  };

  const openMobileMenu = () => {
    if (!nodes.mobileDrawer || !nodes.navbarToggle) return;
    nodes.mobileDrawer.classList.add('open');
    nodes.mobileDrawer.setAttribute('aria-hidden', 'false');
    nodes.navbarToggle.setAttribute('aria-expanded', 'true');
  };

  const closeMobileMenu = () => {
    if (!nodes.mobileDrawer || !nodes.navbarToggle) return;
    nodes.mobileDrawer.classList.remove('open');
    nodes.mobileDrawer.setAttribute('aria-hidden', 'true');
    nodes.navbarToggle.setAttribute('aria-expanded', 'false');
  };

  const saveRecentSearch = (search) => {
    const trimmed = search.trim();
    if (!trimmed) return;
    const recent = [trimmed, ...state.search.recent.filter((item) => item !== trimmed)].slice(0, 4);
    state.search.recent = recent;
    localStorage.setItem(recentKey, JSON.stringify(recent));
    renderSearchLists();
  };

  const buildSearchResults = () => {
    const query = state.searchQuery.trim().toLowerCase();
    const matchedProducts = products.filter((product) => !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query));
    const matchedSuggestions = state.search.suggestions.filter((item) => !query || item.toLowerCase().includes(query));
    return [
      ...matchedProducts.map((product) => ({ type: 'product', ...product })),
      ...matchedSuggestions.map((item) => ({ type: 'suggestion', label: item })),
    ].slice(0, 6);
  };

  const renderSearchLists = () => {
    if (nodes.popularSearches) {
      nodes.popularSearches.innerHTML = state.search.popular.map((item) => `<button type="button">${item}</button>`).join('');
    }
    if (nodes.recentSearches) {
      nodes.recentSearches.innerHTML = state.search.recent.length ? state.search.recent.map((item) => `<button type="button">${item}</button>`).join('') : '<p class="empty-state">Your recent searches will appear here.</p>';
    }
    if (nodes.suggestionsList) {
      const results = buildSearchResults();
      if (!results.length) {
        nodes.suggestionsList.innerHTML = '<li class="empty-state">No direct matches yet. Try a broader search.</li>';
        return;
      }
      nodes.suggestionsList.innerHTML = results.map((item) => item.type === 'product' ? `
        <li class="search-suggestion-item">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <div>
            <strong>${item.name}</strong>
            <span>${item.category}</span>
          </div>
        </li>
      ` : `<li class="search-suggestion-item suggestion-pill">${item.label}</li>`).join('');
    }
  };

  const updateHeaderOnScroll = () => {
    if (!nodes.header) return;
    const isShrunk = window.scrollY > 40;
    nodes.header.classList.toggle('shrink', isShrunk);
  };

  const bindEvents = () => {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAll();
      }
    });

    document.addEventListener('click', (event) => {
      if (nodes.userPanel && !nodes.userPanel.contains(event.target) && nodes.userToggle && !nodes.userToggle.contains(event.target)) {
        nodes.userPanel.style.display = 'none';
        nodes.userPanel.setAttribute('aria-hidden', 'true');
        nodes.userToggle.setAttribute('aria-expanded', 'false');
      }
      if (nodes.megaPanel && !nodes.megaPanel.contains(event.target) && !event.target.closest('.navbar-item.has-dropdown')) {
        closeMegaMenu(true);
      }
    });

    nodes.menuButtons.forEach((item) => {
      const key = item.dataset.menu;
      const trigger = item.querySelector('button');

      item.addEventListener('mouseenter', () => {
        state.hoveredMenuKey = key;
        openMegaMenu(key);
      });
      item.addEventListener('mouseleave', () => {
        state.hoveredMenuKey = null;
        closeMegaMenu(false);
      });
      item.addEventListener('focusin', () => {
        state.hoveredMenuKey = key;
        openMegaMenu(key);
      });
      item.addEventListener('focusout', (event) => {
        const nextTarget = event.relatedTarget;
        if (item.contains(nextTarget) || nodes.megaPanel?.contains(nextTarget)) {
          return;
        }
        state.hoveredMenuKey = null;
        closeMegaMenu(false);
      });

      trigger?.addEventListener('click', (event) => {
        if (window.innerWidth <= 900) return;
        event.preventDefault();
        if (state.openMenu === key) {
          closeMegaMenu(true);
        } else {
          openMegaMenu(key);
        }
      });
    });

    nodes.megaPanel?.addEventListener('mouseenter', () => {
      state.hoveredPanel = true;
      clearMenuCloseTimer();
    });
    nodes.megaPanel?.addEventListener('mouseleave', () => {
      state.hoveredPanel = false;
      closeMegaMenu(false);
    });
    nodes.megaPanel?.addEventListener('focusin', () => {
      state.hoveredPanel = true;
      clearMenuCloseTimer();
    });
    nodes.megaPanel?.addEventListener('focusout', (event) => {
      const nextTarget = event.relatedTarget;
      if (nodes.megaPanel?.contains(nextTarget)) {
        return;
      }
      state.hoveredPanel = false;
      closeMegaMenu(false);
    });

    nodes.navbarToggle?.addEventListener('click', () => {
      const expanded = nodes.navbarToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    document.querySelectorAll('[data-action="search"]').forEach((button) => {
      button.addEventListener('click', openSearch);
    });

    document.querySelectorAll('[data-action="close-search"]').forEach((button) => {
      button.addEventListener('click', closeSearch);
    });

    document.querySelectorAll('[data-action="cart"]').forEach((button) => {
      button.addEventListener('click', openCartDrawer);
    });

    document.querySelectorAll('[data-action="close-cart"]').forEach((button) => {
      button.addEventListener('click', closeCartDrawer);
    });

    nodes.userToggle?.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleUserMenu();
    });

    nodes.userPanel?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-auth-toggle]');
      if (!button) return;
      state.isLoggedIn = !state.isLoggedIn;
      localStorage.setItem(authKey, String(state.isLoggedIn));
      renderUserMenu();
    });

    nodes.themeToggle?.addEventListener('click', toggleTheme);

    document.querySelectorAll('[data-action="close-mobile"]').forEach((button) => {
      button.addEventListener('click', closeMobileMenu);
    });

    const mobileAccordions = Array.from(document.querySelectorAll('.mobile-accordion'));
    mobileAccordions.forEach((accordion) => {
      accordion.addEventListener('click', () => {
        accordion.classList.toggle('open');
      });
    });

    document.querySelectorAll('[data-popular-searches] button, [data-recent-searches] button').forEach((button) => {
      button.addEventListener('click', () => {
        if (nodes.searchInput) {
          nodes.searchInput.value = button.textContent.trim();
          state.searchQuery = nodes.searchInput.value;
          saveRecentSearch(state.searchQuery);
          renderSearchLists();
          nodes.searchInput.focus();
        }
      });
    });

    if (nodes.searchInput) {
      nodes.searchInput.addEventListener('input', () => {
        state.searchQuery = nodes.searchInput.value;
        window.clearTimeout(window.searchDebounceTimer);
        window.searchDebounceTimer = window.setTimeout(renderSearchLists, 160);
      });
      nodes.searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          saveRecentSearch(nodes.searchInput.value);
        }
      });
    }

    if (nodes.miniCartItems) {
      nodes.miniCartItems.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;
        const { action, id } = button.dataset;
        if (action === 'increase') updateCartItemQuantity(id, 1);
        if (action === 'decrease') updateCartItemQuantity(id, -1);
        if (action === 'remove') removeCartItem(id);
      });
    }
  };

  const init = () => {
    const savedTheme = localStorage.getItem('bless-theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
    if (nodes.themeToggle) {
      const icon = nodes.themeToggle.querySelector('i');
      if (icon) {
        icon.className = document.documentElement.getAttribute('data-theme') === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
    }
    renderUserMenu();
    updateCartCount();
    renderMiniCart();
    renderSearchLists();
    bindEvents();
    updateHeaderOnScroll();
    window.addEventListener('scroll', updateHeaderOnScroll);
  };

  window.Navbar = { init, updateCartCount, renderMiniCart };
})();
