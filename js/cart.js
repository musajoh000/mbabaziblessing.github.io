const cartKey = 'blessFashionCart';
const cartToast = document.createElement('div');
cartToast.className = 'cart-toast';
cartToast.style.position = 'fixed';
cartToast.style.bottom = '24px';
cartToast.style.right = '24px';
cartToast.style.padding = '14px 18px';
cartToast.style.background = '#111111';
cartToast.style.color = '#ffffff';
cartToast.style.border = '1px solid rgba(212, 175, 55, 0.35)';
cartToast.style.borderRadius = '24px';
cartToast.style.boxShadow = '0 25px 55px rgba(0,0,0,0.25)';
cartToast.style.opacity = '0';
cartToast.style.pointerEvents = 'none';
cartToast.style.transition = 'opacity 230ms ease, transform 230ms ease';
document.body.appendChild(cartToast);

const showToast = (message) => {
  cartToast.textContent = message;
  cartToast.style.opacity = '1';
  cartToast.style.transform = 'translateY(-6px)';
  setTimeout(() => {
    cartToast.style.opacity = '0';
    cartToast.style.transform = 'translateY(0)';
  }, 2200);
};

const cart = {
  items: [],
  init() {
    const saved = localStorage.getItem(cartKey);
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch (err) {
        this.items = [];
      }
    }
    this.renderCounter();
  },
  save() {
    localStorage.setItem(cartKey, JSON.stringify(this.items));
    this.renderCounter();
    this.renderCartPage();
    this.renderCheckoutPage();
    this.renderMiniCart();
  },
  add(product) {
    const existing = this.items.find((item) => item.id === product.id && item.size === product.size && item.color === product.color);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.save();
    showToast('Added to cart successfully.');
  },
  updateQuantity(id, size, color, quantity) {
    const item = this.items.find((item) => item.id === id && item.size === size && item.color === color);
    if (!item) return;
    item.quantity = Math.max(1, quantity);
    this.save();
  },
  remove(id, size, color) {
    this.items = this.items.filter((item) => !(item.id === id && item.size === size && item.color === color));
    this.save();
  },
  clear() {
    this.items = [];
    this.save();
  },
  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },
  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  },
  renderCounter() {
    const counter = document.querySelector('.cart-badge');
    if (counter) {
      counter.dataset.count = this.getCount();
    }
  },
  openMiniCart() {
    document.querySelector('.mini-cart-backdrop')?.classList.add('open');
    document.querySelector('.mini-cart-panel')?.classList.add('open');
    this.renderMiniCart();
  },
  closeMiniCart() {
    document.querySelector('.mini-cart-backdrop')?.classList.remove('open');
    document.querySelector('.mini-cart-panel')?.classList.remove('open');
  },
  renderMiniCart() {
    const container = document.querySelector('.mini-cart-items');
    if (!container) return;
    container.innerHTML = this.items.length ? this.items.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <p>${item.size} • ${item.color}</p>
          <p>¢${item.price.toFixed(2)}</p>
          <div class="cart-item-meta">
            <div class="quantity-control">
              <button data-action="decrease" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">-</button>
              <span>${item.quantity}</span>
              <button data-action="increase" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
            </div>
            <button class="remove-item" data-action="remove" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">Remove</button>
          </div>
          <p><strong>Line total:</strong> ¢${(item.quantity * item.price).toFixed(2)}</p>
        </div>
      </div>
    `).join('') : '<p style="color: #b8b8b8;">Your cart is empty.</p>';
    const subtotal = this.getSubtotal();
    const estimatedShipping = subtotal > 250 ? 0 : 12;
    const total = subtotal + estimatedShipping;
    const summary = document.querySelector('.mini-cart-summary');
    if (summary) {
      summary.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><strong>¢${subtotal.toFixed(2)}</strong></div>
        <div class="summary-row"><span>Estimated shipping</span><strong>¢${estimatedShipping.toFixed(2)}</strong></div>
        <div class="summary-total"><span>Total</span><strong>¢${total.toFixed(2)}</strong></div>
      `;
    }
  },
  initProductButtons() {
    document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
      button.addEventListener('click', () => {
        const product = JSON.parse(button.dataset.product);
        this.add(product);
      });
    });
  },
  initMiniCartEvents() {
    document.querySelector('.mini-cart-backdrop')?.addEventListener('click', () => this.closeMiniCart());
    document.querySelector('.mini-cart-panel .btn-close')?.addEventListener('click', () => this.closeMiniCart());
    document.querySelector('.mini-cart-items')?.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const action = button.dataset.action;
      const id = button.dataset.id;
      const size = button.dataset.size;
      const color = button.dataset.color;
      const item = this.items.find((item) => item.id === id && item.size === size && item.color === color);
      if (!item) return;
      if (action === 'increase') {
        this.updateQuantity(id, size, color, item.quantity + 1);
      }
      if (action === 'decrease') {
        this.updateQuantity(id, size, color, item.quantity - 1);
      }
      if (action === 'remove') {
        this.remove(id, size, color);
      }
      this.renderMiniCart();
    });
    document.querySelector('.mini-cart-panel .btn-cart')?.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
    document.querySelector('.mini-cart-panel .btn-checkout')?.addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  },
  initCartIcon() {
    document.querySelector('.cart-icon')?.addEventListener('click', () => this.openMiniCart());
    document.querySelector('.btn.btn-checkout')?.addEventListener('click', () => {
      const goToCheckout = document.querySelector('.cart-page');
      if (goToCheckout) {
        window.location.href = 'checkout.html';
      }
    });
  },
  renderCartPage() {
    const tableBody = document.querySelector('.cart-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = this.items.length ? this.items.map((item) => `
      <tr class="cart-item-row">
        <td><img src="${item.image}" alt="${item.name}"></td>
        <td class="item-info"><strong>${item.name}</strong><span>${item.size} • ${item.color}</span></td>
        <td>¢${item.price.toFixed(2)}</td>
        <td>
          <div class="cart-controls">
            <button data-action="decrease" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">-</button>
            <span>${item.quantity}</span>
            <button data-action="increase" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
          </div>
        </td>
        <td>¢${(item.quantity * item.price).toFixed(2)}</td>
        <td><button class="remove-item" data-action="remove" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">Remove</button></td>
      </tr>
    `).join('') : '<tr><td colspan="6" style="color:#b8b8b8; text-align:center; padding:2rem 0;">Your cart is empty.</td></tr>';
    const summary = document.querySelector('.order-summary');
    if (summary) {
      const subtotal = this.getSubtotal();
      const shipping = subtotal > 250 ? 0 : 12;
      const total = subtotal + shipping;
      summary.innerHTML = `
        <div class="order-summary-row"><span>Subtotal</span><strong>¢${subtotal.toFixed(2)}</strong></div>
        <div class="order-summary-row"><span>Estimated shipping</span><strong>¢${shipping.toFixed(2)}</strong></div>
        <div class="order-summary-row"><span>Coupon</span><strong>--</strong></div>
        <div class="order-summary-row"><span>Tax</span><strong>¢0.00</strong></div>
        <div class="order-summary-row summary-total"><span>Total</span><strong>¢${total.toFixed(2)}</strong></div>
        <form class="coupon-form"><input type="text" placeholder="Coupon code" /><button type="button">Apply</button></form>
      `;
    }
  },
  renderCheckoutPage() {
    const itemsContainer = document.querySelector('.checkout-items');
    const totalBox = document.querySelector('.checkout-total');
    if (!itemsContainer || !totalBox) return;

    if (!this.items.length) {
      itemsContainer.innerHTML = '<p class="empty-checkout">Your cart is empty. <a href="shop.html">Continue shopping.</a></p>';
      totalBox.innerHTML = '';
      return;
    }

    itemsContainer.innerHTML = this.items.map((item) => `
      <div class="checkout-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="checkout-item-details">
          <strong>${item.name}</strong>
          <span>${item.quantity} × ¢${item.price.toFixed(2)}</span>
          <span>${item.size} • ${item.color}</span>
        </div>
      </div>
    `).join('');

    const subtotal = this.getSubtotal();
    const shipping = subtotal > 250 ? 0 : 12;
    const total = subtotal + shipping;
    totalBox.innerHTML = `
      <div class="order-summary-row"><span>Subtotal</span><strong>¢${subtotal.toFixed(2)}</strong></div>
      <div class="order-summary-row"><span>Estimated shipping</span><strong>¢${shipping.toFixed(2)}</strong></div>
      <div class="order-summary-row"><span>Tax</span><strong>¢0.00</strong></div>
      <div class="order-summary-row summary-total"><span>Total</span><strong>¢${total.toFixed(2)}</strong></div>
    `;
  },
  initCartPageEvents() {
    const tableBody = document.querySelector('.cart-table-body');
    if (!tableBody) return;
    tableBody.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const action = button.dataset.action;
      const id = button.dataset.id;
      const size = button.dataset.size;
      const color = button.dataset.color;
      const item = this.items.find((item) => item.id === id && item.size === size && item.color === color);
      if (!item) return;
      if (action === 'increase') this.updateQuantity(id, size, color, item.quantity + 1);
      if (action === 'decrease') this.updateQuantity(id, size, color, item.quantity - 1);
      if (action === 'remove') this.remove(id, size, color);
      this.renderCartPage();
    });
  },
};

document.addEventListener('DOMContentLoaded', () => {
  cart.init();
  cart.initCartIcon();
  cart.initProductButtons();
  cart.initMiniCartEvents();
  cart.initCartPageEvents();
  cart.renderCartPage();
  cart.renderCheckoutPage();
});
