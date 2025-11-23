const productList = document.getElementById('product-list');
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

const defaultProducts = [
  'Plate', 'Bucket', 'Basket', 'Plastic Spoon', 'Broom', 'Different Kinds of Cups'
];

function renderProducts(items) {
  productList.innerHTML = items.map(item => `<li>${item}</li>`).join('');
}

// Try to fetch from backend first, fallback to default
fetch('/products')
  .then(res => res.ok ? res.json() : defaultProducts)
  .then(data => renderProducts(data))
  .catch(() => renderProducts(defaultProducts));

// Handle contact form submit
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  status.textContent = 'Sending...';
  try {
    const res = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      status.textContent = 'Message sent — thank you!';
      form.reset();
    } else {
      status.textContent = 'Failed to send — please try WhatsApp.';
    }
  } catch (err) {
    status.textContent = 'Failed to send — check connection.';
  }
});
