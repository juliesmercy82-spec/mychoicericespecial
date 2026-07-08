document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('order-form');
  const packageSelect = document.getElementById('package');
  const quantityInput = document.getElementById('quantity');
  const summary = document.getElementById('summary');

  const updateSummary = () => {
    if (!summary) return;
    const selectedPackage = packageSelect?.value || 'Family Pack';
    const quantity = quantityInput?.value || '1';
    summary.innerHTML = `
      <h3>Order Summary</h3>
      <p>Package: ${selectedPackage}</p>
      <p>Quantity: ${quantity}</p>
    `;
  };

  packageSelect?.addEventListener('change', updateSummary);
  quantityInput?.addEventListener('input', updateSummary);

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name')?.value?.trim() || 'Customer';
    const phone = document.getElementById('phone')?.value?.trim() || 'Not provided';
    const location = document.getElementById('location')?.value?.trim() || 'Not provided';
    const packageName = packageSelect?.value || 'Family Pack';
    const quantity = quantityInput?.value || '1';
    const note = document.getElementById('note')?.value?.trim() || 'No additional note';

    const message = `Hello MY CHOICE RICE. I would like to place an order.\n\nName: ${name}\nPhone: ${phone}\nLocation: ${location}\nPackage: ${packageName}\nQuantity: ${quantity}\nNotes: ${note}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/2349121695810?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });

  updateSummary();
});
