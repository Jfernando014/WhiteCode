/**
 * WHITECODE — MOTOR INTERACTIVO DEL PORTAL EDS BELLAVISTA
 * - Navegación por menú aside + URL hash (#instalacion, #paso-2, etc.)
 * - Búsqueda instantánea en el sidebar
 * - Reproductor vertical 9:16 estilo Reel/TikTok (MP4, YouTube Shorts, Drive, TikTok o Storyboard)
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
      return `<span class="sidebar-link-icon" style="display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:800;border-radius:50%;border:1.5px solid currentColor;">${escapeHtml(section.stepNum)}</span>`;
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
     SIDEBAR Y PROGRESO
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
          const hasReel = sec.type === 'module' || sec.id === 'pwa-acceso';
          const videoReady = Boolean((REELS[sec.id] || '').trim());

          return `
            <li>
              <a href="#${sec.id}" class="sidebar-link ${isActive ? 'is-active' : ''}" data-section="${sec.id}"
                aria-current="${isActive ? 'page' : 'false'}">
                ${iconFor(sec)}
                <span class="sidebar-link-label">${escapeHtml(sec.shortTitle)}</span>
                ${
                  isDone
                    ? '<svg class="sidebar-link-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Revisado"><polyline points="20 6 9 17 4 12"/></svg>'
                    : hasReel
                      ? `<span class="sidebar-reel-badge">${videoReady ? 'REEL' : '9:16'}</span>`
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
     RESOLUTOR DE VIDEO 9:16 (MP4, YOUTUBE SHORTS, DRIVE, TIKTOK O STORYBOARD)
     ======================================================================== */

  function resolveEmbedHtml(rawUrl, title) {
    const url = (rawUrl || '').trim();
    if (!url) return null;

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      return `<video class="reel-video-el" src="${escapeHtml(url)}" controls playsinline preload="metadata"></video>`;
    }

    // YouTube / YouTube Shorts
    const ytMatch = url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (ytMatch) {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="Reel ${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    // Google Drive
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
      const embedUrl = `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="Reel ${escapeHtml(title)}" allow="autoplay" allowfullscreen></iframe>`;
    }

    // TikTok
    const tiktokMatch = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
    if (tiktokMatch) {
      const embedUrl = `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`;
      return `<iframe class="reel-iframe" src="${embedUrl}" title="TikTok ${escapeHtml(title)}" allowfullscreen></iframe>`;
    }

    // Fallback enlace externo
    return `
      <div class="reel-placeholder">
        <div class="reel-placeholder-center" style="margin:auto;">
          <div class="reel-play-ring">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </div>
          <h4>Video de capacitación listo</h4>
          <p style="margin-bottom:1rem;">Abre la cápsula vertical en una pestaña dedicada.</p>
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-sm btn-hero-light">Ver Reel ahora</a>
        </div>
      </div>
    `;
  }

  function renderReelCard(section) {
    const rawUrl = REELS[section.id] || '';
    const embed = resolveEmbedHtml(rawUrl, section.shortTitle);
    const posterSrc = section.screens && section.screens[0] ? section.screens[0].src : 'assets/screens/panel-principal.png';
    const isDone = completedModules.has(section.id);
    const storyboardItems = (section.storyboard || [])
      .map(step => `<li>${escapeHtml(step)}</li>`)
      .join('');

    const viewportContent = embed
      ? embed
      : `
        <div class="reel-placeholder">
          <img src="${escapeHtml(posterSrc)}" alt="" class="reel-placeholder-bg" aria-hidden="true">
          <div class="reel-placeholder-top">
            <span class="reel-pill"><span class="dot"></span>Reel 9:16</span>
            <span class="reel-duration">${escapeHtml(section.duration || '50 seg')}</span>
          </div>
          <div class="reel-placeholder-center">
            <div class="reel-play-ring" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
            </div>
            <h4>Cápsula: ${escapeHtml(section.shortTitle)}</h4>
            <p>Espacio listo para el Reel / TikTok del equipo WhiteCode</p>
          </div>
          <div class="reel-placeholder-bottom">
            ${
              storyboardItems
                ? `<div class="reel-storyboard">
                     <div class="reel-storyboard-title">Guion sugerido para grabar</div>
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

    return `
      <div class="reel-frame">
        <div class="reel-viewport">${viewportContent}</div>
        <div class="reel-meta-footer">
          <span>${embed ? 'Video conectado · 9:16' : 'Formato Reel / TikTok'}</span>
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
     RENDERIZADORES DE CADA TIPO DE VISTA
     ======================================================================== */

  function renderSectionHeader(sec) {
    return `
      <header class="section-head">
        <div class="section-meta-row">
          <span class="meta-chip"><span class="dot"></span>${escapeHtml(sec.category)}</span>
          ${sec.route ? `<span class="route-chip">Ruta en app: ${escapeHtml(sec.route)}</span>` : ''}
        </div>
        <h1>${escapeHtml(sec.title)}</h1>
        <p class="section-lead">${escapeHtml(sec.lead)}</p>
      </header>
    `;
  }

  function renderOverview(sec) {
    return `
      ${renderSectionHeader(sec)}
      <div class="overview-hero">
        <h2>Control diario confiable para la operación de EDS Primax Bellavista</h2>
        <p>
          Diseñada específicamente para el administrador de la estación en Popayán, esta PWA reemplaza planillas en
          papel y archivos sueltos por un cierre guiado de 6 pasos con validación automática de descuadres, aforo físico
          de tanques, fondo de ahorro, incentivos y exportación directa a Excel y PowerPoint.
        </p>
        <div class="overview-hero-actions">
          <a href="#instalacion" class="portal-btn btn-hero-light">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Guía de Instalación (Paso a Paso)</span>
          </a>
          <a href="#paso-1" class="portal-btn btn-hero-outline">Iniciar Capacitación (Paso 1 → 6)</a>
          <a href="#galeria-reels" class="portal-btn btn-hero-outline">Ver Galería de Reels</a>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-value">6 Pasos</span>
          <span class="kpi-label">Jornada guiada</span>
          <span class="kpi-sub">Desde personal hasta cierre inmutable</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">9 Módulos</span>
          <span class="kpi-label">Spring Modulith</span>
          <span class="kpi-sub">Clean Architecture + bus de eventos</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">2.511</span>
          <span class="kpi-label">Pruebas en CI</span>
          <span class="kpi-sub">1.951 back · 557 front · 3 E2E</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">48</span>
          <span class="kpi-label">Migraciones Flyway</span>
          <span class="kpi-sub">PostgreSQL 16 + seed operativo real</span>
        </div>
      </div>

      <div class="two-col-grid">
        <section class="p-card">
          <h3 class="p-card-title">Qué resuelve en la operación real</h3>
          <ul class="feature-bullet-list">
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Centraliza Planilla 289, vales, Credibanco, QR Redeban, Puntos Colombia y caja Dominus en un solo flujo.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Convierte las mediciones con vara en pista (cm) a galones exactos mediante tablas de aforo configurables.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Calcula automáticamente aportes al fondo de ahorro, horas trabajadas, incentivos por aditivos y alertas de autonomía.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Exporta los libros Excel oficiales del día y balances ejecutivos sin digitar doble información.</span></li>
          </ul>
        </section>

        <section class="p-card">
          <h3 class="p-card-title">Cómo aprovechar este portal</h3>
          <ul class="feature-bullet-list">
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Instalación:</strong> Descarga el instalador de Windows y sigue el paso a paso visual para PC y tablet.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Capacitación rápida:</strong> Cada módulo del menú lateral trae la lógica explicada, captura ampliable y su video Reel 9:16.</span></li>
            <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span><strong>Seguimiento interactivo:</strong> Marca cada módulo como revisado y usa el Checklist de validación durante la sesión con el cliente.</span></li>
          </ul>
        </section>
      </div>

      ${renderScreenViewer([
        {
          src: 'assets/screens/panel-principal.png',
          label: 'Panel Principal',
          caption: 'Pantalla principal de EDS Primax Bellavista en ejecución real.'
        },
        {
          src: 'assets/screens/paso6-cierre.png',
          label: 'Cierre de Jornada',
          caption: 'Paso 6: resumen consolidado de la jornada, variación física y descargas Excel.'
        },
        {
          src: 'assets/screens/rendimiento.png',
          label: 'Rendimiento',
          caption: 'Analítica de vendedores comparando turnos equivalentes frente al promedio de la estación.'
        }
      ])}
    `;
  }

  function renderArchitecture(sec) {
    const modulesHtml = (window.EDS_ARCH_MODULES || [])
      .map(
        m => `
        <div class="arch-module-card">
          <span class="arch-module-code">${escapeHtml(m.code)}</span>
          <h4>${escapeHtml(m.name)}</h4>
          <p>${escapeHtml(m.desc)}</p>
        </div>`
      )
      .join('');

    const listenersHtml = (window.EDS_EVENT_LISTENERS || [])
      .map(
        l => `
        <div class="listener-pill">
          <strong>${escapeHtml(l.module)}</strong>
          <span><b>${escapeHtml(l.title)}:</b> ${escapeHtml(l.desc)}</span>
        </div>`
      )
      .join('');

    return `
      ${renderSectionHeader(sec)}

      <div class="three-col-grid">
        <div class="p-card">
          <h3 class="p-card-title">Backend · Java 21</h3>
          <p style="font-size:0.88rem;color:var(--text-secondary);">
            Spring Boot 3.2, Spring Modulith, Clean Architecture estricta (<code>api / domain / infrastructure</code>),
            aritmética financiera <code>BigDecimal</code>, JWT stateless y Apache POI para Excel/PPTX.
          </p>
        </div>
        <div class="p-card">
          <h3 class="p-card-title">Frontend · Angular 21 PWA</h3>
          <p style="font-size:0.88rem;color:var(--text-secondary);">
            Feature-Sliced Design + Atomic Design, Signals y <code>OnPush</code>, Service Worker PWA instalable en PC y
            tablet, generación local de PDF y pruebas unitarias Vitest + E2E Playwright.
          </p>
        </div>
        <div class="p-card">
          <h3 class="p-card-title">Datos & DevOps</h3>
          <p style="font-size:0.88rem;color:var(--text-secondary);">
            PostgreSQL 16 con 48 migraciones secuenciales Flyway (<code>V1</code>–<code>V48</code>), contenedores Docker
            Compose, instalador Windows <code>GasStationControlSetup.exe</code> y CI en GitHub Actions.
          </p>
        </div>
      </div>

      <section class="event-bus-box">
        <h3>Bus interno de eventos · JournalClosedEvent (Spring Modulith)</h3>
        <p>
          Cuando el administrador cierra la jornada en el Paso 6, el módulo <code>sales</code> bloquea los registros en
          solo lectura y publica un evento transaccional duradero que actualiza 5 módulos desacoplados sin intervención manual:
        </p>
        <div class="event-listeners-grid">${listenersHtml}</div>
      </section>

      <h3 style="font-size:1.1rem;margin-bottom:0.85rem;">Módulos del Monolito Modular (verificados con ArchUnit / Modulith)</h3>
      <div class="arch-modules-grid">${modulesHtml}</div>
    `;
  }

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

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-value">1.951</span>
          <span class="kpi-label">Pruebas Backend</span>
          <span class="kpi-sub">Unitarias, JPA Testcontainers e Integración</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">557</span>
          <span class="kpi-label">Pruebas Frontend</span>
          <span class="kpi-sub">89 suites Vitest + 5 pruebas PWA</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">3 E2E</span>
          <span class="kpi-label">Flujos Playwright</span>
          <span class="kpi-sub">Cierre, Restablecer e Incentivos en CI</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-value">100%</span>
          <span class="kpi-label">Límites Modulith</span>
          <span class="kpi-sub">Validación arquitectónica en cada PR</span>
        </div>
      </div>

      <h3 style="font-size:1.1rem;margin-bottom:0.85rem;">Integrantes WhiteCode — Universidad del Cauca (FIET)</h3>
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

  function renderInstall(sec) {
    const installerUrl = CONFIG.installerUrl || '#';
    const installerName = CONFIG.installerFileName || 'GasStationControlSetup.exe';

    return `
      ${renderSectionHeader(sec)}

      <div class="download-banner">
        <div class="download-banner-info">
          <div class="download-icon-box" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </div>
          <div>
            <h2>${escapeHtml(installerName)}</h2>
            <p>Instalador oficial para Windows 10 / 11 · Versión ${escapeHtml(CONFIG.version || 'v1.0.0')} · WhiteCode</p>
          </div>
        </div>
        <div class="download-banner-actions">
          <a href="${escapeHtml(installerUrl)}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Descargar Instalador</span>
          </a>
          <a href="${escapeHtml(CONFIG.repoUrl || '#')}" target="_blank" rel="noopener noreferrer" class="portal-btn portal-btn-secondary">
            <span>Ver Releases en GitHub</span>
          </a>
        </div>
      </div>

      <div class="req-strip">
        <span class="req-pill">Windows 10 / 11 (64-bit)</span>
        <span class="req-pill">8 GB RAM recomendados</span>
        <span class="req-pill">Docker Desktop instalado</span>
        <span class="req-pill">Google Chrome o Microsoft Edge</span>
        <span class="req-pill">Red Wi-Fi / LAN compartida (para tablet)</span>
      </div>

      <div class="install-flow">
        <article class="install-step-card">
          <div class="install-step-num">1</div>
          <div class="install-step-body">
            <h3>Descarga el instalador oficial y verifica Docker Desktop</h3>
            <p>
              Descarga <strong>${escapeHtml(installerName)}</strong> en el computador principal de la oficina de la
              estación. Asegúrate de tener <strong>Docker Desktop</strong> abierto y en estado <em>Engine running</em>
              antes de iniciar los servicios por primera vez.
            </p>
            <div class="install-step-visual">
              <div class="install-visual-diagram">
                <span class="diagram-node diagram-node--accent">1. Descargar .exe</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node">2. Abrir Docker Desktop</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node">3. Estado «Engine running»</span>
              </div>
            </div>
          </div>
        </article>

        <article class="install-step-card">
          <div class="install-step-num">2</div>
          <div class="install-step-body">
            <h3>Ejecuta el asistente de instalación paso a paso</h3>
            <p>
              Haz doble clic sobre <code>${escapeHtml(installerName)}</code>. Si Windows SmartScreen muestra un aviso
              por ser una aplicación interna, pulsa <strong>Más información → Ejecutar de todas formas</strong>. Sigue
              las pantallas <em>Siguiente → Instalar → Finalizar</em>.
            </p>
            <div class="install-step-visual">
              <div class="install-visual-diagram">
                <span class="diagram-node">Doble clic en Setup</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node">Elegir carpeta destino</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node">Crear acceso directo</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node diagram-node--accent">Finalizar</span>
              </div>
            </div>
          </div>
        </article>

        <article class="install-step-card">
          <div class="install-step-num">3</div>
          <div class="install-step-body">
            <h3>Inicia la plataforma desde el acceso directo del escritorio</h3>
            <p>
              Abre el acceso directo <strong>EDS Bellavista</strong>. El arranque inicial descarga e inicializa la base
              de datos PostgreSQL 16 con todas las migraciones Flyway (tarda 1 a 2 minutos solo la primera vez).
            </p>
            <div class="copy-cmd-row">
              <code>http://localhost:4200</code>
              <button type="button" class="btn-copy-mini" data-copy="http://localhost:4200">Copiar URL</button>
            </div>
          </div>
        </article>

        <article class="install-step-card">
          <div class="install-step-num">4</div>
          <div class="install-step-body">
            <h3>Conecta la tablet de pista en la misma red Wi-Fi (LAN)</h3>
            <p>
              Para medir tanques directamente desde la pista con la tablet, averigua la IP local del PC de oficina con
              el siguiente comando en Símbolo del sistema y ábrela desde el navegador de la tablet en el puerto <code>4200</code>:
            </p>
            <div class="copy-cmd-row">
              <code>ipconfig</code>
              <button type="button" class="btn-copy-mini" data-copy="ipconfig">Copiar</button>
            </div>
            <div class="install-step-visual">
              <div class="install-visual-diagram">
                <span class="diagram-node">PC Oficina (Ej. 192.168.1.25)</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node">Mismo Wi-Fi de la EDS</span>
                <span class="diagram-arrow">→</span>
                <span class="diagram-node diagram-node--accent">Tablet: http://192.168.1.25:4200</span>
              </div>
            </div>
          </div>
        </article>

        <article class="install-step-card">
          <div class="install-step-num">5</div>
          <div class="install-step-body">
            <h3>Verifica que el servidor está en línea e inicia sesión</h3>
            <p>
              Al abrir la dirección verás la pantalla de acceso oficial de <strong>EDS Bellavista</strong>. Continúa a
              la siguiente sección para instalar el acceso directo PWA e ingresar con tu contraseña administrativa.
            </p>
            <div style="margin-top:0.5rem;">
              <a href="#pwa-acceso" class="portal-btn portal-btn-primary portal-btn-sm">Siguiente: Instalar PWA y Primer Acceso →</a>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderPwaAccess(sec) {
    const pwaSectionForReel = {
      ...sec,
      duration: '45 seg',
      screens: [{ src: 'assets/screens/login.png' }],
      storyboard: [
        'Abrir Chrome/Edge en http://localhost:4200 y señalar el ícono de instalar PWA en la barra.',
        'Hacer clic en «Instalar» para abrir la app sin barra de navegador.',
        'Ingresar usuario y contraseña en la pantalla dividida de EDS Bellavista.',
        'Mostrar el menú de perfil superior para cambiar la contraseña inicial.'
      ]
    };

    return `
      ${renderSectionHeader(sec)}

      <div class="module-layout">
        <div class="module-col-left">
          <section class="p-card">
            <h3 class="p-card-title">Paso a paso · Instalar como App (PWA)</h3>
            <ol class="logic-steps">
              <li class="logic-step-item">
                <span class="logic-step-badge">1</span>
                <div class="logic-step-text">
                  <strong>Abre la aplicación en Google Chrome o Microsoft Edge</strong>
                  <span>En el computador entra a <code>http://localhost:4200</code>; en la tablet usa la IP local del PC de oficina.</span>
                </div>
              </li>
              <li class="logic-step-item">
                <span class="logic-step-badge">2</span>
                <div class="logic-step-text">
                  <strong>Pulsa el ícono «Instalar EDS Bellavista»</strong>
                  <span>En PC aparece en el extremo derecho de la barra de direcciones. En tablet Android/iPad usa el menú <em>Agregar a pantalla de inicio</em>.</span>
                </div>
              </li>
              <li class="logic-step-item">
                <span class="logic-step-badge">3</span>
                <div class="logic-step-text">
                  <strong>Inicia sesión con tus credenciales de administrador</strong>
                  <span>Digita tu usuario y contraseña. Por seguridad, la sesión usa token JWT con bloqueo temporal tras múltiples intentos fallidos.</span>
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

          <div class="callout-box">
            <h4>Buenas prácticas de seguridad</h4>
            <ul>
              <li>Si necesitas ayuda por bloqueo temporal, el enlace <strong>soporte técnico operativo</strong> debajo del botón de ingreso muestra los canales directos de WhiteCode.</li>
              <li>Desde el ícono superior de la pantalla de login puedes alternar entre la vista institucional dividida y la vista simplificada en tablet.</li>
            </ul>
          </div>

          ${renderScreenViewer([
            {
              src: 'assets/screens/login.png',
              label: 'Pantalla de acceso',
              caption: 'Inicio de sesión institucional de EDS Bellavista con selector de vista y modal de soporte.'
            }
          ])}
        </div>

        <div class="module-col-right">
          ${renderReelCard(pwaSectionForReel)}
        </div>
      </div>
    `;
  }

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
      : `<span style="font-size:0.8rem;font-weight:700;color:var(--text-primary);">${escapeHtml(first.label)}</span>`;

    return `
      <div class="screen-card" data-screen-viewer>
        <div class="screen-card-bar">
          ${tabsHtml}
          <span class="screen-zoom-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            Clic para ampliar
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
            <p style="font-size:0.93rem;color:var(--text-secondary);margin-bottom:1.15rem;">${escapeHtml(sec.whatItDoes)}</p>
            <ol class="logic-steps">${stepsHtml}</ol>
          </section>

          <div class="callout-box">
            <h4>Reglas de negocio clave</h4>
            <ul>${rulesHtml}</ul>
          </div>

          ${renderScreenViewer(sec.screens)}
        </div>

        <div class="module-col-right">
          ${renderReelCard(sec)}
        </div>
      </div>
    `;
  }

  function renderReelsGallery(sec) {
    const reelSections = [SECTIONS['pwa-acceso'], ...TRACKABLE_MODULE_IDS.map(id => SECTIONS[id])].filter(Boolean);
    const filtered = reelSections.filter(item => {
      if (galleryFilter === 'all') return true;
      if (galleryFilter === 'inicio') return item.id === 'pwa-acceso' || item.reelFilter === 'inicio';
      return item.reelFilter === galleryFilter;
    });

    const cardsHtml = filtered
      .map(item => {
        const poster = item.screens && item.screens[0] ? item.screens[0].src : 'assets/screens/login.png';
        const hasVideo = Boolean((REELS[item.id] || '').trim());
        const duration = item.duration || '45 seg';
        return `
          <a href="#${item.id}" class="reel-gallery-card">
            <div class="reel-gallery-thumb">
              <img src="${escapeHtml(poster)}" alt="${escapeHtml(item.shortTitle)}" loading="lazy">
              <div class="reel-placeholder-top">
                <span class="reel-pill"><span class="dot"></span>${hasVideo ? 'Disponible' : 'Guion listo'}</span>
                <span class="reel-duration">${escapeHtml(duration)}</span>
              </div>
              <div class="reel-play-ring" style="width:46px;height:46px;margin:auto;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
              </div>
              <span style="font-size:0.73rem;color:rgba(255,255,255,0.84);font-weight:600;">${escapeHtml(item.category)}</span>
            </div>
            <div class="reel-gallery-info">
              <h3>${escapeHtml(item.shortTitle)}</h3>
              <p>Abrir guía paso a paso y reproductor 9:16 →</p>
            </div>
          </a>
        `;
      })
      .join('');

    const filters = [
      { id: 'all', label: 'Todos (11)' },
      { id: 'inicio', label: 'Acceso e Inicio' },
      { id: 'jornada', label: 'Jornada Diaria (Pasos 1–6)' },
      { id: 'gestion', label: 'Personal, Resultados y Config.' }
    ];

    return `
      ${renderSectionHeader(sec)}

      <div class="filter-pills" role="tablist" aria-label="Filtrar cápsulas de video">
        ${filters
          .map(
            f => `
            <button type="button" class="filter-pill ${galleryFilter === f.id ? 'is-active' : ''}"
              data-gallery-filter="${f.id}">${escapeHtml(f.label)}</button>`
          )
          .join('')}
      </div>

      <div class="reels-gallery-grid">${cardsHtml}</div>
    `;
  }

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
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.85rem;">
          <div>
            <h3 class="p-card-title" style="margin-bottom:0.15rem;">Avance de validación operativa con el cliente</h3>
            <span style="font-size:0.84rem;color:var(--text-muted);">${checkedCount} de ${items.length} puntos verificados (${pct}%)</span>
          </div>
          <button type="button" class="portal-btn portal-btn-secondary portal-btn-sm" id="btn-reset-checklist">Reiniciar checklist</button>
        </div>
        <div class="sidebar-progress-track" style="height:8px;margin-bottom:1.15rem;">
          <div class="sidebar-progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="checklist-list">${checklistHtml}</div>
      </div>

      <div class="two-col-grid">
        <section class="p-card">
          <h3 class="p-card-title">Soporte técnico WhiteCode</h3>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:1rem;">
            Acompañamiento técnico para puesta en marcha, dudas de operación diaria, respaldos y actualizaciones de la
            estación de servicio.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a href="mailto:${escapeHtml(CONFIG.supportEmail || 'jfportilla@unicauca.edu.co')}" class="portal-btn portal-btn-primary portal-btn-sm">
              Escribir a Soporte
            </a>
            <a href="../index.html#contacto" class="portal-btn portal-btn-secondary portal-btn-sm">
              Formulario WhiteCode
            </a>
          </div>
        </section>

        <section class="p-card">
          <h3 class="p-card-title">Recursos del proyecto</h3>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:1rem;">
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

    // Reinicia animación suave solo al cambiar de sección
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
    if (updateHash && window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    closeMobileDrawer();
    renderCurrentSection();
  }

  /* ========================================================================
     MODALES (LIGHTBOX, AYUDA REEL) Y DRAWER MÓVIL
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
    snippet.textContent = `window.EDS_REEL_VIDEOS = {\n  // ...\n  '${sectionId}': 'https://www.youtube.com/shorts/TU_VIDEO_ID',\n};`;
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

    // Hash inicial
    const initialHash = window.location.hash.replace(/^#/, '');
    currentSectionId = SECTIONS[initialHash] ? initialHash : 'resumen';
    renderCurrentSection();

    window.addEventListener('hashchange', () => {
      const id = window.location.hash.replace(/^#/, '');
      if (SECTIONS[id] && id !== currentSectionId) {
        navigateTo(id, false);
      }
    });

    // Búsqueda en sidebar
    const searchInput = document.getElementById('sidebar-search');
    if (searchInput) {
      searchInput.addEventListener('input', e => renderSidebar(e.target.value));
    }

    // Drawer móvil
    const drawerBtn = document.getElementById('btn-toggle-sidebar');
    const scrim = document.getElementById('sidebar-scrim');
    if (drawerBtn) drawerBtn.addEventListener('click', () => toggleMobileDrawer());
    if (scrim) scrim.addEventListener('click', closeMobileDrawer);

    // Cierre de modales
    const closeLbBtn = document.getElementById('btn-close-lightbox');
    const lbScrim = document.getElementById('screen-lightbox');
    if (closeLbBtn) closeLbBtn.addEventListener('click', closeLightbox);
    if (lbScrim) lbScrim.addEventListener('click', e => { if (e.target === lbScrim) closeLightbox(); });

    const closeHelpBtn = document.getElementById('btn-close-reel-help');
    const helpScrim = document.getElementById('reel-help-modal');
    if (closeHelpBtn) closeHelpBtn.addEventListener('click', closeReelHelp);
    if (helpScrim) helpScrim.addEventListener('click', e => { if (e.target === helpScrim) closeReelHelp(); });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeReelHelp();
        closeMobileDrawer();
      }
    });

    // Delegación global de clics dentro del portal
    document.addEventListener('click', e => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // Navegación interna por hash (#section)
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const id = anchor.getAttribute('href').slice(1);
        if (SECTIONS[id]) {
          e.preventDefault();
          navigateTo(id, true);
          return;
        }
      }

      // Tabs multi-captura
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

      // Lightbox de captura
      const lbBtn = target.closest('[data-open-lightbox]');
      if (lbBtn) {
        openLightbox(
          lbBtn.getAttribute('data-lightbox-src') || '',
          lbBtn.getAttribute('data-lightbox-caption') || ''
        );
        return;
      }

      // Ayuda de vinculación Reel
      const helpBtn = target.closest('[data-open-reel-help]');
      if (helpBtn) {
        openReelHelp(helpBtn.getAttribute('data-open-reel-help') || '');
        return;
      }

      // Marcar módulo como visto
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

      // Filtros de galería de Reels
      const filterBtn = target.closest('[data-gallery-filter]');
      if (filterBtn) {
        galleryFilter = filterBtn.getAttribute('data-gallery-filter') || 'all';
        renderCurrentSection(true);
        return;
      }

      // Copiar comando / URL
      const copyBtn = target.closest('[data-copy]');
      if (copyBtn) {
        const text = copyBtn.getAttribute('data-copy') || '';
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(() => showToast(`Copiado: ${text}`));
        }
        return;
      }

      // Reiniciar checklist cliente
      if (target.closest('#btn-reset-checklist')) {
        checkedChecklist.clear();
        saveSet(STORAGE_CHECKLIST_KEY, checkedChecklist);
        showToast('Checklist reiniciado');
        renderCurrentSection(true);
      }
    });

    // Cambios en checklist interactivo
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
