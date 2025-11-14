const elements = document.querySelectorAll('.fade-in, .slide-up');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
});

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Pesan berhasil dikirim!');
    form.reset();
  });
}
