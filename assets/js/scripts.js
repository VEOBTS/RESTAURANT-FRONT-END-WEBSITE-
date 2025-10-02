// ====== Modal Elements ======
const modal = document.getElementById('orderModal');
const closeModal = document.getElementById('closeModal');
const openBtns = document.querySelectorAll('.openOrderModal');
const pastryNameEl = document.getElementById('modalPastryName');
const qtyEl = document.getElementById('quantity');
const totalEl = document.getElementById('totalPrice');
const orderForm = document.getElementById('orderForm');

// ====== Floating Cart ======
let cart = {};
const cartEl = document.getElementById('cartDisplay');

// ====== Open Modal on Buy Button ======
openBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const pastry = e.target.dataset.pastry;
    pastryNameEl.textContent = pastry;
    qtyEl.value = 1;
    totalEl.textContent = '₦500';
    modal.classList.remove('hidden');
  });
});

// ====== Close Modal ======
closeModal.addEventListener('click', () => modal.classList.add('hidden'));

// ====== Update Total Dynamically ======
qtyEl.addEventListener('input', () => {
  const qty = parseInt(qtyEl.value) || 1;
  totalEl.textContent = `₦${500 * qty}`;
});

// ====== Add Order to Cart ======
orderForm.addEventListener('submit', e => {
  e.preventDefault();
  const pastry = pastryNameEl.textContent;
  const qty = parseInt(qtyEl.value);

  if (cart[pastry]) cart[pastry] += qty;
  else cart[pastry] = qty;

  updateCartDisplay();
  modal.classList.add('hidden');
  alert(`Added ${qty} x ${pastry} to your cart!`);
});

// ====== Display / Update Cart ======
function updateCartDisplay() {
  cartEl.innerHTML = '';
  let total = 0;
  for (let item in cart) {
    const itemTotal = cart[item] * 500;
    total += itemTotal;

    const p = document.createElement('p');
    p.textContent = `${item} x ${cart[item]} = ₦${itemTotal}`;

    // Optional: add remove button for each item
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'ml-2 text-red-500 hover:text-red-700';
    removeBtn.addEventListener('click', () => {
      delete cart[item];
      updateCartDisplay();
    });

    p.appendChild(removeBtn);
    cartEl.appendChild(p);
  }
  const totalP = document.createElement('p');
  totalP.className = 'font-bold mt-2';
  totalP.textContent = `Total: ₦${total}`;
  cartEl.appendChild(totalP);
}

// ====== Clear Entire Cart ======
document.getElementById('clearCart')?.addEventListener('click', () => {
  cart = {};
  updateCartDisplay();
});

// ====== Smooth Scroll for Navbar Links ======
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ====== Optional: Highlight Menu Items on Hover ======
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('scale-105'));
  card.addEventListener('mouseleave', () => card.classList.remove('scale-105'));
});
