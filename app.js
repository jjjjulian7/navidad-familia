// ================================================================
// EDITA SOLO ESTO: Tu número de WhatsApp (sin +, con 569...)
// y las fotos que guardes dentro de la carpeta ./fotos/
// ================================================================
const WHATSAPP_NUMBER = '56900000000';

const PHOTOS = [
  { src: './fotos/web/foto-01.webp', emoji: '❤️', bg: 'linear-gradient(145deg, #D9467A, #F472B6)' },
  { src: './fotos/web/foto-02.webp', emoji: '✨', bg: 'linear-gradient(145deg, #9D174D, #EC4899)' },
  { src: './fotos/web/foto-03.webp', emoji: '🎄', bg: 'linear-gradient(145deg, #BE185D, #F9A8D4)' },
  { src: './fotos/web/foto-04.webp', emoji: '🌟', bg: 'linear-gradient(145deg, #8F1D2C, #E11D48)' },
  { src: './fotos/web/foto-05.webp', emoji: '❤️', bg: 'linear-gradient(145deg, #C0266A, #F472B6)' },
  { src: './fotos/web/foto-06.webp', emoji: '✨', bg: 'linear-gradient(145deg, #B87B1E, #F472B6)' },
  { src: './fotos/web/foto-07.webp', emoji: '🎄', bg: 'linear-gradient(145deg, #D9467A, #F472B6)' },
  { src: './fotos/web/foto-08.webp', emoji: '🌟', bg: 'linear-gradient(145deg, #9D174D, #EC4899)' },
  { src: './fotos/web/foto-09.webp', emoji: '❤️', bg: 'linear-gradient(145deg, #BE185D, #F9A8D4)' },
  { src: './fotos/web/foto-10.webp', emoji: '✨', bg: 'linear-gradient(145deg, #8F1D2C, #E11D48)' },
  { src: './fotos/web/foto-11.webp', emoji: '🎄', bg: 'linear-gradient(145deg, #C0266A, #F472B6)' },
  { src: './fotos/web/foto-12.webp', emoji: '🌟', bg: 'linear-gradient(145deg, #B87B1E, #F472B6)' },
  { src: './fotos/web/foto-13.webp', emoji: '❤️', bg: 'linear-gradient(145deg, #D9467A, #F472B6)' },
  { src: './fotos/web/foto-14.webp', emoji: '✨', bg: 'linear-gradient(145deg, #9D174D, #EC4899)' },
  { src: './fotos/web/foto-15.webp', emoji: '🎄', bg: 'linear-gradient(145deg, #BE185D, #F9A8D4)' },
  { src: './fotos/web/foto-16.webp', emoji: '🌟', bg: 'linear-gradient(145deg, #8F1D2C, #E11D48)' }
];

const OPTION_LABELS = {
  tatuaje: 'Tatuaje en el hombro',
  cejas: 'Cejas microblading',
  otro: 'Otro gustito (comida rica, peluquería o uñas)'
};

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----------------------------------------------------------------
// Nieve suave cayendo + confeti festivo en canvas (ultra liviano)
// ----------------------------------------------------------------
const canvas = $('fx-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let snowflakes = [];
let rafId = 0;

function initSnow() {
  if (reducedMotion) return;
  const count = window.innerWidth < 640 ? 34 : 52;
  snowflakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.6 + Math.random() * 3.1,
    vy: 0.45 + Math.random() * 0.95,
    swayAmp: 0.35 + Math.random() * 0.75,
    swayFreq: 0.008 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.5,
    gold: Math.random() < 0.22
  }));
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initSnow();
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnConfetti(count = 75) {
  if (reducedMotion) return;
  const colors = ['#FCE8A6', '#E0AA3E', '#D93B4E', '#F472B6', '#FFFFFF'];
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.42;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[i % colors.length],
      life: 90 + Math.random() * 45
    });
  }
  if (!rafId) animateFx();
}

function animateFx() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Nieve continua suave
  for (let i = 0; i < snowflakes.length; i++) {
    const f = snowflakes[i];
    f.phase += f.swayFreq;
    f.y += f.vy;
    f.x += Math.sin(f.phase) * f.swayAmp;
    if (f.y > canvas.height + 8) {
      f.y = -8;
      f.x = Math.random() * canvas.width;
    }
    if (f.x > canvas.width + 8) f.x = -8;
    if (f.x < -8) f.x = canvas.width + 8;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = f.gold
      ? `rgba(249, 227, 161, ${f.alpha})`
      : `rgba(255, 255, 255, ${f.alpha})`;
    ctx.fill();
  }

  // Confeti festivo
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.16;
    p.rot += p.vrot;
    p.life -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  });

  if (snowflakes.length > 0 || particles.length > 0) {
    rafId = requestAnimationFrame(animateFx);
  } else {
    rafId = 0;
  }
}

if (!reducedMotion) animateFx();

// ----------------------------------------------------------------
// Abrir el regalo
// ----------------------------------------------------------------
$('open-gift-btn').addEventListener('click', () => {
  const intro = $('intro-screen');
  intro.classList.add('is-opening');
  spawnConfetti(90);
  setTimeout(() => {
    intro.hidden = true;
    $('main-content').hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    observeReveals();
  }, 420);
});

// ----------------------------------------------------------------
// Carrusel 3D Coverflow interactivo + lightbox (sin frases)
// ----------------------------------------------------------------
let cfPos = 0;
let cfIndex = 0;
let cfSlides = [];
let cfDots = [];
let cfPrevOffsets = [];
const cfHasPhoto = PHOTOS.map(() => true);

function mod(n, m) {
  return ((n % m) + m) % m;
}

function circularOffset(idx, currentPos, total) {
  let diff = mod(idx - currentPos, total);
  if (diff > total / 2) diff -= total;
  return diff;
}

function updateCoverflow(immediate = false) {
  const total = PHOTOS.length;
  const stepX = Math.min(window.innerWidth * 0.34, 146);
  cfIndex = mod(Math.round(cfPos), total);

  cfSlides.forEach((slide, idx) => {
    const off = circularOffset(idx, cfPos, total);
    const prevOff = cfPrevOffsets[idx];
    const wrapped = prevOff !== undefined && Math.abs(off - prevOff) > total / 2 - 0.5;
    cfPrevOffsets[idx] = off;

    const abs = Math.abs(off);
    const tx = off * stepX;
    const tz = -abs * 115;
    const ry = Math.max(-46, Math.min(46, -off * 30));
    const sc = Math.max(0.64, 1 - abs * 0.16);
    const op = abs > 2.15 ? 0 : Math.max(0.32, 1 - abs * 0.3);

    const applyTransform = () => {
      slide.style.transform = `translate3d(calc(-50% + ${tx}px), -50%, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
      slide.style.opacity = String(op);
      slide.style.zIndex = String(20 - Math.round(abs * 5));
      slide.classList.toggle('is-center', abs < 0.35);
      slide.style.pointerEvents = abs > 2.1 ? 'none' : 'auto';
    };

    if (immediate || wrapped) {
      const prevTrans = slide.style.transition;
      slide.style.transition = 'none';
      applyTransform();
      void slide.offsetWidth;
      slide.style.transition = prevTrans;
    } else {
      applyTransform();
    }
  });

  cfDots.forEach((dot, idx) => {
    const active = idx === cfIndex;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

function goCoverflowBy(delta) {
  cfPos = Math.round(cfPos) + delta;
  updateCoverflow(false);
}

function goCoverflowTo(targetIdx) {
  const diff = circularOffset(targetIdx, Math.round(cfPos), PHOTOS.length);
  cfPos = Math.round(cfPos) + diff;
  updateCoverflow(false);
}

function renderCoverflow() {
  const stage = $('coverflow-stage');
  const dotsWrap = $('cf-dots');
  if (!stage || !dotsWrap) return;
  stage.replaceChildren();
  dotsWrap.replaceChildren();
  cfSlides = [];
  cfDots = [];

  PHOTOS.forEach((photo, idx) => {
    const slide = document.createElement('button');
    slide.type = 'button';
    slide.className = 'cf-slide';
    slide.style.background = photo.bg;
    slide.setAttribute('aria-label', `Foto ${idx + 1}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = `Foto ${idx + 1}`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = () => {
      cfHasPhoto[idx] = false;
      slide.replaceChildren();
      const em = document.createElement('span');
      em.className = 'cf-slide__emoji';
      em.textContent = photo.emoji;
      const hint = document.createElement('span');
      hint.className = 'cf-slide__hint';
      hint.textContent = photo.src.replace('./fotos/', '');
      slide.append(em, hint);
    };
    slide.appendChild(img);

    slide.addEventListener('click', () => {
      if (stage.dataset.justDragged === '1') return;
      if (idx === cfIndex) {
        openPhotoDialog(photo, cfHasPhoto[idx]);
      } else {
        goCoverflowTo(idx);
      }
    });

    stage.appendChild(slide);
    cfSlides.push(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'cf-dot';
    dot.setAttribute('aria-label', `Ir a foto ${idx + 1}`);
    dot.addEventListener('click', () => goCoverflowTo(idx));
    dotsWrap.appendChild(dot);
    cfDots.push(dot);
  });

  // Gestos táctiles y arrastre libre multi-foto con inercia
  let dragging = false;
  let startX = 0;
  let dragStartPos = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    dragStartPos = cfPos;
    stage.dataset.justDragged = '0';
    cfSlides.forEach((s) => s.classList.add('is-dragging'));
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastTime);
    const dxStep = e.clientX - lastX;
    velocity = velocity * 0.5 + (dxStep / dt) * 0.5;
    lastX = e.clientX;
    lastTime = now;

    const totalDx = e.clientX - startX;
    if (Math.abs(totalDx) > 10) stage.dataset.justDragged = '1';
    const pxPerSlide = Math.min(window.innerWidth * 0.38, 155);
    cfPos = dragStartPos - totalDx / pxPerSlide;
    updateCoverflow(true);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    cfSlides.forEach((s) => s.classList.remove('is-dragging'));
    // Inercia: un deslizamiento rápido avanza varias fotos de corrido
    const momentumSlides = Math.max(-3, Math.min(3, -velocity * 1.45));
    cfPos = Math.round(cfPos + momentumSlides);
    updateCoverflow(false);
    window.setTimeout(() => { stage.dataset.justDragged = '0'; }, 60);
  };

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', endDrag);

  $('cf-prev')?.addEventListener('click', () => goCoverflowBy(-1));
  $('cf-next')?.addEventListener('click', () => goCoverflowBy(1));
  window.addEventListener('keydown', (e) => {
    if ($('main-content').hidden || $('photo-dialog').open) return;
    if (e.key === 'ArrowLeft') goCoverflowBy(-1);
    if (e.key === 'ArrowRight') goCoverflowBy(1);
  });
  window.addEventListener('resize', () => updateCoverflow(true));

  updateCoverflow(true);
}

function openPhotoDialog(photo, hasRealPhoto) {
  const media = $('photo-dialog-media');
  media.replaceChildren();
  media.style.background = photo.bg;
  if (hasRealPhoto) {
    const big = document.createElement('img');
    big.src = photo.src;
    big.alt = 'Foto familiar';
    media.appendChild(big);
  } else {
    const em = document.createElement('span');
    em.style.fontSize = '3.5rem';
    em.textContent = photo.emoji;
    const tx = document.createElement('span');
    tx.style.marginTop = '8px';
    tx.style.fontSize = '0.9rem';
    tx.textContent = `Reemplaza ${photo.src.replace('./', '')}`;
    media.append(em, tx);
  }
  $('photo-dialog').showModal();
}

$('photo-close-btn').addEventListener('click', () => $('photo-dialog').close());
$('photo-dialog').addEventListener('click', (e) => {
  if (e.target === $('photo-dialog')) $('photo-dialog').close();
});

// ----------------------------------------------------------------
// Zona secreta de Mamá + papelito dorado en la esquina
// ----------------------------------------------------------------
const momSecretBtn = $('mom-secret-btn');
const momPeekHint = $('mom-peek-hint');
const goldenPeekTab = $('golden-peek-tab');
const cuponSection = $('cupon');

momSecretBtn?.addEventListener('click', () => {
  momSecretBtn.textContent = '¡Confirmado, eres tú! ✨';
  momSecretBtn.disabled = true;
  if (momPeekHint) momPeekHint.hidden = false;
  if (goldenPeekTab) {
    goldenPeekTab.hidden = false;
    requestAnimationFrame(() => {
      goldenPeekTab.classList.add('is-peeking');
    });
  }
  spawnConfetti(45);
});

goldenPeekTab?.addEventListener('click', () => {
  goldenPeekTab.classList.remove('is-peeking');
  goldenPeekTab.hidden = true;
  if (cuponSection) {
    cuponSection.hidden = false;
    spawnConfetti(95);
    cuponSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
});

// ----------------------------------------------------------------
// Cupón dorado interactivo
// ----------------------------------------------------------------
const REDEEM_STORAGE_KEY = 'navidad_mama_cupon_v1';
let selectedOption = '';
let redeemedOption = '';
let teaseCount = 0;
const optionCards = Array.from(document.querySelectorAll('.option-card'));
const redeemBtn = $('redeem-btn');

const TEASE_MESSAGES = [
  (lbl) => `🤨 ¿Qué estás haciendo? ¡Ya elegiste «${lbl}»! Sin arrepentimientos ni devoluciones 😂`,
  () => '🚨 Bóveda sellada. No te hagas la loca, ¡ya lo canjeaste! Muéstrale la pantalla a tu hijo.',
  () => '🔒 Sistema anti-mamás indecisas activado. ¡Ya elegiste tu regalo, Feliz Navidad! ❤️'
];

function triggerTease() {
  const tease = $('vault-tease');
  const box = $('vault-box');
  if (!tease || !redeemedOption) return;
  const lbl = OPTION_LABELS[redeemedOption] || 'tu regalo';
  const fn = TEASE_MESSAGES[Math.min(teaseCount, TEASE_MESSAGES.length - 1)];
  teaseCount += 1;
  tease.textContent = fn(lbl);
  tease.hidden = false;
  box.classList.remove('is-shaking');
  void box.offsetWidth;
  box.classList.add('is-shaking');
}

function lockCouponUI(optKey) {
  redeemedOption = optKey;
  selectedOption = optKey;
  const lbl = OPTION_LABELS[optKey] || '';
  optionCards.forEach((c) => {
    const on = c.dataset.option === optKey;
    c.classList.toggle('is-selected', on);
    c.setAttribute('aria-checked', String(on));
  });
  redeemBtn.disabled = false;
  redeemBtn.textContent = `🔒 Ya canjeaste: ${lbl}`;
}

optionCards.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (redeemedOption) {
      triggerTease();
      $('vault-stage')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      return;
    }
    selectedOption = btn.dataset.option;
    optionCards.forEach((c) => {
      const on = c === btn;
      c.classList.toggle('is-selected', on);
      c.setAttribute('aria-checked', String(on));
    });
    redeemBtn.disabled = false;
    redeemBtn.textContent = `Abrir bóveda: ${OPTION_LABELS[selectedOption]}`;
  });
});

let vaultTimers = [];
function clearVaultTimers() {
  vaultTimers.forEach((t) => clearTimeout(t));
  vaultTimers = [];
}

redeemBtn.addEventListener('click', () => {
  if (!selectedOption) return;
  if (redeemedOption) {
    triggerTease();
    $('vault-stage')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    return;
  }

  const label = OPTION_LABELS[selectedOption];
  const stage = $('vault-stage');
  const box = $('vault-box');
  const statusTxt = $('vault-status-txt');
  const countdownEl = $('vault-countdown');
  const changeBtn = $('change-choice-btn');
  const teaseEl = $('vault-tease');

  clearVaultTimers();
  $('redeem-title').textContent = `«${label}»`;
  if (teaseEl) teaseEl.hidden = true;

  box.classList.remove('is-spinning', 'is-unlocked', 'is-open', 'is-shaking');
  if (statusTxt) statusTxt.textContent = 'PREPARANDO BÓVEDA...';
  if (changeBtn) changeBtn.hidden = true;
  if (countdownEl) {
    countdownEl.textContent = '3';
    countdownEl.hidden = false;
  }
  stage.hidden = false;
  void box.offsetWidth;

  stage.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });

  const finishUnlock = () => {
    try { localStorage.setItem(REDEEM_STORAGE_KEY, selectedOption); } catch { /* ignore */ }
    lockCouponUI(selectedOption);
    if (countdownEl) countdownEl.hidden = true;
    box.classList.add('is-unlocked', 'is-open');
    spawnConfetti(125);
    if (changeBtn) changeBtn.hidden = false;
  };

  if (reducedMotion) {
    finishUnlock();
    return;
  }

  // Cuenta regresiva de 10 segundos con suspenso y humor
  const COUNTDOWN_STATUS = {
    10: 'INICIANDO BÓVEDA DE ALTA SEGURIDAD...',
    9: 'INICIANDO BÓVEDA DE ALTA SEGURIDAD...',
    8: 'VERIFICANDO QUE ERES LA MAMÁ...',
    7: 'VERIFICANDO QUE ERES LA MAMÁ...',
    6: 'REVISANDO SI TE PORTASTE BIEN...',
    5: 'REVISANDO SI TE PORTASTE BIEN...',
    4: 'SIN ARREPENTIMIENTOS...',
    3: 'SELLANDO TU REGALO...',
    2: 'YA CASI SALE...',
    1: '¡PREPÁRATE!'
  };

  box.classList.add('is-spinning');
  if (countdownEl) countdownEl.textContent = '10';
  if (statusTxt) statusTxt.textContent = COUNTDOWN_STATUS[10];

  for (let sec = 9; sec >= 1; sec -= 1) {
    const delay = (10 - sec) * 1000;
    vaultTimers.push(setTimeout(() => {
      if (countdownEl) countdownEl.textContent = String(sec);
      if (statusTxt) statusTxt.textContent = COUNTDOWN_STATUS[sec];
      if (sec === 6 || sec === 3 || sec === 1) {
        box.classList.remove('is-shaking');
        void box.offsetWidth;
        box.classList.add('is-shaking');
      }
      if (sec === 5) {
        box.classList.remove('is-spinning');
        void box.offsetWidth;
        box.classList.add('is-spinning');
      }
    }, delay));
  }

  vaultTimers.push(setTimeout(() => {
    box.classList.add('is-unlocked');
    if (countdownEl) countdownEl.textContent = '✓';
    if (statusTxt) statusTxt.textContent = '¡DESBLOQUEADA!';
  }, 10000));

  vaultTimers.push(setTimeout(finishUnlock, 10550));
});

$('change-choice-btn').addEventListener('click', () => {
  triggerTease();
});

// Si ya lo había canjeado antes en el mismo celular, aparece la bóveda ya abierta y sellada
try {
  const saved = localStorage.getItem(REDEEM_STORAGE_KEY);
  if (saved && OPTION_LABELS[saved]) {
    lockCouponUI(saved);
    $('redeem-title').textContent = `«${OPTION_LABELS[saved]}»`;
    $('vault-stage').hidden = false;
    $('vault-box').classList.add('is-unlocked', 'is-open');
    $('change-choice-btn').hidden = false;
  }
} catch { /* ignore */ }

// ----------------------------------------------------------------
// Animaciones de entrada al hacer scroll
// ----------------------------------------------------------------
function observeReveals() {
  const els = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  els.forEach((el) => io.observe(el));
}

renderCoverflow();
