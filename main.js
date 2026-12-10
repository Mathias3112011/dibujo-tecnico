/* ==========================================================================
   Dibujo Técnico — Lógica interactiva global y por página
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initHomeWidgets();
  initGallery();
  initHistoryTabs();
  initApplicationsTabs();
});

/* --------------------------------------------------------------------------
   1. Modo Papel Técnico / Modo Blueprint
   -------------------------------------------------------------------------- */
function initTheme() {
  const saved = localStorage.getItem('dt-theme') || 'paper';
  applyTheme(saved);

  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'blueprint' ? 'blueprint' : 'paper';
    const next = current === 'blueprint' ? 'paper' : 'blueprint';
    applyTheme(next);
    localStorage.setItem('dt-theme', next);
  });
}

function applyTheme(theme) {
  const btn = document.getElementById('themeToggle');
  if (theme === 'blueprint') {
    document.documentElement.setAttribute('data-theme', 'blueprint');
    if (btn) {
      btn.querySelector('.theme-label').textContent = 'Papel';
      btn.setAttribute('aria-label', 'Cambiar a modo Papel Técnico');
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (btn) {
      btn.querySelector('.theme-label').textContent = 'Blueprint';
      btn.setAttribute('aria-label', 'Cambiar a modo Blueprint');
    }
  }
}

/* --------------------------------------------------------------------------
   2. Menú móvil
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   3. Home: Explorador DIN A0-A4 y Calculadora de Escalas
   -------------------------------------------------------------------------- */
function initHomeWidgets() {
  const dinButtons = document.querySelectorAll('[data-din]');
  const dinTitle = document.getElementById('dinTitle');
  const dinDims = document.getElementById('dinDims');
  const dinUse = document.getElementById('dinUse');
  const dinRects = document.querySelectorAll('[data-din-rect]');

  const dinData = {
    A0: { title: 'Formato A0', dims: '841 × 1189 mm (1 m²)', use: 'Planos generales de arquitectura, ingeniería civil y urbanismo.' },
    A1: { title: 'Formato A1', dims: '594 × 841 mm (0.5 m²)', use: 'Planos de planta, alzados constructivos y conjuntos mecánicos.' },
    A2: { title: 'Formato A2', dims: '420 × 594 mm (0.25 m²)', use: 'Láminas académicas avanzadas, subconjuntos e instalaciones.' },
    A3: { title: 'Formato A3', dims: '297 × 420 mm (0.125 m²)', use: 'Piezas mecánicas, detalles constructivos y entregas de taller.' },
    A4: { title: 'Formato A4', dims: '210 × 297 mm (0.0625 m²)', use: 'Despieces unitarios, esquemas eléctricos y memorias técnicas.' }
  };

  if (dinButtons.length && dinTitle) {
    dinButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-din');
        dinButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const info = dinData[key];
        if (info) {
          dinTitle.textContent = info.title;
          dinDims.textContent = info.dims;
          dinUse.textContent = info.use;
        }

        dinRects.forEach((rect) => {
          const isMatch = rect.getAttribute('data-din-rect') === key;
          rect.setAttribute('fill', isMatch ? 'var(--accent-soft)' : 'transparent');
          rect.setAttribute('stroke', isMatch ? 'var(--accent)' : 'var(--svg-muted)');
          rect.setAttribute('stroke-width', isMatch ? '2.2' : '1');
        });
      });
    });
  }

  // Calculadora de escalas
  const realInput = document.getElementById('realMeasure');
  const scaleSelect = document.getElementById('scaleSelect');
  const unitSelect = document.getElementById('unitSelect');
  const scaleOutput = document.getElementById('scaleResult');

  function updateScaleCalc() {
    if (!realInput || !scaleSelect || !scaleOutput) return;
    const realVal = parseFloat(realInput.value);
    const [num, den] = scaleSelect.value.split(':').map(Number);
    const unit = unitSelect ? unitSelect.value : 'mm';

    if (isNaN(realVal) || realVal <= 0 || !num || !den) {
      scaleOutput.textContent = 'Introduce una medida real mayor que 0.';
      return;
    }

    const factor = num / den;
    const drawn = realVal * factor;
    const tipo = factor === 1 ? 'Escala natural' : factor < 1 ? 'Escala de reducción' : 'Escala de ampliación';
    const formatted = Number.isInteger(drawn) ? drawn : drawn.toFixed(2);
    scaleOutput.textContent = `Medida en el plano: ${formatted} ${unit} (${tipo})`;
  }

  if (realInput && scaleSelect) {
    realInput.addEventListener('input', updateScaleCalc);
    scaleSelect.addEventListener('change', updateScaleCalc);
    if (unitSelect) unitSelect.addEventListener('change', updateScaleCalc);
    updateScaleCalc();
  }
}

/* --------------------------------------------------------------------------
   4. Galería: Filtros y Modal Lightbox
   -------------------------------------------------------------------------- */
function initGallery() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const plates = document.querySelectorAll('.plate-card');
  const countEl = document.getElementById('galleryCount');

  if (filterBtns.length && plates.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        let visible = 0;
        plates.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = filter === 'todos' || cat === filter;
          card.style.display = show ? 'flex' : 'none';
          if (show) visible++;
        });

        if (countEl) {
          countEl.textContent = `Mostrando ${visible} de ${plates.length} láminas`;
        }
      });
    });
  }

  // Modal Lightbox
  const modal = document.getElementById('plateModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalSystem = document.getElementById('modalSystem');
  const modalScale = document.getElementById('modalScale');
  const modalNorm = document.getElementById('modalNorm');
  const modalTools = document.getElementById('modalTools');
  const closeBtn = document.getElementById('modalClose');

  if (!modal) return;

  document.querySelectorAll('[data-open-plate]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.plate-card');
      if (!card) return;

      const imgEl = card.querySelector('.plate-thumb img');
      modalImg.src = imgEl ? imgEl.src : '';
      modalImg.alt = imgEl ? imgEl.alt : '';
      modalTitle.textContent = card.dataset.title || '';
      modalCategory.textContent = card.dataset.label || '';
      modalDesc.textContent = card.dataset.desc || '';
      modalSystem.textContent = card.dataset.system || '';
      modalScale.textContent = card.dataset.scale || '';
      modalNorm.textContent = card.dataset.norm || '';
      modalTools.textContent = card.dataset.tools || '';

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   5. Historia del Arte: Filtro por época
   -------------------------------------------------------------------------- */
function initHistoryTabs() {
  const eraBtns = document.querySelectorAll('[data-era-filter]');
  const items = document.querySelectorAll('.timeline-item');
  if (!eraBtns.length || !items.length) return;

  eraBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const era = btn.getAttribute('data-era-filter');
      eraBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach((item) => {
        const itemEra = item.getAttribute('data-era');
        item.style.display = era === 'todas' || itemEra === era ? 'block' : 'none';
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Aplicaciones: Selector interactivo destacado
   -------------------------------------------------------------------------- */
function initApplicationsTabs() {
  const tabBtns = document.querySelectorAll('[data-app-tab]');
  const panels = document.querySelectorAll('[data-app-panel]');
  if (!tabBtns.length || !panels.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-app-tab');
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      panels.forEach((panel) => {
        panel.style.display = panel.getAttribute('data-app-panel') === target ? 'grid' : 'none';
      });
    });
  });
}
