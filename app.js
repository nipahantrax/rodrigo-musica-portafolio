document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '59176264631';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SENAPI_DATA = window.SENAPI_DATA || { categories: [], featuredIds: [], services: [], privateLegal: [] };

  /* ==========================================================================
     1. LIGHTWEIGHT COMPOSITOR SCROLL REVEAL (TRANSFORM + OPACITY ONLY)
     ========================================================================== */
  const revealBlocks = document.querySelectorAll('.reveal-block');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealBlocks.forEach((b) => observer.observe(b));
  } else {
    revealBlocks.forEach((b) => b.classList.add('is-visible'));
  }

  /* ==========================================================================
     2. SINGLE SOURCE OF TRUTH: HELPERS, STATE & UNIFIED CATALOG
     ========================================================================== */
  const REGIME_LABELS = {
    national: 'Nacional (Bolivia)',
    foreign: 'Extranjero'
  };

  const REGIME_EMOJI_LABELS = {
    national: '🇧🇴 Nacional (Bolivia)',
    foreign: '🌎 Extranjero'
  };

  const PRIVATE_PROFILE_LABELS = {
    artist: 'Artistas & Creadores',
    company: 'Empresas / Sellos'
  };

  let activeRegime = 'national';
  let activePrivateProfile = 'artist';
  let activeQuoteCat = 'packages';
  let senapiSearchQuery = '';
  let quoteSenapiFilter = '';
  const openCategories = new Set(['cat-1']);

  // Single Selection State: Map<id, quantity> — prevents duplicates cleanly while supporting quantities (e.g. 2 marcas = Bs 5.600)
  const selectedMap = new Map();

  function formatBs(value) {
    return 'Bs ' + Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function buildWhatsAppUrl(customBody) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customBody)}`;
  }

  function isSenapiApplicable(s, regime = activeRegime) {
    return !s.regimeLock || s.regimeLock === regime;
  }

  function getSenapiDisplayRate(s, regime = activeRegime) {
    const val = regime === 'national' ? s.national : s.foreign;
    const note = regime === 'national' ? s.nationalNote : s.foreignNote;
    if (typeof val === 'number') {
      return {
        available: true,
        min: val,
        max: val,
        label: formatBs(val),
        note: note || '',
        regimeBadge:
          s.regimeLock === 'national'
            ? 'Solo Nacional'
            : s.regimeLock === 'foreign'
              ? 'Solo Extranjero'
              : ''
      };
    }
    return {
      available: false,
      min: 0,
      max: 0,
      label: note || (regime === 'national' ? 'Solo Extranjero' : 'Solo Nacional'),
      note: '',
      regimeBadge: s.regimeLock === 'national' ? 'Solo Nacional' : 'Solo Extranjero'
    };
  }

  // Unified Quote Catalog Categories (zero duplication across packages, music/A&R, private legal & 37 SENAPI items)
  const QUOTE_CATEGORIES = [
    { key: 'packages', label: 'Paquetes (4)' },
    { key: 'music', label: 'Música, A&R & EPK (10)' },
    { key: 'private', label: 'Contratos Privados (2)' },
    { key: 'senapi', label: 'SENAPI 37 Trámites' }
  ];

  const quoteCatalog = [
    // Paquetes Estratégicos (4)
    { id: 'pkg-lanzamiento', cat: 'packages', title: 'Paquete Lanzamiento Single', min: 3600, max: 3600, label: 'Bs 3.600', allowQty: true },
    { id: 'pkg-identidad', cat: 'packages', title: 'Paquete Identidad Artística', min: 5800, max: 5800, label: 'Bs 5.800', allowQty: true },
    { id: 'pkg-artista360', cat: 'packages', title: 'Paquete Artista 360º Completo', min: 6900, max: 6900, label: 'Bs 6.900', allowQty: true },
    { id: 'pkg-sello', cat: 'packages', title: 'Paquete Empresa / Sello Básico', min: 7900, max: 7900, label: 'Bs 7.900', allowQty: true },

    // Música, A&R, Regalías & EPK (10 — synced 1:1 with Carousel non-SENAPI services)
    { id: 'srv-01', cat: 'music', title: 'Creación de Beats e Instrumentales', min: 800, max: 3500, label: 'Bs 800 – 3.500', allowQty: true },
    { id: 'srv-02', cat: 'music', title: 'Composición Musical y Arreglos', min: 700, max: 1400, label: 'Bs 700 – 1.400', allowQty: true },
    { id: 'srv-03', cat: 'music', title: 'Venta y Cesión de Letras (Songwriting)', min: 600, max: 1200, label: 'Bs 600 – 1.200', allowQty: true },
    { id: 'srv-04', cat: 'music', title: 'Producción Fonográfica "Llave en Mano"', min: 3000, max: 3000, label: 'Bs 3.000 (Todo incluido)', allowQty: true },
    { id: 'srv-08', cat: 'music', title: 'Estructura de Regalías y Gestión Colectiva', min: 750, max: 1200, label: 'Bs 750 – 1.200', allowQty: false },
    { id: 'srv-09', cat: 'music', title: 'Dirección Artística y Estrategia A&R', min: 450, max: 1200, label: 'Bs 450 Sesión / Bs 1.200 mes', allowQty: false },
    { id: 'srv-10', cat: 'music', title: 'Distribución Digital Global', min: 350, max: 850, label: 'Bs 350 Single / Bs 850 EP', allowQty: false },
    { id: 'srv-11', cat: 'music', title: 'Booking y Negociación con Sellos', min: 0, max: 0, label: '20% Comisión / Override sobre cierre', isConsult: true, allowQty: false },
    { id: 'srv-12', cat: 'music', title: 'Construcción de Marca Personal Artística', min: 1400, max: 2200, label: 'Bs 1.400 – 2.200', allowQty: false },
    { id: 'srv-13', cat: 'music', title: 'Portafolios Web Artísticos (EPK Digital)', min: 1800, max: 3200, label: 'Bs 1.800 – 3.200', allowQty: false }
  ];

  // Add Private Legal Services from SENAPI_DATA
  SENAPI_DATA.privateLegal.forEach((p) => {
    quoteCatalog.push({
      id: p.id,
      cat: 'private',
      title: p.title,
      privateRef: p,
      allowQty: true
    });
  });

  // Add all 37 SENAPI Services from SENAPI_DATA (Single Source of Truth)
  SENAPI_DATA.services.forEach((s) => {
    quoteCatalog.push({
      id: s.id,
      cat: 'senapi',
      catId: s.catId,
      num: s.num,
      title: s.title,
      shortTitle: s.shortTitle,
      senapiRef: s,
      allowQty: Boolean(s.allowQty)
    });
  });

  function getCatalogItem(id) {
    return quoteCatalog.find((item) => item.id === id) || null;
  }

  function getItemRate(item) {
    if (item.senapiRef) {
      return getSenapiDisplayRate(item.senapiRef, activeRegime);
    }
    if (item.privateRef) {
      const r = item.privateRef[activePrivateProfile];
      return {
        available: true,
        min: r.min,
        max: r.max,
        label: r.label,
        isConsult: false
      };
    }
    return {
      available: true,
      min: item.min,
      max: item.max,
      label: item.label,
      isConsult: Boolean(item.isConsult)
    };
  }

  /* ==========================================================================
     3. DOM REFERENCES & SCROLL-TO-TOP / DOCK VISIBILITY
     ========================================================================== */
  const regimeButtons = document.querySelectorAll('.regime-switch__btn');
  const senapiRegimeTag = document.getElementById('senapiRegimeTag');
  const senapiFeaturedGrid = document.getElementById('senapiFeaturedGrid');
  const senapiSearchInput = document.getElementById('senapiSearchInput');
  const senapiSearchClear = document.getElementById('senapiSearchClear');
  const senapiCatPills = document.getElementById('senapiCatPills');
  const senapiAccordions = document.getElementById('senapiAccordions');
  const privateProfileBtns = document.querySelectorAll('[data-priv-profile]');
  const privateLegalGrid = document.getElementById('privateLegalGrid');

  const quoteRegimeReadout = document.getElementById('quoteRegimeReadout');
  const quoteRegimeToggle = document.getElementById('quoteRegimeToggle');
  const quoteCatTabs = document.getElementById('quoteCatTabs');
  const quoteChecklistGroups = document.getElementById('quoteChecklistGroups');
  const quoteArtistName = document.getElementById('quoteArtistName');
  const quoteSelectedList = document.getElementById('quoteSelectedList');
  const quoteCountBadge = document.getElementById('quoteCountBadge');
  const quoteTotalDisplay = document.getElementById('quoteTotalDisplay');
  const quoteTotalNote = document.getElementById('quoteTotalNote');
  const quoteSendWaBtn = document.getElementById('quoteSendWaBtn');
  const quoteClearBtn = document.getElementById('quoteClearBtn');

  const quoteDock = document.getElementById('quoteDock');
  const quoteDockCount = document.getElementById('quoteDockCount');
  const quoteDockTotal = document.getElementById('quoteDockTotal');
  const quoteDockWa = document.getElementById('quoteDockWa');
  const cflowDockCheck = document.getElementById('cflowDockCheck');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const heroHeader = document.getElementById('inicio');

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
    if ('IntersectionObserver' in window && heroHeader) {
      const topObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            scrollTopBtn.classList.toggle('is-visible', !entry.isIntersecting);
          });
        },
        { threshold: 0.05 }
      );
      topObs.observe(heroHeader);
    }
  }

  let hasInitializedQuote = false;
  let prevTotalLabel = '';
  function triggerBump(el) {
    if (!el || prefersReduced) return;
    el.classList.remove('is-bumping');
    void el.offsetWidth;
    el.classList.add('is-bumping');
  }

  let isSummaryInView = false;
  const quoteSummaryPanel = document.querySelector('.quote-summary-panel');
  if ('IntersectionObserver' in window && quoteSummaryPanel) {
    const dockObs = new IntersectionObserver(
      (entries) => {
        isSummaryInView = entries.some((entry) => entry.isIntersecting);
        if (quoteDock) {
          const showDock = selectedMap.size > 0 && !isSummaryInView;
          quoteDock.classList.toggle('is-visible', showDock);
          document.body.classList.toggle('has-quote-dock', showDock);
        }
      },
      { threshold: 0.25 }
    );
    dockObs.observe(quoteSummaryPanel);
  }

  /* ==========================================================================
     4. RENDER FEATURED 6, 37-SERVICE ACCORDIONS & PRIVATE SUB-BLOCK
     ========================================================================== */
  function buildServiceWaHref(title, rateLabel, extraContext = '') {
    const client = quoteArtistName && quoteArtistName.value.trim() ? ` (${quoteArtistName.value.trim()})` : '';
    const msg =
      `Hola Rodrigo${client}, vengo de tu portafolio y quiero solicitar: ${title} ` +
      `(${rateLabel}${extraContext ? ` • ${extraContext}` : ''}).`;
    return buildWhatsAppUrl(msg);
  }

  const SENAPI_FEAT_IMAGES = {
    'senapi-01': 'assets/services/srv-05-hd.webp',
    'senapi-13': 'assets/services/srv-06-hd.webp',
    'senapi-12': 'assets/services/srv-08-hd.webp',
    'senapi-14': 'assets/packages/pkg-02-hd.webp',
    'senapi-07': 'assets/services/srv-07-hd.webp',
    'senapi-22': 'assets/divisions/card-02-hd.webp'
  };

  function renderSenapiFeatured() {
    if (!senapiFeaturedGrid) return;
    const regimeText = REGIME_LABELS[activeRegime];
    if (senapiRegimeTag) senapiRegimeTag.textContent = `RÉGIMEN ACTIVO: ${regimeText.toUpperCase()}`;

    const featuredServices = SENAPI_DATA.featuredIds
      .map((id) => SENAPI_DATA.services.find((s) => s.id === id))
      .filter(Boolean);

    senapiFeaturedGrid.innerHTML = featuredServices
      .map((s) => {
        const rate = getSenapiDisplayRate(s, activeRegime);
        const isAdded = selectedMap.has(s.id);
        const imgSrc = SENAPI_FEAT_IMAGES[s.id] || 'assets/divisions/card-02-hd.webp';
        const waHref = buildServiceWaHref(s.shortTitle, rate.label, `Régimen ${regimeText} • Todo Incluido`);
        return `
          <article class="senapi-feat-card ${isAdded ? 'is-selected' : ''}" data-quote-id="${s.id}">
            <div class="senapi-feat-card__media">
              <img src="${imgSrc}" alt="${s.shortTitle}" width="960" height="540" loading="lazy" decoding="async" />
              <span class="senapi-num-pill">TRÁMITE #${String(s.num).padStart(2, '0')}</span>
              <span class="senapi-media-price">${rate.label}</span>
            </div>
            <div class="senapi-feat-card__body">
              <div class="senapi-feat-card__top">
                <h4>${s.shortTitle}</h4>
                ${rate.note ? `<span class="senapi-price-subnote">${rate.note}</span>` : ''}
              </div>
              <p>${s.includes}</p>
            </div>
            <div class="senapi-card-actions">
              <button type="button" class="senapi-add-btn ${isAdded ? 'is-added' : ''}" data-toggle-quote="${s.id}">
                ${isAdded ? 'Agregado ✓' : '+ Agregar a mi cotización'}
              </button>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="senapi-ask-link">Solicitar</a>
            </div>
          </article>
        `;
      })
      .join('');

    if (typeof syncSenapiFeatCarousel === 'function') syncSenapiFeatCarousel();
  }

  function renderSenapiCategoryPills() {
    if (!senapiCatPills) return;
    senapiCatPills.innerHTML = SENAPI_DATA.categories
      .map((cat) => {
        const isOpen = openCategories.has(cat.id);
        return `
          <button
            type="button"
            class="senapi-cat-pill ${isOpen ? 'is-active' : ''}"
            data-jump-senapi-cat="${cat.id}"
            role="tab"
            aria-selected="${isOpen}"
          >
            ${cat.num}. ${cat.name} (${cat.count})
          </button>
        `;
      })
      .join('');
  }

  function renderSenapiAccordions() {
    if (!senapiAccordions) return;
    const normQuery = normalizeText(senapiSearchQuery.trim());
    const isSearching = normQuery.length > 0;
    const regimeText = REGIME_LABELS[activeRegime];
    let totalMatches = 0;

    const blocksHtml = SENAPI_DATA.categories
      .map((cat) => {
        const catItems = SENAPI_DATA.services.filter((s) => s.catId === cat.id);
        const filtered = isSearching
          ? catItems.filter((s) => {
              const hay = normalizeText(`${s.num} ${s.title} ${s.shortTitle} ${s.includes} ${cat.name}`);
              return hay.includes(normQuery);
            })
          : catItems;

        if (isSearching && filtered.length === 0) return '';
        totalMatches += filtered.length;
        const isOpen = isSearching || openCategories.has(cat.id);

        const rowsHtml = filtered
          .map((s) => {
            const applicable = isSenapiApplicable(s, activeRegime);
            const rate = getSenapiDisplayRate(s, activeRegime);
            const isAdded = applicable && selectedMap.has(s.id);
            const waHref = buildServiceWaHref(
              s.title,
              applicable ? rate.label : `${s.regimeLock === 'national' ? 'Solo Nacional' : 'Solo Extranjero'}`,
              `SENAPI #${String(s.num).padStart(2, '0')} • Todo Incluido`
            );

            return `
              <div class="senapi-row ${isAdded ? 'is-selected' : ''} ${!applicable ? 'is-locked' : ''}" data-quote-id="${s.id}">
                <div class="senapi-row__main">
                  <div class="senapi-row__title-line">
                    <span class="senapi-row__num">#${String(s.num).padStart(2, '0')}</span>
                    <span class="senapi-row__title">${s.title}</span>
                    ${rate.regimeBadge ? `<span class="senapi-regime-badge">${rate.regimeBadge}</span>` : ''}
                  </div>
                  <p class="senapi-row__inc"><strong>Incluye:</strong> ${s.includes}</p>
                </div>

                <div class="senapi-row__price">
                  <strong class="${!applicable ? 'is-na' : ''}">${rate.label}</strong>
                  ${rate.note ? `<span>${rate.note}</span>` : ''}
                </div>

                <div class="senapi-row__actions">
                  <button
                    type="button"
                    class="senapi-add-btn ${isAdded ? 'is-added' : ''}"
                    data-toggle-quote="${s.id}"
                    ${!applicable ? 'disabled aria-disabled="true" title="Exclusivo del otro régimen"' : ''}
                  >
                    ${!applicable ? 'Otro régimen' : isAdded ? 'Agregado ✓' : '+ Agregar a mi cotización'}
                  </button>
                  <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="senapi-ask-link">Solicitar</a>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="senapi-acc ${isOpen ? 'is-open' : ''}" data-cat-id="${cat.id}">
            <button
              type="button"
              class="senapi-acc__trigger"
              data-acc-toggle="${cat.id}"
              aria-expanded="${isOpen}"
            >
              <span class="senapi-acc__left">
                <span class="senapi-acc__num">${cat.num}</span>
                <span class="senapi-acc__title">${cat.name}</span>
              </span>
              <span class="senapi-acc__right">
                <span class="senapi-acc__count">${filtered.length} ${filtered.length === 1 ? 'trámite' : 'trámites'}</span>
                <svg class="senapi-acc__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div class="senapi-acc__panel">${rowsHtml}</div>
          </div>
        `;
      })
      .join('');

    if (isSearching && totalMatches === 0) {
      senapiAccordions.innerHTML = `<div class="senapi-empty-search">No se encontraron trámites para "<strong>${senapiSearchQuery}</strong>". Intenta con palabras como <em>marca, musica, software, patente, oposicion</em> o limpia la búsqueda.</div>`;
    } else {
      senapiAccordions.innerHTML = blocksHtml;
    }
  }

  function renderPrivateLegalSubblock() {
    if (!privateLegalGrid) return;
    const profLabel = PRIVATE_PROFILE_LABELS[activePrivateProfile];
    privateLegalGrid.innerHTML = SENAPI_DATA.privateLegal
      .map((p) => {
        const rate = p[activePrivateProfile];
        const isAdded = selectedMap.has(p.id);
        const waHref = buildServiceWaHref(p.title, rate.label, `Perfil ${profLabel} • No registral`);
        return `
          <article class="private-card ${isAdded ? 'is-selected' : ''}" data-quote-id="${p.id}">
            <div>
              <div class="private-card__top">
                <div>
                  <code>${p.badge}</code>
                  <h4>${p.title}</h4>
                </div>
                <div>
                  <div class="senapi-price-strong">${rate.label}</div>
                  <span class="senapi-price-subnote">${profLabel}</span>
                </div>
              </div>
              <p>${p.desc}</p>
            </div>
            <div class="senapi-card-actions">
              <button type="button" class="senapi-add-btn ${isAdded ? 'is-added' : ''}" data-toggle-quote="${p.id}">
                ${isAdded ? 'Agregado ✓' : '+ Agregar a mi cotización'}
              </button>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="senapi-ask-link">Solicitar</a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==========================================================================
     5. UNIFIED QUOTE BUILDER RENDER & SELECTION HANDLERS
     ========================================================================== */
  function renderQuoteCategoryTabs() {
    if (!quoteCatTabs) return;
    quoteCatTabs.innerHTML = QUOTE_CATEGORIES.map((cat) => {
      const isAct = cat.key === activeQuoteCat;
      return `<button type="button" class="quote-cat-tab ${isAct ? 'is-active' : ''}" data-quote-cat="${cat.key}" role="tab" aria-selected="${isAct}">${cat.label}</button>`;
    }).join('');
  }

  function renderQuoteChecklist() {
    if (!quoteChecklistGroups) return;
    const isSenapiTab = activeQuoteCat === 'senapi';
    const normFilter = normalizeText(quoteSenapiFilter.trim());

    let items = quoteCatalog.filter((it) => it.cat === activeQuoteCat);
    if (isSenapiTab && normFilter) {
      items = items.filter((it) => {
        const hay = normalizeText(`${it.num} ${it.title} ${it.shortTitle || ''} ${it.senapiRef ? it.senapiRef.includes : ''}`);
        return hay.includes(normFilter);
      });
    }

    const searchHtml = isSenapiTab
      ? `<input type="search" class="quote-senapi-search" id="quoteSenapiSearchInput" value="${quoteSenapiFilter.replace(/"/g, '&quot;')}" placeholder="Filtrar dentro de los 37 trámites SENAPI..." aria-label="Filtrar trámites SENAPI en cotizador" />`
      : '';

    const chipsHtml = items
      .map((item) => {
        const rate = getItemRate(item);
        const applicable = item.senapiRef ? rate.available : true;
        const isChecked = applicable && selectedMap.has(item.id);
        const displayLabel = item.shortTitle || item.title;
        return `
          <label class="quote-chip ${isChecked ? 'is-selected' : ''} ${!applicable ? 'is-locked' : ''}" data-quote-id="${item.id}">
            <span class="quote-chip__left">
              <input
                type="checkbox"
                class="quote-check"
                data-quote-id="${item.id}"
                ${isChecked ? 'checked' : ''}
                ${!applicable ? 'disabled' : ''}
              />
              <span class="quote-chip__label">${item.num ? `#${String(item.num).padStart(2, '0')} · ` : ''}${displayLabel}</span>
            </span>
            <span class="quote-chip__price">${rate.label}</span>
          </label>
        `;
      })
      .join('');

    quoteChecklistGroups.innerHTML = `
      <div class="quote-group">
        ${searchHtml}
        <div class="quote-chips-wrap">${chipsHtml || '<p class="quote-empty-msg">Sin coincidencias para este filtro.</p>'}</div>
      </div>
    `;
  }

  function syncQuoteState() {
    // Prune any item that became inapplicable due to regime change
    Array.from(selectedMap.keys()).forEach((id) => {
      const catItem = getCatalogItem(id);
      if (!catItem) {
        selectedMap.delete(id);
        return;
      }
      if (catItem.senapiRef && !isSenapiApplicable(catItem.senapiRef, activeRegime)) {
        selectedMap.delete(id);
      }
    });

    const selectedEntries = [];
    selectedMap.forEach((qty, id) => {
      const item = getCatalogItem(id);
      if (item) selectedEntries.push({ item, qty });
    });

    // Sync checkboxes & toggle labels across entire DOM
    document.querySelectorAll('.quote-check').forEach((chk) => {
      const isAdded = selectedMap.has(chk.dataset.quoteId);
      chk.checked = isAdded;
      const lblTxt = chk.closest('.quote-toggle')?.querySelector('.quote-toggle__txt');
      if (lblTxt) {
        lblTxt.textContent = isAdded ? 'Agregado ✓' : '+ Agregar a mi cotización';
      }
    });

    document.querySelectorAll('[data-toggle-quote]').forEach((btn) => {
      if (btn.disabled) return;
      const isAdded = selectedMap.has(btn.dataset.toggleQuote);
      btn.classList.toggle('is-added', isAdded);
      btn.textContent = isAdded ? 'Agregado ✓' : '+ Agregar a mi cotización';
    });

    document.querySelectorAll('[data-quote-id]').forEach((el) => {
      if (!el.matches('input')) {
        el.classList.toggle('is-selected', selectedMap.has(el.dataset.quoteId));
      }
    });

    // Compute Total in Bs (multiplying by qty cleanly)
    let sumMin = 0;
    let sumMax = 0;
    let hasConsult = false;

    selectedEntries.forEach(({ item, qty }) => {
      const rate = getItemRate(item);
      sumMin += rate.min * qty;
      sumMax += rate.max * qty;
      if (rate.isConsult) hasConsult = true;
    });

    let totalStr = 'Bs 0';
    if (selectedEntries.length > 0) {
      const suffix = hasConsult ? ' + servicios a evaluación/comisión' : '';
      if (sumMin === 0 && sumMax === 0) {
        totalStr = 'A consulta según evaluación del caso';
      } else if (sumMin === sumMax) {
        totalStr = `${formatBs(sumMin)}${suffix}`;
      } else {
        const rangeStr = `${formatBs(sumMin)} – ${formatBs(sumMax).replace('Bs ', '')}`;
        totalStr = `${rangeStr}${suffix}`;
      }
    }

    if (quoteCountBadge) {
      quoteCountBadge.textContent = `${selectedEntries.length} SELECCIONADO${selectedEntries.length === 1 ? '' : 'S'}`;
    }

    if (quoteTotalDisplay) {
      quoteTotalDisplay.textContent = totalStr;
      if (hasInitializedQuote && totalStr !== prevTotalLabel) {
        triggerBump(quoteTotalDisplay);
      }
    }
    if (quoteDockTotal && hasInitializedQuote && totalStr !== prevTotalLabel) {
      triggerBump(quoteDockTotal);
    }
    prevTotalLabel = totalStr;
    hasInitializedQuote = true;

    if (quoteSelectedList) {
      if (selectedEntries.length === 0) {
        quoteSelectedList.innerHTML =
          '<p class="quote-empty-msg">Pulsa <strong>+ Agregar a mi cotización</strong> en cualquier paquete, servicio musical o trámite SENAPI para calcular tu total en Bs.</p>';
      } else {
        quoteSelectedList.innerHTML = selectedEntries
          .map(({ item, qty }) => {
            const rate = getItemRate(item);
            const displayTitle = item.shortTitle || item.title;
            let rowPriceLabel = rate.label;
            if (qty > 1 && rate.min > 0 && rate.min === rate.max) {
              rowPriceLabel = `${formatBs(rate.min * qty)}`;
            } else if (qty > 1 && rate.min > 0) {
              rowPriceLabel = `${formatBs(rate.min * qty)} – ${formatBs(rate.max * qty).replace('Bs ', '')}`;
            }

            const stepperHtml = item.allowQty
              ? `
                <div class="quote-qty-stepper" aria-label="Cantidad para ${displayTitle}">
                  <button type="button" class="quote-qty-btn" data-qty-delta="-1" data-qty-id="${item.id}" aria-label="Disminuir cantidad">&minus;</button>
                  <span class="quote-qty-val">${qty}</span>
                  <button type="button" class="quote-qty-btn" data-qty-delta="1" data-qty-id="${item.id}" aria-label="Aumentar cantidad">+</button>
                </div>
              `
              : '';

            return `
              <div class="quote-selected-item">
                <span>${displayTitle}${qty > 1 ? ` &times;${qty}` : ''}</span>
                <div class="quote-selected-item__meta">
                  ${stepperHtml}
                  <strong class="quote-item-price">${rowPriceLabel}</strong>
                  <button type="button" class="quote-remove-btn" data-remove-id="${item.id}" aria-label="Quitar ${displayTitle}">&times;</button>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    if (quoteTotalNote) {
      if (hasConsult) {
        quoteTotalNote.textContent =
          'Precios finales todo incluido (SENAPI, Gaceta Oficial y gestión integral) + ítems a consulta/comisión.';
      } else {
        quoteTotalNote.textContent =
          'Precios finales todo incluido (SENAPI, Gaceta Oficial y gestión integral). Sin cobros ocultos.';
      }
    }

    const clientText = quoteArtistName && quoteArtistName.value.trim() ? quoteArtistName.value.trim() : 'No especificado';
    const regimeText = REGIME_LABELS[activeRegime];
    if (quoteRegimeReadout) quoteRegimeReadout.textContent = REGIME_EMOJI_LABELS[activeRegime];

    let waText;
    if (selectedEntries.length === 0) {
      waText =
        `Hola Rodrigo, soy ${clientText} (Régimen: ${regimeText}). Quiero asesoría sobre tus servicios musicales y trámites ante SENAPI Todo Incluido.`;
    } else {
      const numberedLines = selectedEntries
        .map(({ item, qty }, index) => {
          const rate = getItemRate(item);
          const name = item.shortTitle || item.title;
          let priceText = rate.label;
          if (qty > 1 && rate.min > 0 && rate.min === rate.max) {
            priceText = `${qty}x ${rate.label} = ${formatBs(rate.min * qty)}`;
          } else if (qty > 1 && rate.min > 0) {
            priceText = `${qty}x (${rate.label}) = ${formatBs(rate.min * qty)} – ${formatBs(rate.max * qty).replace('Bs ', '')}`;
          }
          return `${index + 1}. ${name}: ${priceText}`;
        })
        .join('\n');

      waText =
        `Hola Rodrigo, te envío mi cotización desde tu portafolio oficial:\n\n` +
        `• Cliente / Artista / Empresa: ${clientText}\n` +
        `• Régimen elegido: ${regimeText}\n\n` +
        `Servicios y trámites seleccionados:\n${numberedLines}\n\n` +
        `• Total estimado: ${totalStr}\n` +
        `• Nota: Precios finales todo incluido (SENAPI, Gaceta Oficial y gestión integral).\n\n` +
        `Por favor indícame fecha y hora disponibles para iniciar.`;
    }

    const waHref = buildWhatsAppUrl(waText);
    if (quoteSendWaBtn) quoteSendWaBtn.href = waHref;
    if (quoteDockWa) quoteDockWa.href = waHref;
    if (quoteDockCount) {
      quoteDockCount.textContent = `${selectedEntries.length} ITEM${selectedEntries.length === 1 ? '' : 'S'} • ${regimeText.toUpperCase()}`;
    }
    if (quoteDockTotal) quoteDockTotal.textContent = totalStr;
    if (quoteDock) {
      const showDock = selectedEntries.length > 0 && !isSummaryInView;
      quoteDock.classList.toggle('is-visible', showDock);
      document.body.classList.toggle('has-quote-dock', showDock);
    }
  }

  function toggleQuoteItem(id, forceState = null) {
    const item = getCatalogItem(id);
    if (!item) return;
    if (item.senapiRef && !isSenapiApplicable(item.senapiRef, activeRegime)) return;

    const exists = selectedMap.has(id);
    const shouldAdd = forceState !== null ? forceState : !exists;
    if (shouldAdd) {
      if (!exists) selectedMap.set(id, 1);
    } else {
      selectedMap.delete(id);
    }
    syncQuoteState();
  }

  function setRegime(nextRegime) {
    if (!nextRegime || nextRegime === activeRegime) return;
    activeRegime = nextRegime;
    regimeButtons.forEach((b) => {
      const act = b.dataset.regime === activeRegime;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    renderSenapiFeatured();
    renderSenapiAccordions();
    renderQuoteChecklist();
    syncQuoteState();
  }

  function setPrivateProfile(nextProfile) {
    if (!nextProfile || nextProfile === activePrivateProfile) return;
    activePrivateProfile = nextProfile;
    privateProfileBtns.forEach((b) => {
      const act = b.dataset.privProfile === activePrivateProfile;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    renderPrivateLegalSubblock();
    renderQuoteChecklist();
    syncQuoteState();
  }

  // Event Listeners for SENAPI & Quote Builder
  regimeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setRegime(btn.dataset.regime));
  });

  if (quoteRegimeToggle) {
    quoteRegimeToggle.addEventListener('click', () => {
      setRegime(activeRegime === 'national' ? 'foreign' : 'national');
    });
  }

  privateProfileBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPrivateProfile(btn.dataset.privProfile));
  });

  if (senapiSearchInput) {
    senapiSearchInput.addEventListener('input', (e) => {
      senapiSearchQuery = e.target.value;
      if (senapiSearchClear) senapiSearchClear.hidden = senapiSearchQuery.trim().length === 0;
      renderSenapiAccordions();
      syncQuoteState();
    });
  }

  if (senapiSearchClear) {
    senapiSearchClear.addEventListener('click', () => {
      senapiSearchQuery = '';
      if (senapiSearchInput) senapiSearchInput.value = '';
      senapiSearchClear.hidden = true;
      renderSenapiAccordions();
      syncQuoteState();
    });
  }

  if (senapiCatPills) {
    senapiCatPills.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-jump-senapi-cat]');
      if (!pill) return;
      const catId = pill.dataset.jumpSenapiCat;
      if (!catId) return;
      openCategories.clear();
      openCategories.add(catId);
      senapiSearchQuery = '';
      if (senapiSearchInput) senapiSearchInput.value = '';
      if (senapiSearchClear) senapiSearchClear.hidden = true;
      renderSenapiCategoryPills();
      renderSenapiAccordions();
      syncQuoteState();
      const targetAcc = senapiAccordions?.querySelector(`[data-cat-id="${catId}"]`);
      if (targetAcc) targetAcc.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  if (senapiAccordions) {
    senapiAccordions.addEventListener('click', (e) => {
      const trig = e.target.closest('[data-acc-toggle]');
      if (!trig) return;
      const catId = trig.dataset.accToggle;
      if (!catId) return;
      if (openCategories.has(catId)) {
        openCategories.delete(catId);
      } else {
        openCategories.add(catId);
      }
      renderSenapiCategoryPills();
      renderSenapiAccordions();
      syncQuoteState();
    });
  }

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-quote]');
    if (toggleBtn) {
      toggleQuoteItem(toggleBtn.dataset.toggleQuote);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const id = qtyBtn.dataset.qtyId;
      const delta = Number(qtyBtn.dataset.qtyDelta || 0);
      if (!id || !selectedMap.has(id)) return;
      const nextQty = (selectedMap.get(id) || 1) + delta;
      if (nextQty <= 0) {
        selectedMap.delete(id);
      } else if (nextQty <= 50) {
        selectedMap.set(id, nextQty);
      }
      syncQuoteState();
      return;
    }

    const removeBtn = e.target.closest('.quote-remove-btn');
    if (removeBtn) {
      const id = removeBtn.dataset.removeId;
      if (id) {
        selectedMap.delete(id);
        syncQuoteState();
      }
    }
  });

  document.addEventListener('change', (e) => {
    const chk = e.target.closest('.quote-check');
    if (!chk) return;
    toggleQuoteItem(chk.dataset.quoteId, chk.checked);
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'quoteSenapiSearchInput') {
      quoteSenapiFilter = e.target.value;
      const pos = e.target.selectionStart;
      renderQuoteChecklist();
      syncQuoteState();
      const restored = document.getElementById('quoteSenapiSearchInput');
      if (restored) {
        restored.focus();
        if (typeof pos === 'number') restored.setSelectionRange(pos, pos);
      }
    }
  });

  if (quoteCatTabs) {
    quoteCatTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.quote-cat-tab');
      if (!btn) return;
      const cat = btn.dataset.quoteCat;
      if (!cat || cat === activeQuoteCat) return;
      activeQuoteCat = cat;
      renderQuoteCategoryTabs();
      renderQuoteChecklist();
      syncQuoteState();
    });
  }

  if (quoteArtistName) {
    quoteArtistName.addEventListener('input', syncQuoteState);
  }

  if (quoteClearBtn) {
    quoteClearBtn.addEventListener('click', () => {
      selectedMap.clear();
      syncQuoteState();
    });
  }

  renderSenapiFeatured();
  renderSenapiCategoryPills();
  renderSenapiAccordions();
  renderPrivateLegalSubblock();
  renderQuoteCategoryTabs();
  renderQuoteChecklist();
  syncQuoteState();

  /* ==========================================================================
     6. 13 EXECUTIVE SERVICES DATA FOR 3D COVERFLOW CAROUSEL (SYNCED TO SENAPI)
     ========================================================================== */
  const services = [
    {
      num: '01',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      quoteId: 'srv-01',
      badge: 'SERVICIO 01 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 800 – 3.500',
      img: 'assets/services/srv-01-hd.webp',
      title: 'Creación de Beats e Instrumentales',
      summary: 'Custom beats originales por género y referencia sonora, en full buyout o splits.',
      queEs: 'Producción de instrumentales originales a medida (custom beats) creados según tu género urbano o comercial y referencia sonora.',
      porQue: 'Evitas usar pistas genéricas con conflictos de copyright en YouTube/Spotify y obtienes exclusividad real sobre tu sonido.',
      paraQue: 'Lanzar sencillos con identidad propia bajo modalidad de cesión total (full buyout) o coautoría editorial (splits).',
      waMsg: 'Hola Rodrigo, quiero cotizar: 01. Creación de Beats e Instrumentales (Inversión: Bs 800 – 3.500).'
    },
    {
      num: '02',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      quoteId: 'srv-02',
      badge: 'SERVICIO 02 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 700 – 1.400',
      img: 'assets/services/srv-02-hd.webp',
      title: 'Composición Musical y Arreglos',
      summary: 'Melodías, estructuras armónicas, hooks comerciales y arreglos de exportación.',
      queEs: 'Diseño de melodías principales, progresiones armónicas, ganchos comerciales (hooks) y arreglos vocales o instrumentales.',
      porQue: 'Una canción memorable necesita estructura profesional, dinámica y un hook que retenga al oyente desde los primeros segundos.',
      paraQue: 'Elevar tus demos al estándar de exportación para radio, playlists editoriales y sincronización.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 02. Composición Musical y Arreglos (Inversión: Bs 700 – 1.400).'
    },
    {
      num: '03',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      quoteId: 'srv-03',
      badge: 'SERVICIO 03 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 600 – 1.200',
      img: 'assets/services/srv-03-hd.webp',
      title: 'Venta y Cesión de Letras (Songwriting)',
      summary: 'Letras inéditas por encargo entregadas con su Split Sheet lista para registro.',
      queEs: 'Venta de letras inéditas y composición por encargo adaptada al timbre, métrica y estilo del intérprete.',
      porQue: 'Garantiza letras originales sin riesgo de plagio y porcentajes autorales claros desde el primer día.',
      paraQue: 'Grabar temas listos para estreno junto con su Hoja de Reparto (Split Sheet) lista para registro ante SENAPI.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 03. Venta y Cesión de Letras (Inversión: Bs 600 – 1.200).'
    },
    {
      num: '04',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      quoteId: 'srv-04',
      badge: 'SERVICIO 04 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 3.000 (Todo incluido)',
      img: 'assets/services/srv-04-hd.webp',
      title: 'Producción Fonográfica "Llave en Mano"',
      summary: 'Beat, grabación vocal, afinación, edición, mezcla y máster en WAV 24-bit y MP3 320 kbps.',
      queEs: 'Producción integral: creación o provisión de beat, grabación vocal profesional, afinación, edición, mezcla y masterización.',
      porQue: 'Sin mezcla y máster de nivel internacional tu canción suena con menor volumen y claridad frente al catálogo global.',
      paraQue: 'Recibir paquete técnico completo en WAV 24 bits y MP3 320 kbps (además de stems e instrumental en producciones integrales).',
      waMsg: 'Hola Rodrigo, quiero solicitar: 04. Producción Fonográfica "Llave en Mano" (Inversión: Bs 3.000 Todo incluido).'
    },
    {
      num: '05',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      quoteId: 'senapi-01',
      badge: 'SERVICIO 05 // DIVISIÓN II — SENAPI & CONTRATOS',
      priceTag: 'Bs 800 (Nacional) / Bs 1.500 (Extranjero)',
      img: 'assets/services/srv-05-hd.webp',
      title: 'Registro de Obras y Fonogramas ante SENAPI',
      summary: 'Inscripción oficial de hasta 15 canciones en un solo trámite (Todo Incluido).',
      queEs: 'Protección formal de obra musical (hasta 15 canciones) y fonograma ante SENAPI, incluyendo Gaceta Oficial y certificado.',
      porQue: 'Sin registro oficial eres vulnerable a copias, disputas de autoría o reclamos indebidos en plataformas digitales.',
      paraQue: 'Acreditar titularidad legal oponible antes de distribuir o negociar (Bs 800 Nacional / Bs 1.500 Extranjero).',
      waMsg: 'Hola Rodrigo, quiero solicitar: 05. Registro de Obras y Fonogramas ante SENAPI (Bs 800 Nacional / Bs 1.500 Extranjero).'
    },
    {
      num: '06',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      quoteId: 'senapi-13',
      badge: 'SERVICIO 06 // DIVISIÓN II — SENAPI & CONTRATOS',
      priceTag: 'Bs 2.800 por signo (Nacional) / Bs 4.900 (Extranjero)',
      img: 'assets/services/srv-06-hd.webp',
      title: 'Registro de Marca Artística',
      summary: 'Registro completo de nombre artístico o logotipo ante SENAPI y Gaceta hasta título.',
      queEs: 'Registro completo de nombre artístico, agrupación, sello o logotipo ante SENAPI hasta emisión de título oficial.',
      porQue: 'Evita que terceros registren tu nombre o isotipo y te impidan usar comercialmente tu propia identidad.',
      paraQue: 'Blindar el uso comercial exclusivo por signo distintivo (Bs 2.800 por signo Nacional / Bs 4.900 Extranjero).',
      waMsg: 'Hola Rodrigo, quiero solicitar: 06. Registro de Marca Artística (Bs 2.800 por signo Nacional / Bs 4.900 Extranjero).'
    },
    {
      num: '07',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      quoteId: 'priv-contrato',
      badge: 'SERVICIO 07 // DIVISIÓN II — CONTRATOS PRIVADOS (NO REGISTRAL)',
      priceTag: 'Bs 900 – 1.500 (Artistas) / Bs 1.800 – 3.000 (Sellos)',
      img: 'assets/services/srv-07-hd.webp',
      title: 'Contratos de la Industria Musical',
      summary: 'Redacción y revisión jurídica privada (diferenciada de la inscripción registral en SENAPI Bs 650 / Bs 1.200).',
      queEs: 'Redacción o revisión jurídica privada de acuerdos 360º, featuring, productores, cesiones y licencias de sincronización.',
      porQue: 'Un acuerdo privado mal redactado hace perder derechos sobre el máster; aparte ofrecemos su inscripción ante SENAPI (Bs 650 / Bs 1.200).',
      paraQue: 'Blindar tus relaciones comerciales con contratos a medida (Bs 900–1.500 Artistas / Bs 1.800–3.000 Sellos).',
      waMsg: 'Hola Rodrigo, quiero cotizar: 07. Contratos de la Industria Musical — Redacción/Revisión privada (Bs 900 – 1.500 Artistas / Bs 1.800 – 3.000 Sellos).'
    },
    {
      num: '08',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      quoteId: 'srv-08',
      badge: 'SERVICIO 08 // DIVISIÓN II — SENAPI & CONTRATOS',
      priceTag: 'Bs 750 – 1.200',
      img: 'assets/services/srv-08-hd.webp',
      title: 'Estructura de Regalías y Gestión Colectiva',
      summary: 'Split Sheets, códigos ISRC e ISWC y recaudación ante SOBODAYCOM, ABAIEM y ASINPRO.',
      queEs: 'Elaboración de Split Sheets, asignación técnica de códigos ISRC/ISWC y guía de afiliación ante sociedades de gestión colectiva.',
      porQue: 'Sin códigos ni afiliación en SOBODAYCOM, ABAIEM y ASINPRO, tus regalías por radio, TV y eventos no se recaudan.',
      paraQue: 'Asegurar trazabilidad internacional de reproducciones y cobro ordenado de derechos autorales y conexos.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 08. Estructura de Regalías y Gestión Colectiva (Inversión: Bs 750 – 1.200).'
    },
    {
      num: '09',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      quoteId: 'srv-09',
      badge: 'SERVICIO 09 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: 'Bs 450 Sesión / Bs 1.200 mes',
      img: 'assets/services/srv-09-hd.webp',
      title: 'Dirección Artística y Estrategia A&R',
      summary: 'Desarrollo de talento, identidad sonora, curaduría de repertorio y hoja de ruta.',
      queEs: 'Dirección ejecutiva A&R en sesión estratégica o acompañamiento mensual para identidad sonora, curaduría y hoja de ruta.',
      porQue: 'Tomar decisiones sin hoja de ruta ni curaduría A&R diluye la inversión y retrasa el despegue del proyecto.',
      paraQue: 'Ordenar tu estrategia de lanzamiento, repertorio y posicionamiento comercial (Bs 450 Sesión / Bs 1.200 mes).',
      waMsg: 'Hola Rodrigo, quiero agendar: 09. Dirección Artística y Estrategia A&R (Inversión: Bs 450 Sesión / Bs 1.200 mes).'
    },
    {
      num: '10',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      quoteId: 'srv-10',
      badge: 'SERVICIO 10 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: 'Bs 350 Single / Bs 850 EP (o Alianza %)',
      img: 'assets/services/srv-10-hd.webp',
      title: 'Distribución Digital Global',
      summary: 'Metadatos y monetización en Spotify, Apple Music, YouTube Content ID y TikTok.',
      queEs: 'Carga técnica de lanzamientos, administración exacta de metadatos y activación de monetización en DSPs globales.',
      porQue: 'Errores en créditos, ISRC o Content ID impiden cobrar ingresos generados en YouTube, TikTok y plataformas.',
      paraQue: 'Distribuir y monetizar tu Single (Bs 350), EP (Bs 850) o catálogo bajo Alianza % en plataformas internacionales.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 10. Distribución Digital Global (Inversión: Bs 350 Single / Bs 850 EP o Alianza %).'
    },
    {
      num: '11',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      quoteId: 'srv-11',
      badge: 'SERVICIO 11 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: '20% Comisión / Override sobre cierre',
      img: 'assets/services/srv-11-hd.webp',
      title: 'Booking y Negociación con Sellos',
      summary: 'Shows en vivo, conexión con DJs/productores y representación ante distribuidoras o sellos.',
      queEs: 'Gestión comercial de presentaciones en vivo, conexión con DJs y productores para featurings y negociación discográfica.',
      porQue: 'Un artista independiente necesita representación firme para defender caché, rider técnico y términos de contrato.',
      paraQue: 'Cerrar fechas de shows, featurings estratégicos y acuerdos con sellos bajo 20% Comisión / Override sobre cierre.',
      waMsg: 'Hola Rodrigo, quiero consultar sobre: 11. Booking y Negociación con Sellos (20% Comisión / Override sobre cierre).'
    },
    {
      num: '12',
      div: 'div-4',
      divShort: 'DIVISIÓN IV',
      quoteId: 'srv-12',
      badge: 'SERVICIO 12 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      priceTag: 'Bs 1.400 – 2.200',
      img: 'assets/services/srv-12-hd.webp',
      title: 'Construcción de Marca Personal Artística',
      summary: 'Identidad visual, estética de lanzamientos, narrativa artística y press kit comercial.',
      queEs: 'Definición de identidad visual, estética de portada/lanzamientos, narrativa artística y press kit comercial para promotores.',
      porQue: 'Medios, marcas y organizadores de festivales evalúan el profesionalismo de tu proyecto por su solidez estética.',
      paraQue: 'Presentar una marca artística coherente y atractiva ante prensa, patrocinadores y escenarios internacionales.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 12. Construcción de Marca Personal Artística (Inversión: Bs 1.400 – 2.200).'
    },
    {
      num: '13',
      div: 'div-4',
      divShort: 'DIVISIÓN IV',
      quoteId: 'srv-13',
      badge: 'SERVICIO 13 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      priceTag: 'Bs 1.800 – 3.200',
      img: 'assets/services/srv-13-hd.webp',
      title: 'Portafolios Web Artísticos (EPK Digital)',
      summary: 'Web oficial con biografía, Spotify/YouTube, agenda de shows y botón directo de booking.',
      queEs: 'Diseño y desarrollo de tu perfil web oficial (EPK) con biografía, reproductor de lanzamientos, redes y agenda de eventos.',
      porQue: 'Enviar archivos sueltos por chat resta autoridad frente a una vitrina oficial centralizada lista para contratación.',
      paraQue: 'Convertir visitas de promotores y fans en contrataciones directas con vitrina digital profesional.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 13. Portafolios Web Artísticos EPK Digital (Inversión: Bs 1.800 – 3.200).'
    }
  ];

  const trackEl = document.getElementById('cflowTrack');
  const catTabs = document.querySelectorAll('.cat-tab');
  const cflowStage = document.getElementById('cflowStage');
  const cflowPrev = document.getElementById('cflowPrev');
  const cflowNext = document.getElementById('cflowNext');
  const cflowDots = document.getElementById('cflowDots');
  const cflowCounter = document.getElementById('cflowCounter');
  const dockBadge = document.getElementById('cflowDockBadge');
  const dockTitle = document.getElementById('cflowDockTitle');
  const dockDesc = document.getElementById('cflowDockDesc');
  const dockPrice = document.getElementById('cflowDockPrice');
  const dockWa = document.getElementById('cflowDockWa');
  const flipBtn = document.getElementById('cflowFlipBtn');

  const allCards = services.map((s, idx) => {
    const waUrl = buildWhatsAppUrl(s.waMsg);
    const card = document.createElement('article');
    card.className = 'cflow-card';
    card.dataset.div = s.div;
    card.dataset.idx = String(idx);
    card.dataset.wa = waUrl;
    card.innerHTML = `
      <div class="cflow-card__inner">
        <div class="cflow-card__face cflow-card__face--front">
          <div class="cflow-card__media">
            <img src="${s.img}" alt="${s.title}" width="1080" height="720" loading="eager" decoding="async" />
            <span class="cflow-card__num">#${s.num}</span>
            <span class="cflow-card__tag">${s.priceTag}</span>
          </div>
          <div class="cflow-card__content">
            <div class="cflow-card__head">
              <code class="cflow-card__div">${s.divShort}</code>
              <h3>${s.title}</h3>
              <span class="cflow-card__line"></span>
              <p>${s.summary}</p>
            </div>
            <span class="cflow-card__flip-cue">VER QUÉ ES &bull; POR QUÉ &bull; PRECIO &#8635;</span>
          </div>
        </div>

        <div class="cflow-card__face cflow-card__face--back">
          <div class="dossier-head">
            <div>
              <code>#${s.num} &bull; ${s.divShort}</code>
              <h4>${s.title}</h4>
            </div>
            <button type="button" class="dossier-close" aria-label="Cerrar ficha">VOLVER &#8634;</button>
          </div>

          <div class="dossier-grid">
            <div class="dossier-block">
              <strong>¿QUÉ ES?</strong>
              <p>${s.queEs}</p>
            </div>
            <div class="dossier-block">
              <strong>¿POR QUÉ LO NECESITAS?</strong>
              <p>${s.porQue}</p>
            </div>
            <div class="dossier-block">
              <strong>¿PARA QUÉ SIRVE?</strong>
              <p>${s.paraQue}</p>
            </div>
          </div>

          <div class="dossier-foot">
            <div class="dossier-price">
              <span>INVERSIÓN / PRECIO</span>
              <strong>${s.priceTag}</strong>
            </div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="ln-btn ln-btn--yellow dossier-wa">
              <span>COTIZAR POR WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    `;
    if (trackEl) trackEl.appendChild(card);
    return card;
  });

  let activeFilter = 'all';
  let visibleCards = [...allCards];
  let activePos = 0;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function syncFlipButtonText() {
    if (!flipBtn) return;
    const centerCard = visibleCards[activePos];
    const flipped = centerCard ? centerCard.classList.contains('is-flipped') : false;
    const span = flipBtn.querySelector('span');
    if (span) {
      span.textContent = flipped ? 'CERRAR FICHA COMPLETA' : 'VER FICHA (QUÉ ES • POR QUÉ)';
    }
  }

  function closeAllFlips() {
    allCards.forEach((c) => c.classList.remove('is-flipped'));
    syncFlipButtonText();
  }

  function buildDots() {
    if (!cflowDots) return;
    cflowDots.innerHTML = '';
    visibleCards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cflow-dot' + (idx === activePos ? ' is-active' : '');
      dot.setAttribute('aria-label', `Ver servicio ${idx + 1}`);
      dot.addEventListener('click', () => {
        closeAllFlips();
        activePos = idx;
        renderCoverflow();
      });
      cflowDots.appendChild(dot);
    });
  }

  function getCircularOffset(index, current, length) {
    if (length <= 1) return 0;
    let diff = index - current;
    if (length >= 5) {
      if (diff > length / 2) diff -= length;
      if (diff < -length / 2) diff += length;
    }
    return diff;
  }

  function renderCoverflow() {
    const total = visibleCards.length;
    if (!total) return;
    if (activePos >= total) activePos = 0;
    if (activePos < 0) activePos = total - 1;

    const w = window.innerWidth;
    const stepX = w <= 400 ? 122 : w <= 640 ? 148 : w <= 900 ? 186 : w <= 1080 ? 214 : 244;

    allCards.forEach((card) => {
      if (!visibleCards.includes(card)) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.visibility = 'hidden';
        card.classList.remove('is-center', 'is-flipped');
      }
    });

    visibleCards.forEach((card, idx) => {
      const offset = getCircularOffset(idx, activePos, total);
      const absOff = Math.abs(offset);

      card.classList.toggle('is-center', offset === 0);
      if (offset !== 0) card.classList.remove('is-flipped');

      if (absOff > 2) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.visibility = 'hidden';
        card.style.zIndex = '0';
        const sign = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(${Math.round(sign * stepX * 2.4)}px, 0, -240px) scale(0.58)`;
        return;
      }

      card.style.visibility = 'visible';
      const tx = Math.round(offset * stepX);
      card.style.opacity = offset === 0 ? '1' : absOff === 1 ? '0.68' : '0.38';
      card.style.pointerEvents = 'auto';
      card.style.zIndex = String(10 - absOff);

      if (offset === 0) {
        // Snap center card to exact 1:1 device pixels (eliminates 3D GPU texture magnification blur)
        card.style.transform = 'translate3d(0px, 0px, 0px) scale(1) rotateY(0deg)';
      } else {
        const tz = -absOff * 105;
        const scale = absOff === 1 ? 0.82 : 0.66;
        const rotY = offset > 0 ? -15 : 15;
        card.style.transform = `translate3d(${tx}px, 0px, ${tz}px) scale(${scale}) rotateY(${rotY}deg)`;
      }
    });

    const centerCard = visibleCards[activePos];
    const origIdx = Number(centerCard.dataset.idx || 0);
    const s = services[origIdx];

    if (cflowCounter) cflowCounter.textContent = `${pad2(activePos + 1)} / ${pad2(total)}`;
    if (s) {
      if (dockBadge) dockBadge.textContent = s.badge;
      if (dockTitle) dockTitle.textContent = s.title;
      if (dockDesc) dockDesc.textContent = `${s.queEs} ${s.paraQue}`;
      if (dockPrice) dockPrice.textContent = s.priceTag;
      if (cflowDockCheck) {
        cflowDockCheck.dataset.quoteId = s.quoteId;
        cflowDockCheck.checked = selectedMap.has(s.quoteId);
        const lblTxt = cflowDockCheck.closest('.quote-toggle')?.querySelector('.quote-toggle__txt');
        if (lblTxt) {
          lblTxt.textContent = selectedMap.has(s.quoteId) ? 'Agregado ✓' : '+ Agregar a mi cotización';
        }
      }
    }
    if (dockWa && centerCard.dataset.wa) dockWa.href = centerCard.dataset.wa;

    if (cflowDots) {
      cflowDots.querySelectorAll('.cflow-dot').forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activePos);
      });
    }

    syncFlipButtonText();
  }

  function applyFilter(filterKey) {
    activeFilter = filterKey;
    closeAllFlips();
    catTabs.forEach((tab) => {
      const isMatch = tab.dataset.filter === filterKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    visibleCards =
      filterKey === 'all'
        ? [...allCards]
        : filterKey === 'div-3-4'
          ? allCards.filter((c) => c.dataset.div === 'div-3' || c.dataset.div === 'div-4')
          : allCards.filter((c) => c.dataset.div === filterKey);

    activePos = 0;
    buildDots();
    renderCoverflow();
  }

  /* ==========================================================================
     7. HORIZONTAL SNAP CAROUSELS (PAQUETES + DESTACADOS SENAPI) & HUB TABS
     ========================================================================== */
  function createHorizontalCarousel({ trackEl, prevBtn, nextBtn, dotsEl, counterEl, labelPrefix }) {
    if (!trackEl) return () => {};
    let currentIdx = 0;

    const getItems = () => Array.from(trackEl.children);

    const updateUI = () => {
      const items = getItems();
      const total = items.length;
      if (!total) return;
      if (counterEl) counterEl.textContent = `${pad2(currentIdx + 1)} / ${pad2(total)}`;
      if (dotsEl) {
        dotsEl.querySelectorAll('.mini-dot').forEach((d, idx) => {
          d.classList.toggle('is-active', idx === currentIdx);
        });
      }
    };

    const scrollToIndex = (idx) => {
      const items = getItems();
      if (!items.length) return;
      const wrapped = ((idx % items.length) + items.length) % items.length;
      currentIdx = wrapped;
      const target = items[wrapped];
      const leftPos = target.offsetLeft - trackEl.offsetLeft;
      trackEl.scrollTo({ left: Math.max(0, leftPos), behavior: prefersReduced ? 'auto' : 'smooth' });
      updateUI();
    };

    const rebuild = () => {
      const items = getItems();
      if (dotsEl) {
        dotsEl.innerHTML = items
          .map(
            (_, idx) =>
              `<button type="button" class="mini-dot${idx === currentIdx ? ' is-active' : ''}" aria-label="${labelPrefix} ${idx + 1}"></button>`
          )
          .join('');
        dotsEl.querySelectorAll('.mini-dot').forEach((dot, idx) => {
          dot.addEventListener('click', () => scrollToIndex(idx));
        });
      }
      updateUI();
    };

    if (prevBtn) prevBtn.addEventListener('click', () => scrollToIndex(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToIndex(currentIdx + 1));

    let scrollTimer = null;
    trackEl.addEventListener(
      'scroll',
      () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const items = getItems();
          if (!items.length) return;
          const scrollLeft = trackEl.scrollLeft;
          let bestIdx = 0;
          let bestDist = Infinity;
          items.forEach((item, idx) => {
            const dist = Math.abs(item.offsetLeft - trackEl.offsetLeft - scrollLeft);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = idx;
            }
          });
          currentIdx = bestIdx;
          updateUI();
        }, 60);
      },
      { passive: true }
    );

    rebuild();
    return rebuild;
  }

  const syncPkgCarousel = createHorizontalCarousel({
    trackEl: document.getElementById('packagesGrid'),
    prevBtn: document.getElementById('pkgPrev'),
    nextBtn: document.getElementById('pkgNext'),
    dotsEl: document.getElementById('pkgDots'),
    counterEl: document.getElementById('pkgCounter'),
    labelPrefix: 'Ver paquete'
  });

  var syncSenapiFeatCarousel = createHorizontalCarousel({
    trackEl: senapiFeaturedGrid,
    prevBtn: document.getElementById('senapiFeatPrev'),
    nextBtn: document.getElementById('senapiFeatNext'),
    dotsEl: document.getElementById('senapiFeatDots'),
    counterEl: document.getElementById('senapiFeatCounter'),
    labelPrefix: 'Ver trámite'
  });

  const hubTabs = Array.from(document.querySelectorAll('.hub-tab[data-hub-tab]'));
  const hubPanels = Array.from(document.querySelectorAll('.hub-panel[data-hub-panel]'));
  const senapiSubTabs = Array.from(document.querySelectorAll('.senapi-subtab[data-senapi-sub]'));
  const senapiSubPanels = Array.from(document.querySelectorAll('.senapi-subpanel[data-senapi-panel]'));

  function setSenapiSubTab(subKey) {
    senapiSubTabs.forEach((btn) => {
      const act = btn.dataset.senapiSub === subKey;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    senapiSubPanels.forEach((panel) => {
      const act = panel.dataset.senapiPanel === subKey;
      panel.classList.toggle('is-active', act);
      panel.hidden = !act;
    });
    if (subKey === 'featured' && typeof syncSenapiFeatCarousel === 'function') {
      requestAnimationFrame(() => syncSenapiFeatCarousel());
    }
  }

  function openHubTab(tabKey, opts = {}) {
    const targetPanel = tabKey === 'music' || tabKey === 'ar' ? 'carousel' : tabKey;

    hubTabs.forEach((btn) => {
      const act = btn.dataset.hubTab === tabKey;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    hubPanels.forEach((panel) => {
      const act = panel.dataset.hubPanel === targetPanel;
      panel.classList.toggle('is-active', act);
      panel.hidden = !act;
    });

    if (tabKey === 'music') {
      applyFilter('div-1');
    } else if (tabKey === 'ar') {
      applyFilter('div-3-4');
    } else if (tabKey === 'carousel') {
      applyFilter(opts.filter || 'all');
    } else if (tabKey === 'packages') {
      requestAnimationFrame(() => syncPkgCarousel());
    } else if (tabKey === 'senapi') {
      setSenapiSubTab(opts.senapiSub || 'featured');
    }

    if (opts.scrollToHub) {
      const hubEl = document.getElementById('servicios');
      if (hubEl) hubEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  hubTabs.forEach((btn) => {
    btn.addEventListener('click', () => openHubTab(btn.dataset.hubTab || 'carousel'));
  });

  senapiSubTabs.forEach((btn) => {
    btn.addEventListener('click', () => setSenapiSubTab(btn.dataset.senapiSub || 'featured'));
  });

  document.querySelectorAll('[data-open-hub]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const tabKey = link.getAttribute('data-open-hub');
      const senapiSub = link.getAttribute('data-open-senapi-sub') || 'featured';
      const filterKey = link.getAttribute('data-jump-filter') || undefined;
      if (tabKey) {
        e.preventDefault();
        openHubTab(tabKey, { senapiSub, filter: filterKey, scrollToHub: true });
      }
    });
  });

  allCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;

      const closeBtn = e.target.closest('.dossier-close');
      if (closeBtn) {
        e.stopPropagation();
        card.classList.remove('is-flipped');
        syncFlipButtonText();
        return;
      }

      const idxInVisible = visibleCards.indexOf(card);
      if (idxInVisible === -1) return;

      if (idxInVisible !== activePos) {
        closeAllFlips();
        activePos = idxInVisible;
        renderCoverflow();
      } else {
        card.classList.toggle('is-flipped');
        syncFlipButtonText();
      }
    });
  });

  if (flipBtn) {
    flipBtn.addEventListener('click', () => {
      const centerCard = visibleCards[activePos];
      if (!centerCard) return;
      centerCard.classList.toggle('is-flipped');
      syncFlipButtonText();
    });
  }

  if (cflowPrev) {
    cflowPrev.addEventListener('click', () => {
      closeAllFlips();
      activePos = (activePos - 1 + visibleCards.length) % visibleCards.length;
      renderCoverflow();
    });
  }

  if (cflowNext) {
    cflowNext.addEventListener('click', () => {
      closeAllFlips();
      activePos = (activePos + 1) % visibleCards.length;
      renderCoverflow();
    });
  }

  catTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const fk = tab.dataset.filter || 'all';
      const mappedHub = fk === 'div-1' ? 'music' : fk === 'div-3' || fk === 'div-4' ? 'ar' : 'carousel';
      hubTabs.forEach((hb) => {
        const act = hb.dataset.hubTab === mappedHub;
        hb.classList.toggle('is-active', act);
        hb.setAttribute('aria-selected', String(act));
      });
      applyFilter(fk);
    });
  });

  if (cflowStage) {
    let startX = 0;
    let pointerDown = false;

    cflowStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      startX = e.clientX;
      pointerDown = true;
      cflowStage.classList.add('is-dragging');
    });

    const endDrag = (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      cflowStage.classList.remove('is-dragging');
      if (typeof e.clientX !== 'number') return;
      const delta = e.clientX - startX;
      const threshold = window.innerWidth <= 900 ? 34 : 48;
      if (Math.abs(delta) > threshold) {
        closeAllFlips();
        activePos =
          delta < 0
            ? (activePos + 1) % visibleCards.length
            : (activePos - 1 + visibleCards.length) % visibleCards.length;
        renderCoverflow();
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') {
      closeAllFlips();
      activePos = (activePos + 1) % visibleCards.length;
      renderCoverflow();
    } else if (e.key === 'ArrowLeft') {
      closeAllFlips();
      activePos = (activePos - 1 + visibleCards.length) % visibleCards.length;
      renderCoverflow();
    } else if (e.key === 'Escape') {
      closeAllFlips();
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderCoverflow, 100);
  });

  applyFilter(activeFilter);

  /* ==========================================================================
     8. RECORD LABEL NAVBAR, ROSTER CAROUSEL, WEB AUDIO PREVIEWS & QUICK PITCH
     ========================================================================== */
  const topNavbar = document.getElementById('topNavbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (topNavbar) {
    const syncNavScroll = () => {
      topNavbar.classList.toggle('is-scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', syncNavScroll, { passive: true });
    syncNavScroll();
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const navSectionLinks = Array.from(document.querySelectorAll('.ln-nav__link[data-nav-section]'));
  if ('IntersectionObserver' in window && navSectionLinks.length) {
    const secMap = new Map();
    navSectionLinks.forEach((link) => {
      const id = link.getAttribute('data-nav-section');
      const sec = id ? document.getElementById(id) : null;
      if (sec) secMap.set(sec, id);
    });
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = secMap.get(entry.target);
            if (!activeId) return;
            navSectionLinks.forEach((lnk) => {
              lnk.classList.toggle('is-active', lnk.getAttribute('data-nav-section') === activeId);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    secMap.forEach((_, sec) => navObs.observe(sec));
  }

  // Roster Carousel Arrows (scrolls horizontally on tablet/mobile or cycles active highlight)
  const artistsTrack = document.getElementById('artistsTrack');
  const artistPrev = document.getElementById('artistPrev');
  const artistNext = document.getElementById('artistNext');
  if (artistsTrack && artistPrev && artistNext) {
    const scrollArtists = (dir) => {
      const card = artistsTrack.querySelector('.ln-artist-card');
      const step = card ? card.getBoundingClientRect().width + 20 : 300;
      if (artistsTrack.scrollWidth > artistsTrack.clientWidth + 8) {
        artistsTrack.scrollBy({ left: dir * step, behavior: prefersReduced ? 'auto' : 'smooth' });
      } else {
        artistsTrack.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    };
    artistPrev.addEventListener('click', () => scrollArtists(-1));
    artistNext.addEventListener('click', () => scrollArtists(1));
  }

  // Synthesized Studio Beat Preview Engine (Web Audio API — zero external audio latency)
  let audioCtx = null;
  let beatTimer = null;
  let playingBeatId = null;

  const BEAT_PRESETS = {
    trap: { bpm: 140, root: 55, chord: [220, 261.63, 329.63], kickSteps: [0, 6, 10], hatMod: 2 },
    rnb: { bpm: 100, root: 65.41, chord: [261.63, 311.13, 392.0], kickSteps: [0, 7, 10], hatMod: 2 },
    afro: { bpm: 106, root: 58.27, chord: [233.08, 293.66, 349.23], kickSteps: [0, 3, 6, 10, 12], hatMod: 2 },
    hiphop: { bpm: 92, root: 49.0, chord: [196.0, 233.08, 293.66], kickSteps: [0, 8, 10], hatMod: 2 }
  };

  function stopBeatPreview() {
    if (beatTimer) {
      clearInterval(beatTimer);
      beatTimer = null;
    }
    playingBeatId = null;
    document.querySelectorAll('.ln-artist-card.is-playing').forEach((c) => c.classList.remove('is-playing'));
  }

  function triggerKick(ctx, time, freq) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2.4, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.09);
    gain.gain.setValueAtTime(0.34, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.35);
  }

  function triggerHat(ctx, time, accent) {
    const bufSize = Math.floor(ctx.sampleRate * 0.04);
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6800;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.09 : 0.045, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(time);
  }

  function triggerChord(ctx, time, freqs) {
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1350, time);
      gain.gain.setValueAtTime(0.045, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.65);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.68);
    });
  }

  function toggleBeatPreview(beatId) {
    if (playingBeatId === beatId) {
      stopBeatPreview();
      return;
    }
    stopBeatPreview();
    const preset = BEAT_PRESETS[beatId] || BEAT_PRESETS.trap;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    playingBeatId = beatId;
    const card = document.querySelector(`.ln-artist-card[data-beat-id="${beatId}"]`);
    if (card) card.classList.add('is-playing');

    let step = 0;
    const stepMs = (60 / preset.bpm / 4) * 1000;
    const tick = () => {
      if (!audioCtx || playingBeatId !== beatId) return;
      const now = audioCtx.currentTime;
      const s = step % 16;
      if (preset.kickSteps.includes(s)) triggerKick(audioCtx, now, preset.root);
      if (s === 4 || s === 12) triggerHat(audioCtx, now, true);
      else if (s % preset.hatMod === 0) triggerHat(audioCtx, now, false);
      if (s === 0 || s === 8) triggerChord(audioCtx, now, preset.chord);
      step++;
      if (step >= 64) stopBeatPreview();
    };
    tick();
    beatTimer = setInterval(tick, stepMs);
  }

  document.querySelectorAll('[data-play-beat]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const beatId = btn.getAttribute('data-play-beat');
      if (beatId) toggleBeatPreview(beatId);
    });
  });

  // Quick Demo / Inquiry Pitch Form -> Direct WhatsApp
  const quickPitchForm = document.getElementById('quickPitchForm');
  const quickPitchInput = document.getElementById('quickPitchInput');
  if (quickPitchForm) {
    quickPitchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = quickPitchInput && quickPitchInput.value.trim()
        ? quickPitchInput.value.trim()
        : 'Quiero información para producir, distribuir o registrar mi proyecto musical en Lextech Music.';
      const msg = `Hola Rodrigo, te escribo desde el portal del sello Lextech Music:\n\n"${val}"\n\nQuedo atento para conversar.`;
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    });
  }
});
