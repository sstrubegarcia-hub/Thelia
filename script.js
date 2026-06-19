const checkoutButtons = document.querySelectorAll('.button-checkout');
const modalOverlay = document.getElementById('checkoutModal');
const closeModalButton = document.getElementById('closeModal');
const productNameInput = document.getElementById('productName');
const selectedProduct = document.getElementById('selectedProduct');
const selectedPrice = document.getElementById('selectedPrice');
const checkoutForm = document.getElementById('checkoutForm');
const formMessage = document.getElementById('formMessage');

function openCheckoutModal(name, price) {
  productNameInput.value = name;
  selectedProduct.value = name;
  selectedPrice.value = `$${price}`;
  formMessage.textContent = '';
  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden', 'false');
}

function closeCheckoutModal() {
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
}

checkoutButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const name = card.dataset.productName;
    const price = card.dataset.productPrice;
    openCheckoutModal(name, price);
  });
});

closeModalButton.addEventListener('click', closeCheckoutModal);
modalOverlay.addEventListener('click', event => {
  if (event.target === modalOverlay) {
    closeCheckoutModal();
  }
});

checkoutForm.addEventListener('submit', event => {
  event.preventDefault();
  const customerName = checkoutForm.customerName.value.trim();
  const customerEmail = checkoutForm.customerEmail.value.trim();
  if (!customerName || !customerEmail) {
    formMessage.textContent = 'Please enter your name and email to continue.';
    return;
  }
  formMessage.textContent = 'Thank you! Your request has been submitted. We will contact you soon to complete your purchase.';
  checkoutForm.querySelector('button[type="submit"]').disabled = true;
  checkoutForm.reset();
  selectedProduct.value = '';
  selectedPrice.value = '';
  setTimeout(() => {
    checkoutForm.querySelector('button[type="submit"]').disabled = false;
    closeCheckoutModal();
  }, 2200);
});
