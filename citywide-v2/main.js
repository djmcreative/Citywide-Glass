function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}

function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  const form = document.getElementById('quoteForm');
  form.style.opacity = '0.5';
  setTimeout(() => {
    form.style.opacity = '1';
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 600);
}
