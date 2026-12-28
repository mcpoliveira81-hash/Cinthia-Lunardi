/* =========================================================
   CÍNTHIA LUNARDI — Lentes e Facetas em Resina
   Projeto demonstrativo · KHORA LAB
   --------------------------------------------------------
   PREENCHER APÓS A CONVERSA COM A CLIENTE.
   Campos vazios ficam ocultos na página automaticamente.
   ========================================================= */
const dados = {
  whatsapp: '5555996181365',  // +55 55 99618-1365 (só números, com DDI e DDD)
  cro: '',        // ex.: 'CRO-RS 00000'
  horarios: '',   // ex.: 'Segunda a sexta, das 8h às 18h'
  instagram: 'https://www.instagram.com/cinthialunardi/'
};

/* ---------------------------------------------------------
   1 · estado inicial
   --------------------------------------------------------- */
document.documentElement.classList.add('js');
document.getElementById('ano').textContent = new Date().getFullYear();

const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------------------------------------------------------
   2 · dados do cliente
   --------------------------------------------------------- */
document.querySelectorAll('[data-dado]').forEach(el => {
  const valor = dados[el.dataset.dado];
  if (!valor) { el.classList.add('is-oculto'); return; }
  const alvo = el.querySelector('[data-dado-valor]');
  if (alvo) alvo.textContent = valor;
});

const msg = encodeURIComponent('Olá, Cínthia! Vim pelo site e gostaria de solicitar uma avaliação.');
const linkWhats = dados.whatsapp
  ? `https://wa.me/${dados.whatsapp.replace(/\D/g, '')}?text=${msg}`
  : null;

document.querySelectorAll('[data-whatsapp]').forEach(a => {
  if (linkWhats) { a.href = linkWhats; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  else { a.setAttribute('title', 'Informe o número de WhatsApp em script.js'); }
});
if (!linkWhats) {
  const pendente = document.querySelector('[data-pendente-whatsapp]');
  if (pendente) pendente.hidden = false;
}

/* ---------------------------------------------------------
   3 · header + menu mobile
   --------------------------------------------------------- */
const cabecalho = document.getElementById('cabecalho');
const abrir = document.querySelector('.abrir');
const menuMobile = document.getElementById('menu-mobile');

const aoRolar = () => cabecalho.classList.toggle('is-rolado', window.scrollY > 40);
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });

function alternarMenu(forcar) {
  const aberto = forcar !== undefined ? forcar : abrir.getAttribute('aria-expanded') !== 'true';
  abrir.setAttribute('aria-expanded', String(aberto));
  abrir.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  if (aberto) {
    menuMobile.hidden = false;
    requestAnimationFrame(() => menuMobile.classList.add('is-aberto'));
    document.body.style.overflow = 'hidden';
  } else {
    menuMobile.classList.remove('is-aberto');
    document.body.style.overflow = '';
    setTimeout(() => { menuMobile.hidden = true; }, 450);
  }
}
abrir.addEventListener('click', () => alternarMenu());
menuMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => alternarMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && abrir.getAttribute('aria-expanded') === 'true') alternarMenu(false);
});

/* ---------------------------------------------------------
   4 · revelação no scroll + link ativo do menu
   --------------------------------------------------------- */
const revelar = new IntersectionObserver((entradas) => {
  entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visivel'); revelar.unobserve(e.target); }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => revelar.observe(el));

const secoes = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav__link')];
const ativo = new IntersectionObserver((entradas) => {
  entradas.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-ativo', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach(s => ativo.observe(s));

/* ---------------------------------------------------------
   5 · efeito marcante: luz que acompanha o mouse no hero
   --------------------------------------------------------- */
const hero = document.querySelector('.hero');
if (hero && temMouse && !reduzMovimento) {
  let px = 72, py = 26, alvoX = 72, alvoY = 26, vivo = false;

  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    alvoX = ((e.clientX - r.left) / r.width) * 100;
    alvoY = ((e.clientY - r.top) / r.height) * 100;
    if (!vivo) { vivo = true; hero.classList.add('is-lit'); anima(); }
  });
  hero.addEventListener('pointerleave', () => hero.classList.remove('is-lit'));

  function anima() {
    px += (alvoX - px) * 0.09;
    py += (alvoY - py) * 0.09;
    hero.style.setProperty('--mx', px.toFixed(2) + '%');
    hero.style.setProperty('--my', py.toFixed(2) + '%');
    requestAnimationFrame(anima);
  }
}

/* ---------------------------------------------------------
   6 · prévia do bento seguindo o cursor
   --------------------------------------------------------- */
const preview = document.querySelector('.bento__preview');
const previewImg = preview ? preview.querySelector('img') : null;
if (preview && temMouse && !reduzMovimento) {
  let vx = 0, vy = 0, tx = 0, ty = 0, rodando = false;

  const mover = e => { tx = e.clientX + 150; ty = e.clientY; if (!rodando) { rodando = true; seguir(); } };
  function seguir() {
    vx += (tx - vx) * 0.14;
    vy += (ty - vy) * 0.14;
    preview.style.transform = `translate3d(${vx}px, ${vy}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(seguir);
  }

  document.querySelectorAll('.card[data-preview]').forEach(card => {
    card.addEventListener('pointerenter', e => {
      previewImg.src = card.dataset.preview;
      tx = vx = e.clientX + 150; ty = vy = e.clientY;
      preview.classList.add('is-ligado');
    });
    card.addEventListener('pointermove', mover);
    card.addEventListener('pointerleave', () => preview.classList.remove('is-ligado'));
  });
}

/* ---------------------------------------------------------
   7 · como funciona: etapas avançam no scroll
   --------------------------------------------------------- */
const etapas = document.querySelector('.etapas');
const blocos = [...document.querySelectorAll('.etapa')];
const marcas = [...document.querySelectorAll('.etapas__marcas li')];
const barra = document.querySelector('.etapas__barra');
const fixo = window.matchMedia('(min-width: 960px)');

function atualizaEtapas() {
  if (!etapas || !fixo.matches || reduzMovimento) return;
  const topo = etapas.getBoundingClientRect();
  const percurso = etapas.offsetHeight - window.innerHeight;
  const p = Math.min(1, Math.max(0, -topo.top / percurso));
  const i = Math.min(blocos.length - 1, Math.floor(p * blocos.length));
  blocos.forEach((b, n) => b.classList.toggle('is-ativo', n === i));
  marcas.forEach((m, n) => m.classList.toggle('is-ativo', n === i));
  if (barra) barra.style.setProperty('--progresso', ((i + 1) / blocos.length * 100) + '%');
}
if (etapas) {
  atualizaEtapas();
  window.addEventListener('scroll', atualizaEtapas, { passive: true });
  window.addEventListener('resize', atualizaEtapas);
}

/* ---------------------------------------------------------
   8 · dúvidas
   --------------------------------------------------------- */
document.querySelectorAll('.item__gatilho').forEach(gatilho => {
  gatilho.addEventListener('click', () => {
    const item = gatilho.closest('.item');
    const aberto = gatilho.getAttribute('aria-expanded') === 'true';
    gatilho.setAttribute('aria-expanded', String(!aberto));
    item.classList.toggle('is-aberto', !aberto);
  });
});

/* ---------------------------------------------------------
   9 · mapa: se o embed não carregar, fica o painel com endereço
   --------------------------------------------------------- */
const mapa = document.querySelector('.contato__mapa');
if (mapa) {
  const quadro = mapa.querySelector('iframe');
  let carregado = false;

  quadro.addEventListener('load', () => {
    try { quadro.contentDocument; }        // cross-origin = mapa aberto de verdade
    catch { carregado = true; mapa.classList.remove('mapa-erro'); }
  });

  setTimeout(() => { if (!carregado) mapa.classList.add('mapa-erro'); }, 5000);
}
