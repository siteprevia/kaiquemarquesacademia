const WHATSAPP_NUMBER = '5564993116576';
const form = document.querySelector('#booking-form');
const dateInput = form.elements.day;
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;
document.querySelector('#year').textContent = new Date().getFullYear();
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const [year, month, day] = data.get('day').split('-');
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  const formattedDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' }).format(date);
  const message = `Olá! Meu nome é ${data.get('name')}. Tenho interesse em: ${data.get('goal')}. Prefiro ${data.get('time').toLowerCase()} de ${formattedDate}. Podemos combinar?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.feature, .intro-grid, .experience-panel, .booking-grid, .location-card').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
