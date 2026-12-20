// Shared site scripts. The quote form is submitted securely by FormSubmit,
// so no WhatsApp links or client-side email credentials are required.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
});
