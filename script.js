// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Products
const products = [
  { name: 'Camarão', note: 'Selvagem, graúdo', img: 'assets/p-camarao.png', shape: 'blob-1', tilt: -3 },
  { name: 'Atum', note: 'Sashimi grade', img: 'assets/p-atum.png', shape: 'blob-2', tilt: 2 },
  { name: 'Polvo', note: 'Pesca artesanal', img: 'assets/p-polvo.png', shape: 'blob-3', tilt: -2 },
  { name: 'Salmão', note: 'Filé premium', img: 'assets/p-salmao.png', shape: 'blob-4', tilt: 3 },
  { name: 'Ostras', note: 'Cultivo nordestino', img: 'assets/p-ostras.png', shape: 'blob-1', tilt: -4 },
  { name: 'Caranguejo', note: 'Direto do mar', img: 'assets/p-caranguejo.png', shape: 'blob-2', tilt: 4 },
];

const grid = document.querySelector('.products-grid');
grid.innerHTML = products.map(p => `
  <article class="product ${p.shape} reveal" style="--tilt:${p.tilt}deg">
    <img src="${p.img}" alt="${p.name}" loading="lazy" />
    <div class="product-body">
      <div class="product-note">${p.note}</div>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-cta">
        <span class="price">Sob consulta</span>
        <span class="product-arrow">→</span>
      </div>
    </div>
  </article>
`).join('');

// Features
const features = [
  { t: 'Pesca diária', d: 'Chegamos cedo no porto' },
  { t: 'Sem intermediários', d: 'Do pescador pra você' },
  { t: 'Embalagem a vácuo', d: 'Frescor por mais tempo' },
  { t: 'Entrega refrigerada', d: 'Cadeia do frio garantida' },
];
document.querySelector('.features').innerHTML = features.map(f => `
  <div class="feature glass">
    <div class="feature-t">${f.t}</div>
    <div class="feature-d">${f.d}</div>
  </div>
`).join('');

// Steps
const steps = [
  { n: '01', t: 'Chega do barco', d: 'Conferência sensorial no porto, ainda escuro.' },
  { n: '02', t: 'Limpeza e seleção', d: 'Apenas o que passa no nosso padrão entra na vitrine.' },
  { n: '03', t: 'Embalagem', d: 'Resfriado, etiquetado, com data e horário.' },
  { n: '04', t: 'Na sua mesa', d: 'Entregamos no mesmo dia em Recife e região.' },
];
document.querySelector('.steps-grid').innerHTML = steps.map(s => `
  <div class="step glass-deep reveal">
    <div class="step-num">${s.n}</div>
    <div class="step-t">${s.t}</div>
    <div class="step-d">${s.d}</div>
  </div>
`).join('');

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Parallax
const parallaxItems = document.querySelectorAll('[data-parallax]');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxItems.forEach(el => {
    const speed = parseFloat(el.dataset.parallax);
    el.style.transform = (el.classList.contains('hero-fish'))
      ? `translate(-50%, calc(-50% + ${y * speed}px)) rotate(${y * 0.04}deg)`
      : `translateY(${y * speed}px)`;
  });
}, { passive: true });
