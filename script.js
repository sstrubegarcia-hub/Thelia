const addToCartButtons = document.querySelectorAll('.button-add-cart');
const openCartButton = document.getElementById('openCart');
const closeCartButton = document.getElementById('closeCart');
const continueShoppingButton = document.getElementById('continueShopping');
const cartModal = document.getElementById('cartModal');
const cartItemsContainer = document.getElementById('cartItems');
const cartSubtotalElement = document.getElementById('cartSubtotal');
const cartTaxElement = document.getElementById('cartTax');
const cartShippingElement = document.getElementById('cartShipping');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.getElementById('cartCount');
const cartCheckoutButton = document.getElementById('cartCheckoutButton');

let cart = [];
const TAX_RATE = 0.13;
const SHIPPING_RATE = 15;
const FREE_SHIPPING_THRESHOLD = 200;

function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateTax(subtotal) {
  return subtotal * TAX_RATE;
}

function calculateShipping(subtotal) {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE;
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  cartCountElement.textContent = count;
}

function updateCartSummary() {
  const subtotal = calculateSubtotal();
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + tax + shipping;

  cartSubtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  cartTaxElement.textContent = `$${tax.toFixed(2)}`;
  cartShippingElement.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
  cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

function renderCartItems() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is currently empty.</div>';
    cartCheckoutButton.disabled = true;
    updateCartSummary();
    return;
  }

  cartCheckoutButton.disabled = false;
  cart.forEach(item => {
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <div class="cart-item-row">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-meta">Qty: ${item.quantity}</span>
        <button class="button button-remove" type="button" data-product="${item.name}">Remove</button>
      </div>
    `;

    const removeButton = itemElement.querySelector('.button-remove');
    removeButton.addEventListener('click', () => {
      removeFromCart(item.name);
    });
    cartItemsContainer.appendChild(itemElement);
  });
  updateCartSummary();
}

function addItemToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCartCount();
  renderCartItems();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartCount();
  renderCartItems();
}

function openCart() {
  cartModal.classList.add('open');
  cartModal.setAttribute('aria-hidden', 'false');
  renderCartItems();
}

function closeCart() {
  cartModal.classList.remove('open');
  cartModal.setAttribute('aria-hidden', 'true');
}

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const name = card.dataset.productName;
    const price = Number(card.dataset.productPrice);
    addItemToCart(name, price);
  });
});

openCartButton.addEventListener('click', openCart);
closeCartButton.addEventListener('click', closeCart);
continueShoppingButton.addEventListener('click', closeCart);
cartModal.addEventListener('click', event => {
  if (event.target === cartModal) {
    closeCart();
  }
});
cartCheckoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    return;
  }
  const subtotal = calculateSubtotal();
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + tax + shipping;
  alert(`Order summary:\nSubtotal: $${subtotal.toFixed(2)}\nTax: $${tax.toFixed(2)}\nShipping: ${shipping === 0 ? 'Free' : `$'${shipping.toFixed(2)}`}`\nTotal: $${total.toFixed(2)}\n\nPlease contact hello@theliacrochet.com to complete your purchase.`);
});

updateCartCount();
renderCartItems();
