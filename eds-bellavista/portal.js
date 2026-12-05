/**
 * WHITECODE — MOTOR INTERACTIVO DEL PORTAL EDS BELLAVISTA
 * - Navegación por menú aside corporativo + URL hash (#instalacion, #paso-2, etc.)
 * - Búsqueda instantánea en el sidebar
 * - Guía visual de instalación (tira horizontal 4 pasos + guía anotada con flechas)
 * - Reproductor panorámico 16:9 con modal ampliado (MP4 local, YouTube o Google Drive)
 * - Visor multi-captura con Lightbox ampliable y cierre con ESC
 * - Checklist de capacitación y progreso persistidos en localStorage
 */

(function () {
  const CONFIG = window.EDS_SITE_CONFIG || {};
  const REELS = window.EDS_REEL_VIDEOS || {};
  const GROUPS = window.EDS_PORTAL_GROUPS || [];
  const SECTIONS = window.EDS_SECTIONS || {};

  const STORAGE_COMPLETED_KEY = 'whitecode_eds_completed_modules_v1';
  const STORAGE_CHECKLIST_KEY = 'whitecode_eds_checklist_v1';

  const ORDERED_IDS = GROUPS.flatMap(g => g.items);
  const TRACKABLE_MODULE_IDS = ORDERED_IDS.filter(id => SECTIONS[id] && SECTIONS[id].type === 'module');

  let currentSectionId = 'resumen';
  let galleryFilter = 'all';
  let installerServiceTab = 'running';
  let pwaBrowserTab = 'chrome';
  let completedModules = loadSet(STORAGE_COMPLETED_KEY);
  let checkedChecklist = loadSet(STORAGE_CHECKLIST_KEY);

  const ICONS = {
    home: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    layers: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    users: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    download: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    smartphone: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    grid: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    calendar: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    chart: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    settings: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    play: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    check: '<svg class="sidebar-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
  };

  function loadSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // ignore storage quota or private mode
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function iconFor(section) {
    if (section.icon === 'step' && section.stepNum) {
      return `<span class="sidebar-step-num" aria-hidden="true">${escapeHtml(section.stepNum)}</span>`;
    }
    return ICONS[section.icon] || ICONS.grid;
  }

  function showToast(message) {
    const el = document.getElementById('portal-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  /* ========================================================================
     SIDEBAR CORPORATIVO EDS BELLAVISTA Y PROGRESO
     ======================================================================== */

  function renderSidebar(filterText = '') {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;

    const query = filterText.trim().toLowerCase();
    const htmlParts = [];

    GROUPS.forEach(group => {
      const matchingItems = group.items
        .map(id => SECTIONS[id])
        .filter(Boolean)
        .filter(sec => {
          if (!query) return true;
          const haystack = `${sec.shortTitle} ${sec.title} ${sec.lead} ${sec.category} ${sec.route || ''}`.toLowerCase();
          return haystack.includes(query);
        });

      if (matchingItems.length === 0) return;

      const listHtml = matchingItems
        .map(sec => {
          const isActive = sec.id === currentSectionId;
          const isDone = completedModules.has(sec.id);

          return `
            <li>
              <a href="#${sec.id}" class="sidebar-link ${isActive ? 'is-active' : ''}" data-section="${sec.id}"
                aria-current="${isActive ? 'page' : 'false'}">
                ${iconFor(sec)}
                <span class="sidebar-link-label">${escapeHtml(sec.shortTitle)}</span>
                ${
                  isDone
                    ? '<svg class="sidebar-link-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Revisado"><polyline points="20 6 9 17 4 12"/></svg>'
                    : ''
                }
              </a>
            </li>
          `;
        })
        .join('');

      htmlParts.push(`
        <div class="nav-group">
          <div class="nav-group-title">${escapeHtml(group.title)}</div>
          <ul class="nav-group-list">${listHtml}</ul>
        </div>
      `);
    });

    nav.innerHTML =
      htmlParts.length > 0
        ? htmlParts.join('')
        : '<p class="sidebar-empty">No encontramos módulos que coincidan con tu búsqueda.</p>';

    updateProgressBar();
  }

  function updateProgressBar() {
    const total = TRACKABLE_MODULE_IDS.length;
    const done = TRACKABLE_MODULE_IDS.filter(id => completedModules.has(id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const label = document.getElementById('sidebar-progress-label');
    const fill = document.getElementById('sidebar-progress-fill');
    if (label) label.textContent = `${done}/${total} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
  }

  /* ========================================================================
     RESOLUTOR DE VIDEO (MP4 LOCAL, YOUTUBE, DRIVE O STORYBOARD)
     ======================================================================== */

  function resolveEmbedHtml(rawUrl, title, options = {}) {
    const { autoplay = false, controls = true, poster = '' } =
      typeof options === 'boolean' ? { autoplay: options } : options;
    const url = (rawUrl || '').trim();
    if (!url) return null;

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      const posterAttr = poster ? ` poster="${escapeHtml(poster)}"` : '';
      const controlsAttr = controls ? ' controls' : ' muted';
      const preloadVal = autoplay ? 'auto' : 'metadata';
      return `<video class="reel-video-el" src="${escapeHtml(url)}"${posterAttr}${controlsAttr} playsinline preload="${preloadVal}"${
        autoplay ? ' autoplay' : ''
      }></video>`;
    }

    const ytMatch = url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (ytMatch) {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1&playsinline=1${
        autoplay ? '&autoplay=1' : ''
      }`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="Video ${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
      const embedUrl = `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="Video ${escapeHtml(title)}" allow="autoplay" allowfullscreen></iframe>`;
    }

    const tiktokMatch = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
    if (tiktokMatch) {
      const embedUrl = `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="Video ${escapeHtml(title)}" allowfullscreen></iframe>`;
    }

    return `
      <div class="reel-placeholder">
        <div class="reel-placeholder-center" style="margin:auto;">
          <div class="reel-play-ring">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </div>
          <h4>Video de capacitación listo</h4>
          <p style="margin-bottom:1rem;">Abre la cápsula en una pestaña dedicada.</p>
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-brand portal-btn-sm">Ver video ahora</a>
        </div>
      </div>
    `;
  }

  function renderReelCard(section) {
    const rawUrl = REELS[section.id] || '';
    const posterSrc = section.screens && section.screens[0] ? section.screens[0].src : 'assets/screens/panel-principal.png';
    const embed = resolveEmbedHtml(rawUrl, section.shortTitle, {
      autoplay: false,
      controls: false,
      poster: posterSrc
    });
    const isDone = completedModules.has(section.id);
    const durationLabel = section.duration ? `Cápsula · ${section.duration}` : 'Cápsula de capacitación';
    const storyboardItems = (section.storyboard || [])
      .map(step => `<li>${escapeHtml(step)}</li>`)
      .join('');

    const viewportContent = embed
      ? embed
      : `
        <div class="reel-placeholder">
          <img src="${escapeHtml(posterSrc)}" alt="" class="reel-placeholder-bg" aria-hidden="true">
          <div class="reel-placeholder-top">
            <span class="reel-meta-label">Cápsula en video</span>
            <span class="reel-duration-text">${escapeHtml(section.duration || '50 seg')}</span>
          </div>
          <div class="reel-placeholder-center">
            <div class="reel-play-ring" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
            </div>
            <h4>${escapeHtml(section.shortTitle)}</h4>
            <p>Espacio listo para la cápsula de capacitación del equipo WhiteCode</p>
          </div>
          <div class="reel-placeholder-bottom">
            ${
              storyboardItems
                ? `<div class="reel-storyboard">
                     <div class="reel-storyboard-title">Guion sugerido</div>
                     <ol>${storyboardItems}</ol>
                   </div>`
                : ''
            }
            <button type="button" class="reel-link-btn" data-open-reel-help="${section.id}">
              Cómo vincular el video aquí
            </button>
          </div>
        </div>
      `;

    const playOverlay = embed
      ? `<button type="button" class="reel-play-overlay" data-open-reel-modal="${section.id}"
           aria-label="Reproducir cápsula de ${escapeHtml(section.shortTitle)} en pantalla completa">
           <span class="reel-play-overlay-icon" aria-hidden="true">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
           </span>
           <span class="reel-play-overlay-text">Reproducir cápsula</span>
         </button>`
      : '';

    return `
      <div class="reel-frame">
        <div class="reel-viewport">${viewportContent}${playOverlay}</div>
        <div class="reel-meta-footer">
          <span>${escapeHtml(durationLabel)}</span>
          ${
            section.type === 'module'
              ? `<button type="button" class="reel-mark-btn ${isDone ? 'is-done' : ''}" data-toggle-done="${section.id}">
                   ${isDone ? '✓ Revisado' : 'Marcar visto'}
                 </button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ========================================================================
     CABECERA EDITORIAL LIMPIA (SIN BADGES, PILLS NI CHIPS)
     ======================================================================== */

  function renderSectionHeader(sec) {
    return `
      <header class="section-head">
        <div class="section-kicker">
          <span class="kicker-rule" aria-hidden="true"></span>
          <span class="kicker-text">${escapeHtml(sec.category)}</span>
          ${sec.route ? `<span class="kicker-sep" aria-hidden="true">/</span><code class="kicker-route">${escapeHtml(sec.route)}</code>` : ''}
        </div>
        <h1>${escapeHtml(sec.title)}</h1>
        <p class="section-lead">${escapeHtml(sec.lead)}</p>
      </header>
    `;
  }

  /* ========================================================================
     RESUMEN DEL PROYECTO
     ======================================================================== */

  function renderOverview(sec) {
    return `
      ${renderSectionHeader(sec)}

      <div class="overview-hero">
        <div class="overview-hero-grid">
          <div class="overview-hero-copy">
            <span class="overview-hero-eyebrow">EDS Primax Bellavista · Popayán, Cauca</span>
            <h2>Control diario confiable para cada jornada de la estación.</h2>
            <p>
              Reemplaza planillas en papel y archivos sueltos por un cierre guiado de 6 pasos con validación automática
              de descuadres, aforo físico de tanques, fondo de ahorro, incentivos por aditivos y exportación directa a
              Excel y PowerPoint.
            </p>
            <div class="overview-hero-actions">
              <a href="#instalacion" class="portal-btn portal-btn-brand">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Descargar e Instalar</span>
              </a>
              <a href="#paso-1" class="portal-btn btn-hero-outline">Recorrer Pasos 1 → 6</a>
              <a href="#galeria-reels" class="portal-btn btn-hero-ghost">Ver Videoteca</a>
            </div>
          </div>

          <button type="button" class="overview-hero-preview" data-open-lightbox
            data-lightbox-src="assets/screens/panel-principal.png"
            data-lightbox-caption="Panel Principal actual de EDS Primax Bellavista en ejecución real."
            aria-label="Ampliar captura del Panel Principal">
            <img src="assets/screens/panel-principal.png" alt="Panel Principal actual de EDS Primax Bellavista">
          </button>
        </div>
      </div>

      <div class="metrics-strip">
        <div class="metric-col">
          <span class="metric-num">6 Pasos</span>
          <span class="metric-title">Jornada guiada</span>
          <span class="metric-desc">Desde personal del día hasta cierre inmutable</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">9 Módulos</span>
          <span class="metric-title">Spring Modulith</span>
          <span class="metric-desc">Clean Architecture con bus interno de eventos</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">2.511</span>
          <span class="metric-title">Pruebas automáticas</span>
          <span class="metric-desc">1.951 backend · 557 frontend · 3 flujos E2E</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">48</span>
          <span class="metric-title">Migraciones Flyway</span>
          <span class="metric-desc">PostgreSQL 16 con historial operativo calibrado</span>
        </div>
      </div>

      <div class="two-col-grid">
        <section class="p-card">
          <h3 class="p-card-title">Qué resuelve en la operación diaria</h3>
          <ul class="feature-bullet-list">
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Centraliza Planilla 289, vales, Credibanco, QR Redeban, Puntos Colombia y caja Dominus en un solo flujo.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Convierte las mediciones con vara en pista (cm) a galones exactos mediante tablas de aforo configurables.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Calcula aportes al fondo de ahorro, horas trabajadas, incentivos por aditivos y alertas de autonomía.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Exporta los libros Excel oficiales del día y balances ejecutivos sin digitar doble información.</span></li>
          </ul>
        </section>

        <section class="p-card">
          <h3 class="p-card-title">Cómo usar este centro de capacitación</h3>
          <ul class="feature-bullet-list">
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Instalación visual:</strong> Descarga el ejecutable de Windows y sigue los 4 pasos ilustrados para PC y tablet.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Lógica paso a paso:</strong> Cada módulo del menú izquierdo incluye reglas de negocio, capturas reales ampliables y su cápsula en video.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Validación con el cliente:</strong> Marca cada tema revisado y completa el checklist de entrega en la última sección.</span></li>
          </ul>
        </section>
      </div>

      ${renderScreenViewer([
        {
          src: 'assets/screens/panel-principal.png',
          label: 'Panel Principal',
          caption: 'Pantalla principal vigente de EDS Primax Bellavista con inventario en vivo y navegación corporativa.'
        },
        {
          src: 'assets/screens/paso6-cierre.png',
          label: 'Cierre de Jornada',
          caption: 'Paso 6: resumen consolidado de los pasos, modo solo lectura y descargas Excel / PDF del día.'
        },
        {
          src: 'assets/screens/rendimiento.png',
          label: 'Rendimiento',
          caption: 'Comparativa real por vendedor y turno del 5 de agosto de 2026.'
        }
      ])}
    `;
  }

  /* ========================================================================
     ARQUITECTURA Y STACK
     ======================================================================== */

  function renderArchitecture(sec) {
    const modulesHtml = (window.EDS_ARCH_MODULES || [])
      .map(
        (m, idx) => `
        <div class="arch-module-card">
          <div class="arch-module-head">
            <span class="arch-module-idx">${String(idx + 1).padStart(2, '0')}</span>
            <code class="arch-module-pkg">${escapeHtml(m.code)}</code>
          </div>
          <h4>${escapeHtml(m.name)}</h4>
          <p>${escapeHtml(m.desc)}</p>
        </div>`
      )
      .join('');

    const listenersHtml = (window.EDS_EVENT_LISTENERS || [])
      .map(
        (l, idx) => `
        <div class="listener-item">
          <div class="listener-head">
            <span class="listener-num">${String(idx + 1).padStart(2, '0')}</span>
            <code>${escapeHtml(l.module)}</code>
          </div>
          <strong>${escapeHtml(l.title)}</strong>
          <p>${escapeHtml(l.desc)}</p>
        </div>`
      )
      .join('');

    return `
      ${renderSectionHeader(sec)}

      <div class="three-col-grid">
        <div class="p-card">
          <span class="card-eyebrow">Backend · Java 21</span>
          <h3 class="p-card-title">Spring Boot 3.2 & Modulith</h3>
          <p class="card-body-copy">
            Clean Architecture estricta (<code>api / domain / infrastructure</code>), aritmética financiera
            <code>BigDecimal</code>, autenticación JWT stateless y exportación nativa con Apache POI.
          </p>
        </div>
        <div class="p-card">
          <span class="card-eyebrow">Frontend · Angular 21 PWA</span>
          <h3 class="p-card-title">Signals, FSD y Atomic Design</h3>
          <p class="card-body-copy">
            Detección <code>OnPush</code>, Service Worker PWA instalable en PC y tablet de pista, generación local de
            PDF y pruebas automatizadas Vitest + Playwright E2E.
          </p>
        </div>
        <div class="p-card">
          <span class="card-eyebrow">Persistencia & Despliegue</span>
          <h3 class="p-card-title">PostgreSQL 16 & Docker</h3>
          <p class="card-body-copy">
            48 migraciones secuenciales Flyway (<code>V1</code>–<code>V48</code>), respaldo <code>pg_dump</code> en un
            clic, instalador Windows y CI completo en GitHub Actions.
          </p>
        </div>
      </div>

      <section class="event-bus-box">
        <div class="event-bus-head">
          <span class="overview-hero-eyebrow">Integración reactiva sin acoplamiento</span>
          <h3>Bus interno de eventos · JournalClosedEvent</h3>
          <p>
            Al cerrar la jornada en el Paso 6, el módulo <code>sales</code> bloquea la fecha en solo lectura y publica un
            evento transaccional duradero que actualiza automáticamente 5 módulos:
          </p>
        </div>
        <div class="event-listeners-grid">${listenersHtml}</div>
      </section>

      <h3 class="subsection-heading">Los 9 módulos del monolito modular</h3>
      <div class="arch-modules-grid">${modulesHtml}</div>
    `;
  }

  /* ========================================================================
     EQUIPO Y CALIDAD
     ======================================================================== */

  function renderTeam(sec) {
    const membersHtml = (window.EDS_TEAM_MEMBERS || [])
      .map(
        m => `
        <div class="team-mini-card">
          <img src="${escapeHtml(m.image)}" alt="Fotografía de ${escapeHtml(m.name)}" loading="lazy">
          <div>
            <strong>${escapeHtml(m.name)}</strong>
            <span>${escapeHtml(m.role)}</span>
          </div>
        </div>`
      )
      .join('');

    return `
      ${renderSectionHeader(sec)}

      <div class="metrics-strip">
        <div class="metric-col">
          <span class="metric-num">1.951</span>
          <span class="metric-title">Pruebas Backend</span>
          <span class="metric-desc">Unitarias, JPA Testcontainers e Integración</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">557</span>
          <span class="metric-title">Pruebas Frontend</span>
          <span class="metric-desc">89 suites Vitest + 5 validaciones PWA</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">3 E2E</span>
          <span class="metric-title">Playwright en CI</span>
          <span class="metric-desc">Cierre completo, restablecer e incentivos</span>
        </div>
        <div class="metric-col">
          <span class="metric-num">100%</span>
          <span class="metric-title">Límites Modulith</span>
          <span class="metric-desc">Arquitectura verificada en cada PR</span>
        </div>
      </div>

      <h3 class="subsection-heading">Integrantes WhiteCode — Universidad del Cauca (FIET)</h3>
      <div class="team-mini-grid" style="margin-bottom:1.5rem;">${membersHtml}</div>

      <section class="p-card">
        <h3 class="p-card-title">Estándares de calidad aplicados al proyecto</h3>
        <ul class="feature-bullet-list">
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Flujo Git con ramas por historia, commits atómicos verificados y revisión por pares en Pull Requests.</span></li>
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Pipeline automático de CI que levanta PostgreSQL 16, Backend y Frontend antes de aprobar cualquier cambio hacia <code>main</code>.</span></li>
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Validación con datos operativos reales calibrados (agosto 2026) y privacidad estricta de información sensible.</span></li>
        </ul>
      </section>
    `;
  }

  /* ========================================================================
     INSTALACIÓN VISUAL CON CAPTURAS REALES DEL INSTALADOR Y UAC RECONSTRUIDO
     ======================================================================== */

  function renderInstall(sec) {
    const installerUrl = CONFIG.installerUrl || '#';
    const installerName = CONFIG.installerFileName || 'GasStationControlSetup.exe';
    const isRunning = installerServiceTab === 'running';
    const serviceImg = isRunning
      ? 'assets/installer/05-servicios-ejecucion.png'
      : 'assets/installer/06-servicios-detenidos.png';
    const serviceCaption = isRunning
      ? 'Panel GasStation Control con servicios en ejecución: acceso local en http://localhost:81/ y botón Copiar enlace para la red LAN.'
      : 'Panel GasStation Control con servicios detenidos: pulsa «Encender» cuando necesites iniciar los contenedores de producción.';

    return `
      ${renderSectionHeader(sec)}

      <!-- Hero de descarga corporativo -->
      <section class="download-hero">
        <div class="download-hero-main">
          <div class="download-hero-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 22h12"></path>
              <path d="M4 9h10"></path>
              <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"></path>
              <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"></path>
            </svg>
          </div>
          <div class="download-hero-copy">
            <span class="overview-hero-eyebrow">Instalador Oficial · Windows 10 / 11 (64-bit)</span>
            <h2>${escapeHtml(installerName)}</h2>
            <p>Versión ${escapeHtml(CONFIG.version || 'v1.0.0')} · Instala el controlador de servicios de producción, configura Docker automáticamente y habilita el acceso local y LAN.</p>
          </div>
        </div>
        <div class="download-hero-actions">
          <a href="${escapeHtml(installerUrl)}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-brand">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Descargar para Windows</span>
          </a>
          <a href="${escapeHtml(CONFIG.repoUrl || '#')}" target="_blank" rel="noopener noreferrer" class="portal-btn btn-hero-outline">
            <span>Ver Releases en GitHub</span>
          </a>
        </div>
      </section>

      <!-- Barra de requisitos limpia -->
      <div class="spec-bar" aria-label="Requisitos del sistema">
        <div class="spec-item">
          <span class="spec-label">Sistema operativo</span>
          <strong>Windows 10 / 11 (64-bit)</strong>
        </div>
        <div class="spec-item">
          <span class="spec-label">Espacio y memoria</span>
          <strong>8 GB RAM · 5,3 MB instalador</strong>
        </div>
        <div class="spec-item">
          <span class="spec-label">Motor de contenedores</span>
          <strong>Docker Desktop (inicio automático)</strong>
        </div>
        <div class="spec-item">
          <span class="spec-label">Puertos de producción</span>
          <strong>Web :81 · API :8080 (Firewall)</strong>
        </div>
      </div>

      <!-- BLOQUE 1: Tira horizontal ilustrada de 4 pasos -->
      <section class="quick-install-section">
        <div class="quick-install-head">
          <h2>Instalación rápida y sencilla</h2>
          <p>En 4 pasos dejas el servidor de producción activo en el PC de la oficina y listo para abrir en cualquier navegador o tablet.</p>
        </div>

        <div class="quick-install-grid">
          <div class="qi-col">
            <div class="qi-step-marker">Paso 1</div>
            <div class="qi-card">
              <p class="qi-title">Descarga el <strong>.exe</strong> y autoriza permisos de administrador (<strong>Sí</strong>).</p>
              <div class="qi-graphic" aria-hidden="true">
                <div class="ui-mock-uac-mini">
                  <div class="ui-mock-uac-mini-head">Control de cuentas de usuario</div>
                  <div class="ui-mock-uac-mini-body">
                    <strong>GasStationControlSetup.exe</strong>
                    <div class="ui-mock-uac-mini-btns">
                      <span class="is-yes">Sí</span>
                      <span>No</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="qi-col">
            <div class="qi-step-marker">Paso 2</div>
            <div class="qi-card">
              <p class="qi-title">Confirma la carpeta de destino y pulsa <strong>Instalar</strong>.</p>
              <div class="qi-graphic" aria-hidden="true">
                <div class="ui-mock-wizard">
                  <div class="ui-mock-wizard-brand">
                    <span class="ui-mock-app-sq"></span>
                    <div>
                      <strong>GasStation Control 1.0.0</strong>
                      <span>C:\Program Files\GasStationControl</span>
                    </div>
                  </div>
                  <span class="ui-mock-cta-wide">Instalar</span>
                </div>
              </div>
            </div>
          </div>

          <div class="qi-col">
            <div class="qi-step-marker">Paso 3</div>
            <div class="qi-card">
              <p class="qi-title">Espera la preparación automática de Docker y pulsa <strong>Finalizar</strong>.</p>
              <div class="qi-graphic" aria-hidden="true">
                <div class="ui-mock-download">
                  <div class="ui-mock-file-row">
                    <span class="ui-mock-exe-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <div class="ui-mock-file-meta">
                      <strong>Construyendo contenedores</strong>
                      <span>Docker + PostgreSQL + API + Web</span>
                    </div>
                  </div>
                  <div class="ui-mock-progress ui-mock-progress--green"><span></span></div>
                  <div class="ui-mock-bar-foot">
                    <span>Completado</span>
                    <span class="ui-mock-link">Finalizar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="qi-col">
            <div class="qi-step-marker">Paso 4</div>
            <div class="qi-card">
              <p class="qi-title">Abre <strong>localhost:81</strong> o copia el enlace LAN para la tablet.</p>
              <div class="qi-graphic" aria-hidden="true">
                <div class="ui-mock-browser">
                  <div class="ui-mock-urlbar">
                    <span class="ui-mock-lock"></span>
                    <span class="ui-mock-url-text">http://localhost:81/</span>
                    <span class="ui-mock-pwa-btn">↓</span>
                  </div>
                  <div class="ui-mock-browser-body">
                    <div class="ui-mock-mini-nav"></div>
                    <div class="ui-mock-mini-cards">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BLOQUE 2: Guía detallada paso a paso con capturas reales + reconstrucción UAC -->
      <article class="guide-article">
        <div class="guide-article-head">
          <h2>Guía detallada paso a paso</h2>
          <p>Cada paso corresponde a las pantallas exactas del instalador real <strong>GasStation Control v1.0.0</strong>.</p>
        </div>

        <div class="guide-note-box">
          <strong>Requisito previo:</strong> ten instalado <strong>Docker Desktop</strong> en el PC principal de la oficina.
          Si Docker está cerrado, el instalador lo detecta y lo inicia automáticamente durante el proceso.
        </div>

        <!-- PASO 1: PERMISOS DE ADMINISTRADOR (UAC RECONSTRUIDO + ARQUITECTURA) -->
        <section class="guide-step">
          <h3><span class="guide-step-index">1.</span> Ejecuta el instalador y concede permisos de administrador (UAC)</h3>
          <p>
            Haz doble clic sobre <code>${escapeHtml(installerName)}</code> en tu carpeta de <strong>Descargas</strong>.
            Windows mostrará el cuadro de <strong>Control de cuentas de usuario (UAC)</strong> porque el instalador escribe
            en carpetas del sistema y prepara el entorno de producción. Haz clic en <strong>Sí</strong> para continuar.
          </p>

          <!-- Reconstrucción digital nítida de Windows UAC + mapa arquitectónico -->
          <div class="uac-arch-grid">
            <div class="uac-desktop-stage" role="img" aria-label="Reconstrucción de la ventana de Control de cuentas de usuario de Windows para GasStationControlSetup.exe señalando el botón Sí">
              <div class="uac-window">
                <div class="uac-header">
                  <div class="uac-header-top">
                    <span>Control de cuentas de usuario</span>
                    <span class="uac-close" aria-hidden="true">✕</span>
                  </div>
                  <p class="uac-question">¿Quieres permitir que esta aplicación de un editor desconocido haga cambios en el dispositivo?</p>
                </div>
                <div class="uac-body">
                  <div class="uac-app-name">${escapeHtml(installerName)}</div>
                  <div class="uac-meta">
                    <span>Editor: Desconocido</span>
                    <span>Origen del archivo: Unidad de disco duro en este equipo</span>
                  </div>
                  <span class="uac-details-link">Mostrar más detalles</span>

                  <div class="uac-actions">
                    <div class="uac-yes-wrap">
                      <span class="uac-btn uac-btn--yes red-focus-ring">Sí</span>
                      <div class="uac-red-callout" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M12 20V5M12 5L6 11M12 5L18 11" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>Haz clic en «Sí»</span>
                      </div>
                    </div>
                    <span class="uac-btn uac-btn--no">No</span>
                  </div>
                </div>
              </div>
              <span class="uac-lang-hint" aria-hidden="true">ESP</span>
            </div>

            <div class="uac-arch-card">
              <span class="card-eyebrow">Por qué pide permisos · Arquitectura del proyecto</span>
              <h4>Qué configura el instalador en tu equipo</h4>
              <ol class="uac-arch-list">
                <li>
                  <strong>Aplicación controladora</strong>
                  <code>C:\Program Files\GasStationControl</code>
                  <span>Instala el gestor de escritorio <em>GasStation Control</em> y el acceso directo para encender o apagar el servidor.</span>
                </li>
                <li>
                  <strong>Datos persistentes y contenedores</strong>
                  <code>C:\ProgramData\GasStationControl</code>
                  <span>Despliega el stack completo en Docker: <strong>Frontend Angular PWA (:81)</strong>, <strong>Backend Spring Modulith (:8080)</strong> y <strong>PostgreSQL 16</strong>.</span>
                </li>
                <li>
                  <strong>Conectividad en red local (LAN)</strong>
                  <code>Firewall · Puertos 81 y 8080</code>
                  <span>Prepara el servicio para que la tablet de pista y otros equipos de la estación accedan desde el mismo Wi-Fi.</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <!-- PASO 2: CARPETA DE DESTINO Y CONFIRMACIÓN (CAPTURAS REALES) -->
        <section class="guide-step">
          <h3><span class="guide-step-index">2.</span> Selecciona la carpeta de destino y pulsa «Instalar»</h3>
          <p>
            Deja la ruta recomendada <code>C:\Program Files\GasStationControl</code> y haz clic en <strong>Siguiente</strong>.
            En la pantalla de confirmación <em>Listo para Instalar</em>, verifica el destino y pulsa <strong>Instalar</strong>.
          </p>

          <div class="installer-pair-grid">
            <figure class="real-wizard-figure">
              <button type="button" class="real-wizard-btn" data-open-lightbox
                data-lightbox-src="assets/installer/01-carpeta-destino.png"
                data-lightbox-caption="Paso 2A · Seleccione la Carpeta de Destino (C:\Program Files\GasStationControl) y pulse Siguiente."
                aria-label="Ampliar captura de Carpeta de Destino">
                <img src="assets/installer/01-carpeta-destino.png" alt="Instalador GasStation Control: Seleccione la Carpeta de Destino" loading="lazy">
                <span class="wiz-focus-box wiz-focus-siguiente" aria-hidden="true"></span>
                <span class="wiz-arrow-tag wiz-arrow-siguiente" aria-hidden="true">1. Siguiente →</span>
              </button>
              <figcaption><strong>2A.</strong> Carpeta por defecto (requiere 5,3 MB) → clic en <strong>Siguiente</strong>.</figcaption>
            </figure>

            <figure class="real-wizard-figure">
              <button type="button" class="real-wizard-btn" data-open-lightbox
                data-lightbox-src="assets/installer/02-listo-para-instalar.png"
                data-lightbox-caption="Paso 2B · Confirmación Listo para Instalar y clic en el botón Instalar."
                aria-label="Ampliar captura de Listo para Instalar">
                <img src="assets/installer/02-listo-para-instalar.png" alt="Instalador GasStation Control: Listo para Instalar" loading="lazy">
                <span class="wiz-focus-box wiz-focus-instalar" aria-hidden="true"></span>
                <span class="wiz-arrow-tag wiz-arrow-instalar" aria-hidden="true">2. Instalar →</span>
              </button>
              <figcaption><strong>2B.</strong> Confirmación de destino → clic en <strong>Instalar</strong>.</figcaption>
            </figure>
          </div>
        </section>

        <!-- PASO 3: CONSTRUCCIÓN AUTOMÁTICA DE DOCKER Y FINALIZACIÓN (CAPTURAS REALES) -->
        <section class="guide-step">
          <h3><span class="guide-step-index">3.</span> Espera la preparación automática de Docker y pulsa «Finalizar»</h3>
          <p>
            El instalador comprobará Docker (iniciándolo automáticamente si hace falta), clonará el proyecto y construirá
            las imágenes de producción. Este paso tarda un par de minutos solo la primera vez. Al terminar, deja marcada la
            casilla <strong>Ejecutar GasStation Control</strong> y pulsa <strong>Finalizar</strong>.
          </p>

          <div class="installer-pair-grid">
            <figure class="real-wizard-figure">
              <button type="button" class="real-wizard-btn" data-open-lightbox
                data-lightbox-src="assets/installer/03-instalando.png"
                data-lightbox-caption="Paso 3A · Instalando: comprobando Docker, clonando y construyendo las imágenes de producción."
                aria-label="Ampliar captura de progreso Instalando">
                <img src="assets/installer/03-instalando.png" alt="Instalador GasStation Control: Comprobando Docker y construyendo imágenes" loading="lazy">
              </button>
              <figcaption><strong>3A.</strong> Comprobación automática de Docker y construcción de imágenes.</figcaption>
            </figure>

            <figure class="real-wizard-figure">
              <button type="button" class="real-wizard-btn" data-open-lightbox
                data-lightbox-src="assets/installer/04-completando.png"
                data-lightbox-caption="Paso 3B · Completando la instalación: marca Ejecutar GasStation Control y pulsa Finalizar."
                aria-label="Ampliar captura de Completando la instalación">
                <img src="assets/installer/04-completando.png" alt="Instalador GasStation Control: Completando la instalación" loading="lazy">
                <span class="wiz-focus-box wiz-focus-finalizar" aria-hidden="true"></span>
                <span class="wiz-arrow-tag wiz-arrow-finalizar" aria-hidden="true">Finalizar →</span>
              </button>
              <figcaption><strong>3B.</strong> Deja marcado <em>Ejecutar GasStation Control</em> y haz clic en <strong>Finalizar</strong>.</figcaption>
            </figure>
          </div>
        </section>

        <!-- PASO 4: PANEL DE CONTROL DE SERVICIOS + ACCESO LOCAL Y LAN (CAPTURAS REALES) -->
        <section class="guide-step">
          <h3><span class="guide-step-index">4.</span> Controla los servicios y abre el enlace local o de red (LAN)</h3>
          <p>
            Al abrirse <strong>GasStation Control - EDS Bellavista</strong>, verás el estado de los servicios de producción
            y los dos enlaces directos: <strong>Acceso local</strong> (<code>http://localhost:81/</code>) para el PC de la
            oficina y <strong>Acceso en red (LAN)</strong> con botón <strong>Copiar enlace</strong> para abrirlo desde la
            tablet en el mismo Wi-Fi.
          </p>

          <div class="underline-tabs" role="tablist" aria-label="Estados del panel de control de servicios">
            <button type="button" class="underline-tab ${isRunning ? 'is-active' : ''}" role="tab"
              aria-selected="${isRunning ? 'true' : 'false'}" data-installer-tab="running">
              Servicios en ejecución
            </button>
            <button type="button" class="underline-tab ${!isRunning ? 'is-active' : ''}" role="tab"
              aria-selected="${!isRunning ? 'true' : 'false'}" data-installer-tab="stopped">
              Servicios detenidos (cómo encender)
            </button>
          </div>

          <figure class="real-wizard-figure real-wizard-figure--centered">
            <button type="button" class="real-wizard-btn" data-open-lightbox
              data-lightbox-src="${serviceImg}"
              data-lightbox-caption="${escapeHtml(serviceCaption)}"
              aria-label="Ampliar panel de control de GasStation Control">
              <img src="${serviceImg}" alt="${escapeHtml(serviceCaption)}">
              ${
                isRunning
                  ? `<span class="wiz-focus-box wiz-focus-localhost" aria-hidden="true"></span>
                     <span class="wiz-arrow-tag wiz-arrow-localhost" aria-hidden="true">← Acceso en este PC</span>
                     <span class="wiz-focus-box wiz-focus-lan" aria-hidden="true"></span>
                     <span class="wiz-arrow-tag wiz-arrow-lan" aria-hidden="true">Copiar para tablet ↓</span>`
                  : `<span class="wiz-focus-box wiz-focus-encender" aria-hidden="true"></span>
                     <span class="wiz-arrow-tag wiz-arrow-encender" aria-hidden="true">← Clic para iniciar</span>`
              }
            </button>
            <figcaption>${escapeHtml(serviceCaption)}</figcaption>
          </figure>

          <div class="copy-cmd-row" style="margin-top:1.15rem;">
            <code>http://localhost:81/</code>
            <button type="button" class="btn-copy-mini" data-copy="http://localhost:81/">Copiar URL local</button>
          </div>

          <section class="rules-panel" style="margin-top:1rem;">
            <h4 class="rules-panel-title">Notas clave del servidor de producción</h4>
            <ul class="rules-panel-list">
              <li><strong>Firewall de Windows:</strong> habilita los puertos <code>81</code> (interfaz web) y <code>8080</code> (API) para permitir la conexión desde tablets o celulares en la misma red Wi-Fi.</li>
              <li><strong>Segundo plano:</strong> los contenedores siguen ejecutándose normalmente aunque cierres la ventana de <em>GasStation Control</em>; solo se detienen si pulsas <strong>Apagar</strong>.</li>
              <li><strong>Carpeta de datos:</strong> el despliegue y respaldos viven en <code>C:\ProgramData\GasStationControl</code> (puedes ajustarla desde <em>Cambiar carpeta...</em>).</li>
            </ul>
          </section>
        </section>

        <!-- PASO 5: PRIMER ACCESO AL SISTEMA -->
        <section class="guide-step">
          <h3><span class="guide-step-index">5.</span> Inicia sesión e instala el acceso directo PWA</h3>
          <p>
            Al hacer clic en <code>http://localhost:81/</code> (o en el enlace LAN desde tu tablet), se abrirá la pantalla
            de inicio de sesión oficial de <strong>EDS Bellavista</strong>. A continuación puedes instalarla como aplicación
            de escritorio o móvil en un clic.
          </p>

          <figure class="annotated-shot">
            <div class="annotated-real-wrap">
              <button type="button" class="annotated-real-btn" data-open-lightbox
                data-lightbox-src="assets/screens/login.png"
                data-lightbox-caption="Pantalla real de acceso de EDS Primax Bellavista en http://localhost:81/"
                aria-label="Ampliar pantalla de inicio de sesión">
                <img src="assets/screens/login.png" alt="Pantalla oficial de acceso de EDS Bellavista">
                <span class="real-callout-box" aria-hidden="true"></span>
                <span class="real-callout-arrow" aria-hidden="true">
                  <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                    <path d="M4 17H28M28 17L19 8M28 17L19 26" stroke="#ef4444" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span>Ingresa aquí</span>
                </span>
              </button>
            </div>
            <figcaption>Pantalla de ingreso administrativo en <code>http://localhost:81/</code> (clic para ampliar).</figcaption>
          </figure>

          <div class="guide-next-cta">
            <a href="#pwa-acceso" class="portal-btn portal-btn-brand portal-btn-sm">
              Siguiente: Instalar como App (PWA) en cualquier navegador →
            </a>
          </div>
        </section>
      </article>
    `;
  }

  /* ========================================================================
     PWA Y PRIMER ACCESO — RECONSTRUCCIÓN MULTI-NAVEGADOR (CHROME, BRAVE, EDGE, ANDROID, SAFARI)
     ======================================================================== */

  function renderPwaBrowserVisual(browserId) {
    if (browserId === 'edge') {
      return `
        <div class="pwa-browser-grid pwa-browser-grid--two">
          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>1.</strong> Pulsa el ícono «Aplicación disponible» en la barra de Edge</div>
            <div class="pwa-mock-window">
              <div class="pwa-chrome-bar">
                <span class="pwa-url-pill">http://localhost:81/</span>
                <span class="pwa-bar-icon red-focus-ring" title="Aplicación disponible">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="17.5" y1="14" x2="17.5" y2="21"/><line x1="14" y1="17.5" x2="21" y2="17.5"/></svg>
                </span>
              </div>
              <div class="pwa-backdrop">
                <img src="assets/screens/panel-principal.png" alt="" aria-hidden="true">
                <div class="pwa-dialog">
                  <div class="pwa-dialog-title">¿Instalar EDS Bellavista?</div>
                  <div class="pwa-dialog-app">
                    <span class="pwa-orange-mark"></span>
                    <div>
                      <strong>EDS Bellavista - Gestión Operativa</strong>
                      <span>localhost:81</span>
                    </div>
                  </div>
                  <div class="pwa-dialog-btns">
                    <span class="pwa-btn-primary red-focus-ring">Instalar</span>
                    <span class="pwa-btn-ghost">Cancelar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>2.</strong> Elige los accesos directos y haz clic en «Permitir»</div>
            <div class="pwa-mock-window">
              <div class="pwa-chrome-bar">
                <span class="pwa-url-pill">EDS Bellavista — Aplicación instalada</span>
              </div>
              <div class="pwa-backdrop">
                <img src="assets/screens/panel-principal.png" alt="" aria-hidden="true">
                <div class="pwa-dialog">
                  <div class="pwa-dialog-title">Aplicación instalada</div>
                  <div class="pwa-check-list">
                    <span class="pwa-check-line">✓ Anclar a la barra de tareas</span>
                    <span class="pwa-check-line">✓ Anclar a Inicio</span>
                    <span class="pwa-check-line">✓ Crear acceso directo en el escritorio</span>
                  </div>
                  <div class="pwa-dialog-btns">
                    <span class="pwa-btn-primary red-focus-ring">Permitir</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (browserId === 'android') {
      return `
        <div class="pwa-browser-grid pwa-browser-grid--two">
          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>1.</strong> Abre el enlace LAN en Chrome/Brave y toca el menú <strong>⋮</strong></div>
            <div class="pwa-phone-mock">
              <div class="pwa-phone-bar">
                <span class="pwa-url-pill">192.168.1.12:81</span>
                <span class="pwa-bar-icon red-focus-ring">⋮</span>
              </div>
              <div class="pwa-phone-menu">
                <span>Nueva pestaña</span>
                <span>Compartir...</span>
                <span class="pwa-menu-hl red-focus-ring">Instalar aplicación / Agregar a pantalla principal</span>
                <span>Sitio para computadoras</span>
              </div>
            </div>
          </div>

          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>2.</strong> Confirma en «Instalar» para abrirla como app en la tablet</div>
            <div class="pwa-phone-mock">
              <div class="pwa-phone-bar">
                <span class="pwa-url-pill">192.168.1.12:81</span>
              </div>
              <div class="pwa-phone-dialog-wrap">
                <div class="pwa-dialog pwa-dialog--compact">
                  <div class="pwa-dialog-title">Instalar aplicación</div>
                  <div class="pwa-dialog-app">
                    <span class="pwa-orange-mark"></span>
                    <div>
                      <strong>EDS Bellavista</strong>
                      <span>192.168.1.12:81</span>
                    </div>
                  </div>
                  <div class="pwa-dialog-btns">
                    <span class="pwa-btn-ghost">Cancelar</span>
                    <span class="pwa-btn-primary red-focus-ring">Instalar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (browserId === 'safari') {
      return `
        <div class="pwa-browser-grid pwa-browser-grid--two">
          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>1.</strong> Abre el enlace LAN en Safari y toca <strong>Compartir</strong></div>
            <div class="pwa-phone-mock">
              <div class="pwa-phone-bar">
                <span class="pwa-url-pill">192.168.1.12:81</span>
                <span class="pwa-bar-icon red-focus-ring" title="Compartir">↑</span>
              </div>
              <div class="pwa-phone-menu">
                <span>Copiar enlace</span>
                <span>Agregar a favoritos</span>
                <span class="pwa-menu-hl red-focus-ring">+ Agregar a pantalla de inicio</span>
                <span>Buscar en la página</span>
              </div>
            </div>
          </div>

          <div class="pwa-stage-card">
            <div class="pwa-stage-label"><strong>2.</strong> Verifica el nombre y toca <strong>«Agregar»</strong> arriba a la derecha</div>
            <div class="pwa-phone-mock">
              <div class="pwa-phone-bar">
                <span class="pwa-ios-cancel">Cancelar</span>
                <span class="pwa-ios-title">Agregar a inicio</span>
                <span class="pwa-ios-add red-focus-ring">Agregar</span>
              </div>
              <div class="pwa-phone-dialog-wrap">
                <div class="pwa-dialog pwa-dialog--compact">
                  <div class="pwa-dialog-app">
                    <span class="pwa-orange-mark"></span>
                    <div>
                      <strong>EDS Bellavista</strong>
                      <span>http://192.168.1.12:81/</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Default: Google Chrome / Brave (PC) — 3 pasos exactos reflejando las capturas enviadas
    return `
      <div class="pwa-browser-grid pwa-browser-grid--three">
        <div class="pwa-stage-card">
          <div class="pwa-stage-label"><strong>1.</strong> Haz clic en el ícono de instalar en la barra y pulsa <strong>Siguiente</strong></div>
          <div class="pwa-mock-window">
            <div class="pwa-chrome-bar">
              <span class="pwa-url-pill">http://localhost:81/</span>
              <span class="pwa-bar-icon red-focus-ring" title="Instalar EDS Bellavista">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polyline points="9 10 12 13 15 10"/><line x1="12" y1="7" x2="12" y2="13"/></svg>
              </span>
            </div>
            <div class="pwa-backdrop">
              <img src="assets/screens/panel-principal.png" alt="" aria-hidden="true">
              <div class="pwa-dialog">
                <div class="pwa-laptop-illu" aria-hidden="true"></div>
                <div class="pwa-dialog-title">Instalar aplicación</div>
                <p class="pwa-dialog-sub">Accede a este sitio en una ventana específica de tu ordenador.</p>
                <div class="pwa-dialog-app">
                  <span class="pwa-orange-mark"></span>
                  <div>
                    <strong>EDS Bellavista - Gestión Operativa</strong>
                    <span>localhost:81</span>
                  </div>
                </div>
                <div class="pwa-dialog-btns">
                  <span class="pwa-btn-primary red-focus-ring">Siguiente</span>
                  <span class="pwa-btn-ghost">Cancelar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="pwa-stage-card">
          <div class="pwa-stage-label"><strong>2.</strong> Marca el acceso directo en el escritorio y pulsa <strong>Instalar</strong></div>
          <div class="pwa-mock-window">
            <div class="pwa-chrome-bar">
              <span class="pwa-url-pill">http://localhost:81/</span>
            </div>
            <div class="pwa-backdrop">
              <img src="assets/screens/panel-principal.png" alt="" aria-hidden="true">
              <div class="pwa-dialog">
                <div class="pwa-dialog-title">Instalar aplicación</div>
                <div class="pwa-dialog-app">
                  <span class="pwa-orange-mark"></span>
                  <div>
                    <strong>Añadiendo al menú Inicio</strong>
                    <span>EDS Bellavista - Gestión Operativa</span>
                  </div>
                </div>
                <div class="pwa-check-list">
                  <span class="pwa-check-line">✓ Añadir acceso directo en el escritorio</span>
                </div>
                <div class="pwa-dialog-btns">
                  <span class="pwa-btn-primary red-focus-ring">Instalar</span>
                  <span class="pwa-btn-ghost">Cancelar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="pwa-stage-card">
          <div class="pwa-stage-label"><strong>3.</strong> Confirmación lista: pulsa <strong>Abrir pestaña en la aplicación</strong></div>
          <div class="pwa-mock-window">
            <div class="pwa-chrome-bar">
              <span class="pwa-url-pill">http://localhost:81/</span>
            </div>
            <div class="pwa-backdrop">
              <img src="assets/screens/panel-principal.png" alt="" aria-hidden="true">
              <div class="pwa-dialog">
                <div class="pwa-dialog-title">Se ha instalado correctamente</div>
                <div class="pwa-dialog-app">
                  <span class="pwa-orange-mark"></span>
                  <div>
                    <strong>EDS Bellavista - Gestión Operativa</strong>
                    <span>localhost:81</span>
                  </div>
                </div>
                <div class="pwa-dialog-btns">
                  <span class="pwa-btn-primary red-focus-ring">Abrir en la aplicación</span>
                  <span class="pwa-btn-ghost">Cerrar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderPwaAccess(sec) {
    const hasPwaVideo = Boolean((REELS[sec.id] || '').trim());
    const pwaSectionForReel = {
      ...sec,
      duration: '45 seg',
      screens: [{ src: 'assets/screens/login.png' }],
      storyboard: [
        'Abrir Chrome, Brave o Edge en http://localhost:81/ y señalar el ícono de instalar PWA en la barra.',
        'Hacer clic en «Siguiente», marcar «Añadir acceso directo en el escritorio» y pulsar «Instalar».',
        'Abrir la ventana dedicada y entrar con usuario y contraseña de administrador.',
        'Mostrar el menú de perfil superior para cambiar la contraseña inicial.'
      ]
    };

    const browsers = [
      { id: 'chrome', label: 'Chrome / Brave (PC)' },
      { id: 'edge', label: 'Microsoft Edge (PC)' },
      { id: 'android', label: 'Android (Tablet / Móvil)' },
      { id: 'safari', label: 'Safari (iPad / iPhone)' }
    ];

    return `
      ${renderSectionHeader(sec)}

      <!-- Guía visual reconstruida para TODOS los navegadores -->
      <section class="p-card pwa-guide-panel" style="margin-bottom:1.5rem;">
        <div class="pwa-guide-head">
          <span class="card-eyebrow">Guía visual por navegador · PC y Tablet</span>
          <h3 class="p-card-title" style="margin-bottom:0.3rem;">Cómo instalar EDS Bellavista como aplicación (PWA)</h3>
          <p class="card-body-copy">
            Elige el navegador que usas en la oficina o en la tablet de pista para ver los pasos exactos y dónde hacer clic.
          </p>
        </div>

        <div class="underline-tabs" role="tablist" aria-label="Elegir navegador para instalar la aplicación PWA">
          ${browsers
            .map(
              b => `
              <button type="button" class="underline-tab ${pwaBrowserTab === b.id ? 'is-active' : ''}"
                role="tab" aria-selected="${pwaBrowserTab === b.id ? 'true' : 'false'}"
                data-pwa-browser="${b.id}">${escapeHtml(b.label)}</button>`
            )
            .join('')}
        </div>

        ${renderPwaBrowserVisual(pwaBrowserTab)}
      </section>

      <div class="module-layout${hasPwaVideo ? '' : ' module-layout--single'}">
        <div class="module-col-left">
          <section class="p-card">
            <h3 class="p-card-title">Primer ingreso y seguridad administrativa</h3>
            <ol class="logic-steps">
              <li class="logic-step-item">
                <span class="logic-step-badge">1</span>
                <div class="logic-step-text">
                  <strong>Abre la URL del servidor de producción</strong>
                  <span>En el computador principal entra a <code>http://localhost:81/</code>; en la tablet usa el enlace LAN copiado desde <em>GasStation Control</em> (ej. <code>http://192.168.1.12:81/</code>).</span>
                </div>
              </li>
              <li class="logic-step-item">
                <span class="logic-step-badge">2</span>
                <div class="logic-step-text">
                  <strong>Instala la app en tu escritorio o pantalla de inicio</strong>
                  <span>Una vez instalada, EDS Bellavista abre en su propia ventana limpia sin barras del navegador y queda anclada al escritorio.</span>
                </div>
              </li>
              <li class="logic-step-item">
                <span class="logic-step-badge">3</span>
                <div class="logic-step-text">
                  <strong>Inicia sesión con tus credenciales de administrador</strong>
                  <span>Digita tu usuario y contraseña. La sesión utiliza token JWT y cuenta con bloqueo temporal automático tras varios intentos fallidos.</span>
                </div>
              </li>
              <li class="logic-step-item">
                <span class="logic-step-badge">4</span>
                <div class="logic-step-text">
                  <strong>Personaliza tu contraseña en el primer ingreso</strong>
                  <span>Haz clic en tu perfil en la esquina superior derecha y selecciona <em>Cambiar contraseña</em>.</span>
                </div>
              </li>
            </ol>
          </section>

          <section class="rules-panel">
            <h4 class="rules-panel-title">Buenas prácticas de seguridad</h4>
            <ul class="rules-panel-list">
              <li>Si ocurre un bloqueo temporal por intentos fallidos, el enlace <strong>soporte técnico operativo</strong> debajo del botón de ingreso muestra los canales directos de WhiteCode.</li>
              <li>Recuerda habilitar los puertos <code>81</code> y <code>8080</code> en el Firewall de Windows del PC principal para que las tablets en el Wi-Fi puedan instalar y abrir la PWA.</li>
            </ul>
          </section>

          ${renderScreenViewer([
            {
              src: 'assets/screens/login.png',
              label: 'Pantalla de acceso',
              caption: 'Inicio de sesión institucional de EDS Bellavista en producción con acceso directo a soporte técnico operativo.'
            }
          ])}
        </div>

        ${hasPwaVideo ? `<div class="module-col-right">${renderReelCard(pwaSectionForReel)}</div>` : ''}
      </div>
    `;
  }

  /* ========================================================================
     VISOR MULTI-CAPTURA CON TABS SUBRAYADAS (ESTILO APP REAL)
     ======================================================================== */

  function renderScreenViewer(screens) {
    if (!screens || screens.length === 0) return '';
    const first = screens[0];
    const hasTabs = screens.length > 1;
    const tabsHtml = hasTabs
      ? `<div class="screen-tabs" role="tablist">
          ${screens
            .map(
              (s, i) => `
              <button type="button" class="screen-tab-btn ${i === 0 ? 'is-active' : ''}" role="tab"
                aria-selected="${i === 0 ? 'true' : 'false'}"
                data-screen-src="${escapeHtml(s.src)}"
                data-screen-caption="${escapeHtml(s.caption)}">
                ${escapeHtml(s.label)}
              </button>`
            )
            .join('')}
         </div>`
      : `<span class="screen-single-title">${escapeHtml(first.label)}</span>`;

    return `
      <div class="screen-card" data-screen-viewer>
        <div class="screen-card-bar">
          ${tabsHtml}
          <span class="screen-zoom-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            Ampliar
          </span>
        </div>
        <button type="button" class="screen-figure-btn" data-open-lightbox
          data-lightbox-src="${escapeHtml(first.src)}"
          data-lightbox-caption="${escapeHtml(first.caption)}"
          aria-label="Ampliar captura: ${escapeHtml(first.caption)}">
          <img src="${escapeHtml(first.src)}" alt="${escapeHtml(first.caption)}" loading="lazy">
        </button>
        <div class="screen-caption" data-screen-caption-el>${escapeHtml(first.caption)}</div>
      </div>
    `;
  }

  /* ========================================================================
     MÓDULOS DE CAPACITACIÓN (PASOS 1-6, PANEL, TURNOS, RESULTADOS, CONFIG)
     ======================================================================== */

  function renderModule(sec) {
    const stepsHtml = (sec.steps || [])
      .map(
        (step, idx) => `
        <li class="logic-step-item">
          <span class="logic-step-badge">${idx + 1}</span>
          <div class="logic-step-text">
            <strong>${escapeHtml(step.title)}</strong>
            <span>${escapeHtml(step.desc)}</span>
          </div>
        </li>`
      )
      .join('');

    const rulesHtml = (sec.rules || []).map(r => `<li>${escapeHtml(r)}</li>`).join('');

    return `
      ${renderSectionHeader(sec)}

      <div class="module-layout">
        <div class="module-col-left">
          <section class="p-card">
            <h3 class="p-card-title">Lógica operativa del módulo</h3>
            <p class="card-body-copy" style="margin-bottom:1.15rem;">${escapeHtml(sec.whatItDoes)}</p>
            <ol class="logic-steps">${stepsHtml}</ol>
          </section>

          <section class="rules-panel">
            <h4 class="rules-panel-title">Reglas de negocio clave</h4>
            <ul class="rules-panel-list">${rulesHtml}</ul>
          </section>

          ${renderScreenViewer(sec.screens)}
        </div>

        <div class="module-col-right">
          ${renderReelCard(sec)}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     VIDEOTECA DE CÁPSULAS (FORMATO PANORÁMICO 16:9, SIN PILLS FLOTANTES)
     ======================================================================== */

  function renderReelsGallery(sec) {
    const includePwa = Boolean((REELS['pwa-acceso'] || '').trim());
    const videoSections = [
      ...(includePwa ? [SECTIONS['pwa-acceso']] : []),
      ...TRACKABLE_MODULE_IDS.map(id => SECTIONS[id])
    ].filter(Boolean);

    const filtered = videoSections.filter(item => {
      if (galleryFilter === 'all') return true;
      if (galleryFilter === 'inicio') return item.id === 'pwa-acceso' || item.reelFilter === 'inicio';
      return item.reelFilter === galleryFilter;
    });

    const cardsHtml = filtered
      .map(item => {
        const poster = item.screens && item.screens[0] ? item.screens[0].src : 'assets/screens/login.png';
        const hasVideo = Boolean((REELS[item.id] || '').trim());
        const duration = item.duration || '50 seg';
        const thumbInner = `
          <img src="${escapeHtml(poster)}" alt="${escapeHtml(item.shortTitle)}" loading="lazy">
          <div class="reel-placeholder-top">
            <span class="reel-meta-label">${hasVideo ? 'Disponible' : 'Próximamente'}</span>
            <span class="reel-duration-text">${escapeHtml(duration)}</span>
          </div>
          <div class="reel-play-ring" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
          </div>
          <span class="reel-gallery-cat">${escapeHtml(item.category)}</span>
        `;
        const thumbHtml = hasVideo
          ? `<button type="button" class="reel-gallery-thumb" data-open-reel-modal="${item.id}"
               aria-label="Reproducir cápsula: ${escapeHtml(item.shortTitle)}">${thumbInner}</button>`
          : `<a href="#${item.id}" class="reel-gallery-thumb">${thumbInner}</a>`;

        return `
          <article class="reel-gallery-card">
            ${thumbHtml}
            <a href="#${item.id}" class="reel-gallery-info">
              <h3>${escapeHtml(item.shortTitle)}</h3>
              <p>Ver guía paso a paso →</p>
            </a>
          </article>
        `;
      })
      .join('');

    const filters = [
      { id: 'all', label: `Todas (${videoSections.length})` },
      { id: 'inicio', label: includePwa ? 'Acceso e Inicio' : 'Inicio' },
      { id: 'jornada', label: 'Jornada Diaria (Pasos 1–6)' },
      { id: 'gestion', label: 'Personal, Resultados y Config.' }
    ];

    return `
      ${renderSectionHeader(sec)}

      <div class="underline-tabs" role="tablist" aria-label="Filtrar cápsulas de video">
        ${filters
          .map(
            f => `
            <button type="button" class="underline-tab ${galleryFilter === f.id ? 'is-active' : ''}"
              role="tab" aria-selected="${galleryFilter === f.id ? 'true' : 'false'}"
              data-gallery-filter="${f.id}">${escapeHtml(f.label)}</button>`
          )
          .join('')}
      </div>

      <div class="reels-gallery-grid">${cardsHtml}</div>
    `;
  }

  /* ========================================================================
     CHECKLIST DE VALIDACIÓN Y SOPORTE
     ======================================================================== */

  function renderSupport(sec) {
    const items = window.EDS_CHECKLIST_ITEMS || [];
    const checkedCount = items.filter(i => checkedChecklist.has(i.id)).length;
    const pct = items.length > 0 ? Math.round((checkedCount / items.length) * 100) : 0;

    const checklistHtml = items
      .map(item => {
        const checked = checkedChecklist.has(item.id);
        return `
          <label class="checklist-item ${checked ? 'is-checked' : ''}">
            <input type="checkbox" data-checklist-id="${item.id}" ${checked ? 'checked' : ''}>
            <div>
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.detail)}</span>
            </div>
          </label>
        `;
      })
      .join('');

    return `
      ${renderSectionHeader(sec)}

      <div class="p-card" style="margin-bottom:1.25rem;">
        <div class="checklist-card-head">
          <div>
            <h3 class="p-card-title" style="margin-bottom:0.15rem;">Avance de validación operativa con el cliente</h3>
            <span class="checklist-counter">${checkedCount} de ${items.length} puntos verificados (${pct}%)</span>
          </div>
          <button type="button" class="portal-btn portal-btn-secondary portal-btn-sm" id="btn-reset-checklist">Reiniciar checklist</button>
        </div>
        <div class="checklist-progress-track">
          <div class="checklist-progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="checklist-list">${checklistHtml}</div>
      </div>

      <div class="two-col-grid">
        <section class="p-card">
          <h3 class="p-card-title">Soporte técnico WhiteCode</h3>
          <p class="card-body-copy" style="margin-bottom:1.1rem;">
            Acompañamiento técnico para puesta en marcha, dudas de operación diaria, respaldos y actualizaciones de la
            estación de servicio.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a href="mailto:${escapeHtml(CONFIG.supportEmail || 'jfportilla@unicauca.edu.co')}" class="portal-btn portal-btn-brand portal-btn-sm">
              Escribir a Soporte
            </a>
            <a href="../index.html#contacto" class="portal-btn portal-btn-secondary portal-btn-sm">
              Formulario WhiteCode
            </a>
          </div>
        </section>

        <section class="p-card">
          <h3 class="p-card-title">Recursos del proyecto</h3>
          <p class="card-body-copy" style="margin-bottom:1.1rem;">
            Acceso directo al código fuente, historial de versiones, instalador Windows y guion detallado de validación
            E2E en el repositorio oficial.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a href="${escapeHtml(CONFIG.repoUrl || '#')}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-secondary portal-btn-sm">
              Repositorio GitHub
            </a>
            <a href="#instalacion" class="portal-btn portal-btn-ghost portal-btn-sm">
              Ir a Instalación →
            </a>
          </div>
        </section>
      </div>
    `;
  }

  /* ========================================================================
     NAVEGACIÓN PRINCIPAL Y PAGINADOR
     ======================================================================== */

  function renderCurrentSection(preserveScroll = false) {
    const stage = document.getElementById('portal-stage');
    const sec = SECTIONS[currentSectionId] || SECTIONS.resumen;
    if (!stage || !sec) return;

    const prevScrollY = window.scrollY;
    let html = '';
    switch (sec.type) {
      case 'overview':
        html = renderOverview(sec);
        break;
      case 'architecture':
        html = renderArchitecture(sec);
        break;
      case 'team':
        html = renderTeam(sec);
        break;
      case 'install':
        html = renderInstall(sec);
        break;
      case 'pwa':
        html = renderPwaAccess(sec);
        break;
      case 'reels-gallery':
        html = renderReelsGallery(sec);
        break;
      case 'support':
        html = renderSupport(sec);
        break;
      default:
        html = renderModule(sec);
        break;
    }

    if (!preserveScroll) {
      stage.style.animation = 'none';
      void stage.offsetWidth;
      stage.style.animation = '';
    }
    stage.innerHTML = html;

    renderPager();
    const searchInput = document.getElementById('sidebar-search');
    renderSidebar(searchInput ? searchInput.value : '');
    window.scrollTo({ top: preserveScroll ? prevScrollY : 0, behavior: 'instant' });
  }

  function renderPager() {
    const pager = document.getElementById('stage-pager');
    if (!pager) return;
    const idx = ORDERED_IDS.indexOf(currentSectionId);
    const prev = idx > 0 ? SECTIONS[ORDERED_IDS[idx - 1]] : null;
    const next = idx >= 0 && idx < ORDERED_IDS.length - 1 ? SECTIONS[ORDERED_IDS[idx + 1]] : null;

    pager.innerHTML = `
      ${
        prev
          ? `<a href="#${prev.id}" class="pager-link">
               <span class="pager-dir">← Anterior</span>
               <span class="pager-title">${escapeHtml(prev.shortTitle)}</span>
             </a>`
          : '<div></div>'
      }
      ${
        next
          ? `<a href="#${next.id}" class="pager-link pager-link--next">
               <span class="pager-dir">Siguiente →</span>
               <span class="pager-title">${escapeHtml(next.shortTitle)}</span>
             </a>`
          : '<div></div>'
      }
    `;
  }

  function navigateTo(sectionId, updateHash = true) {
    const target = SECTIONS[sectionId] ? sectionId : 'resumen';
    currentSectionId = target;
    closeReelModal();
    if (updateHash && window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    closeMobileDrawer();
    renderCurrentSection();
  }

  /* ========================================================================
     MODALES (LIGHTBOX, REPRODUCTOR Y AYUDA DE VIDEO) Y DRAWER MÓVIL
     ======================================================================== */

  function openLightbox(src, caption) {
    const scrim = document.getElementById('screen-lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!scrim || !img || !cap) return;
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    scrim.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const scrim = document.getElementById('screen-lightbox');
    if (scrim && !scrim.hidden) {
      scrim.hidden = true;
      document.body.style.overflow = '';
    }
  }

  function openReelHelp(sectionId) {
    const modal = document.getElementById('reel-help-modal');
    const snippet = document.getElementById('reel-help-snippet');
    if (!modal || !snippet) return;
    snippet.textContent = `window.EDS_REEL_VIDEOS = {\n  // ...\n  '${sectionId}': 'assets/videos/${sectionId}.mp4',\n};`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeReelHelp() {
    const modal = document.getElementById('reel-help-modal');
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  let lastReelFocus = null;

  function openReelModal(sectionId) {
    const modal = document.getElementById('reel-modal');
    const stage = document.getElementById('reel-modal-stage');
    const titleEl = document.getElementById('reel-modal-title');
    const section = SECTIONS[sectionId];
    const rawUrl = (REELS[sectionId] || '').trim();
    if (!modal || !stage || !section || !rawUrl) return;

    const player = resolveEmbedHtml(rawUrl, section.shortTitle, { autoplay: true, controls: true });
    if (!player) return;

    lastReelFocus = document.activeElement;
    stage.innerHTML = player;

    const video = stage.querySelector('video');
    if (video) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
    }

    if (titleEl) titleEl.textContent = section.title || section.shortTitle || 'Capacitación';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('btn-close-reel-modal');
    if (closeBtn) closeBtn.focus();
  }

  function closeReelModal() {
    const modal = document.getElementById('reel-modal');
    const stage = document.getElementById('reel-modal-stage');
    if (!modal || modal.hidden) return;
    if (stage) {
      stage.querySelectorAll('video').forEach(video => {
        video.pause();
        video.removeAttribute('src');
        video.load();
      });
      stage.innerHTML = '';
    }
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastReelFocus && typeof lastReelFocus.focus === 'function') lastReelFocus.focus();
    lastReelFocus = null;
  }

  function toggleMobileDrawer(forceOpen) {
    const sidebar = document.getElementById('portal-sidebar');
    const scrim = document.getElementById('sidebar-scrim');
    const btn = document.getElementById('btn-toggle-sidebar');
    if (!sidebar || !scrim) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !sidebar.classList.contains('is-open');
    sidebar.classList.toggle('is-open', willOpen);
    scrim.classList.toggle('is-open', willOpen);
    if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function closeMobileDrawer() {
    toggleMobileDrawer(false);
  }

  /* ========================================================================
     EVENTOS Y ARRANQUE
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    const versionEl = document.getElementById('topbar-version');
    if (versionEl && CONFIG.version) versionEl.textContent = CONFIG.version;
    const repoLink = document.getElementById('topbar-repo-link');
    if (repoLink && CONFIG.repoUrl) repoLink.href = CONFIG.repoUrl;

    const initialHash = window.location.hash.replace(/^#/, '');
    currentSectionId = SECTIONS[initialHash] ? initialHash : 'resumen';
    renderCurrentSection();

    window.addEventListener('hashchange', () => {
      const id = window.location.hash.replace(/^#/, '');
      if (SECTIONS[id] && id !== currentSectionId) {
        navigateTo(id, false);
      }
    });

    const searchInput = document.getElementById('sidebar-search');
    if (searchInput) {
      searchInput.addEventListener('input', e => renderSidebar(e.target.value));
    }

    const drawerBtn = document.getElementById('btn-toggle-sidebar');
    const scrim = document.getElementById('sidebar-scrim');
    if (drawerBtn) drawerBtn.addEventListener('click', () => toggleMobileDrawer());
    if (scrim) scrim.addEventListener('click', closeMobileDrawer);

    const closeLbBtn = document.getElementById('btn-close-lightbox');
    const lbScrim = document.getElementById('screen-lightbox');
    if (closeLbBtn) closeLbBtn.addEventListener('click', closeLightbox);
    if (lbScrim) lbScrim.addEventListener('click', e => { if (e.target === lbScrim) closeLightbox(); });

    const closeHelpBtn = document.getElementById('btn-close-reel-help');
    const helpScrim = document.getElementById('reel-help-modal');
    if (closeHelpBtn) closeHelpBtn.addEventListener('click', closeReelHelp);
    if (helpScrim) helpScrim.addEventListener('click', e => { if (e.target === helpScrim) closeReelHelp(); });

    const closeReelModalBtn = document.getElementById('btn-close-reel-modal');
    const reelModalScrim = document.getElementById('reel-modal');
    if (closeReelModalBtn) closeReelModalBtn.addEventListener('click', closeReelModal);
    if (reelModalScrim) reelModalScrim.addEventListener('click', e => { if (e.target === reelModalScrim) closeReelModal(); });

    document.addEventListener('loadedmetadata', e => {
      const video = e.target;
      if (!(video instanceof HTMLVideoElement) || !video.classList.contains('reel-video-el')) return;
      if (!video.videoWidth || !video.videoHeight) return;
      const viewport = video.closest('.reel-viewport');
      if (!viewport) return;
      const vertical = video.videoWidth / video.videoHeight < 0.95;
      viewport.classList.toggle('is-vertical', vertical);
    }, true);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeReelHelp();
        closeReelModal();
        closeMobileDrawer();
      }
    });

    document.addEventListener('click', e => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const id = anchor.getAttribute('href').slice(1);
        if (SECTIONS[id]) {
          e.preventDefault();
          navigateTo(id, true);
          return;
        }
      }

      const tabBtn = target.closest('[data-screen-src]');
      if (tabBtn) {
        const viewer = tabBtn.closest('[data-screen-viewer]');
        if (!viewer) return;
        const src = tabBtn.getAttribute('data-screen-src');
        const caption = tabBtn.getAttribute('data-screen-caption') || '';
        viewer.querySelectorAll('[data-screen-src]').forEach(btn => {
          btn.classList.toggle('is-active', btn === tabBtn);
          btn.setAttribute('aria-selected', btn === tabBtn ? 'true' : 'false');
        });
        const figureBtn = viewer.querySelector('[data-open-lightbox]');
        const img = viewer.querySelector('[data-open-lightbox] img');
        const capEl = viewer.querySelector('[data-screen-caption-el]');
        if (img && src) {
          img.src = src;
          img.alt = caption;
        }
        if (figureBtn && src) {
          figureBtn.setAttribute('data-lightbox-src', src);
          figureBtn.setAttribute('data-lightbox-caption', caption);
        }
        if (capEl) capEl.textContent = caption;
        return;
      }

      const lbBtn = target.closest('[data-open-lightbox]');
      if (lbBtn) {
        openLightbox(
          lbBtn.getAttribute('data-lightbox-src') || '',
          lbBtn.getAttribute('data-lightbox-caption') || ''
        );
        return;
      }

      const helpBtn = target.closest('[data-open-reel-help]');
      if (helpBtn) {
        openReelHelp(helpBtn.getAttribute('data-open-reel-help') || '');
        return;
      }

      const reelModalBtn = target.closest('[data-open-reel-modal]');
      if (reelModalBtn) {
        e.preventDefault();
        openReelModal(reelModalBtn.getAttribute('data-open-reel-modal') || '');
        return;
      }

      const doneBtn = target.closest('[data-toggle-done]');
      if (doneBtn) {
        const id = doneBtn.getAttribute('data-toggle-done');
        if (id) {
          if (completedModules.has(id)) {
            completedModules.delete(id);
            showToast('Módulo desmarcado');
          } else {
            completedModules.add(id);
            showToast('Módulo marcado como revisado');
          }
          saveSet(STORAGE_COMPLETED_KEY, completedModules);
          renderCurrentSection(true);
        }
        return;
      }

      const filterBtn = target.closest('[data-gallery-filter]');
      if (filterBtn) {
        galleryFilter = filterBtn.getAttribute('data-gallery-filter') || 'all';
        renderCurrentSection(true);
        return;
      }

      const instTabBtn = target.closest('[data-installer-tab]');
      if (instTabBtn) {
        installerServiceTab = instTabBtn.getAttribute('data-installer-tab') || 'running';
        renderCurrentSection(true);
        return;
      }

      const pwaBrowserBtn = target.closest('[data-pwa-browser]');
      if (pwaBrowserBtn) {
        pwaBrowserTab = pwaBrowserBtn.getAttribute('data-pwa-browser') || 'chrome';
        renderCurrentSection(true);
        return;
      }

      const copyBtn = target.closest('[data-copy]');
      if (copyBtn) {
        const text = copyBtn.getAttribute('data-copy') || '';
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(() => showToast(`Copiado: ${text}`));
        }
        return;
      }

      if (target.closest('#btn-reset-checklist')) {
        checkedChecklist.clear();
        saveSet(STORAGE_CHECKLIST_KEY, checkedChecklist);
        showToast('Checklist reiniciado');
        renderCurrentSection(true);
      }
    });

    document.addEventListener('change', e => {
      const target = e.target;
      if (target instanceof HTMLInputElement && target.hasAttribute('data-checklist-id')) {
        const id = target.getAttribute('data-checklist-id');
        if (!id) return;
        if (target.checked) {
          checkedChecklist.add(id);
        } else {
          checkedChecklist.delete(id);
        }
        saveSet(STORAGE_CHECKLIST_KEY, checkedChecklist);
        renderCurrentSection(true);
      }
    });
  });
})();
