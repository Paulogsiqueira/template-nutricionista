// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Carrossel de receitas
const track = document.getElementById('recipeTrack');
if (track) {
  const step = () => 320;
  document.getElementById('recPrev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.getElementById('recNext')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}
