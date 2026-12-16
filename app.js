document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '59176264631';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
     2. CENTRALIZED CATALOG & SENAPI TARIFF DATA ("TODO INCLUIDO")
     ========================================================================== */
  const PROFILE_LABELS = {
    artist: 'Artistas & Creadores',
    company: 'Empresas, Sellos & Marcas'
  };

  const ipTariffs = [
    {
      id: 'ip-busqueda',
      title: 'Búsqueda de Antecedentes Marcarios',
      scope: 'Informe de viabilidad fonética y gráfica previo al registro.',
      artist: { min: 250, max: 250, label: 'Bs 250', note: '(Bonificada si registra)' },
      company: { min: 350, max: 350, label: 'Bs 350', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-marca-nom',
      title: 'Registro de Marca Denominativa (Nombre)',
      scope: 'Gestión integral ante SENAPI y Gaceta hasta obtención de título.',
      artist: { min: 2800, max: 2800, label: 'Bs 2.800', note: 'Tarifa todo incluido' },
      company: { min: 4500, max: 4500, label: 'Bs 4.500', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-marca-fig',
      title: 'Registro de Marca Figurativa (Logotipo)',
      scope: 'Protección legal del diseño y logotipo hasta emisión de título.',
      artist: { min: 2800, max: 2800, label: 'Bs 2.800', note: 'Tarifa todo incluido' },
      company: { min: 4500, max: 4500, label: 'Bs 4.500', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-obra-mus',
      title: 'Registro de Obra Musical / Fonograma',
      scope: 'Inscripción y protección de 1 a 15 canciones en un solo trámite.',
      artist: { min: 800, max: 800, label: 'Bs 800', note: 'Tarifa todo incluido' },
      company: { min: 1200, max: 1200, label: 'Bs 1.200', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-obra-av',
      title: 'Registro de Obra Literaria / Audiovisual',
      scope: 'Protección de letras, guiones o piezas audiovisuales musicales.',
      artist: { min: 800, max: 800, label: 'Bs 800', note: 'Tarifa todo incluido' },
      company: { min: 1200, max: 1200, label: 'Bs 1.200', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-asesoria',
      title: 'Asesoría Legal Musical / Dirección A&R (1h)',
      scope: 'Diagnóstico contractual, regalías y hoja de ruta de lanzamiento.',
      artist: { min: 250, max: 250, label: 'Bs 250', note: 'Sesión 1 hora' },
      company: { min: 400, max: 400, label: 'Bs 400', note: 'Sesión 1 hora' }
    },
    {
      id: 'legal-revision',
      title: 'Revisión y Auditoría de Contrato Musical',
      scope: 'Lectura crítica, cláusulas abusivas, regalías y cesiones antes de firmar.',
      artist: { min: 100, max: 100, label: 'Bs 100', note: 'Tarifa fija todo incluido' },
      company: { min: 100, max: 100, label: 'Bs 100', note: 'Tarifa fija todo incluido' }
    },
    {
      id: 'legal-redaccion',
      title: 'Redacción de Contrato Musical a Medida',
      scope: 'Contratos fonográficos, featuring, Split Sheets, beats, licencias o DJs.',
      artist: { min: 200, max: 200, label: 'Bs 200', note: 'Tarifa fija todo incluido' },
      company: { min: 200, max: 200, label: 'Bs 200', note: 'Tarifa fija todo incluido' }
    },
    {
      id: 'legal-anulacion',
      title: 'Rescisión, Nulidad y Renegociación de Contratos 360º',
      scope: 'Evaluación legal para anular, resolver o renegociar acuerdos 360º y liberar másters.',
      artist: { min: 0, max: 0, label: 'A consulta', note: 'Según complejidad del caso', isConsult: true },
      company: { min: 0, max: 0, label: 'A consulta', note: 'Según complejidad del caso', isConsult: true }
    },
    {
      id: 'legal-procesos',
      title: 'Procesos Legales y Defensa en la Industria Musical',
      scope: 'Patrocinio en litigios, plagio, regalías impagas, usurpación de marca o shows.',
      artist: { min: 0, max: 0, label: 'A consulta', note: 'Según instancia y caso', isConsult: true },
      company: { min: 0, max: 0, label: 'A consulta', note: 'Según instancia y caso', isConsult: true }
    },
    {
      id: 'ip-renovacion',
      title: 'Renovación de Marca (cada 10 años)',
      scope: 'Gestión completa de renovación decenal ante SENAPI.',
      artist: { min: 2200, max: 2200, label: 'Bs 2.200', note: 'Tarifa todo incluido' },
      company: { min: 3000, max: 3000, label: 'Bs 3.000', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-transferencia',
      title: 'Transferencia o Licencia de Uso de Marca',
      scope: 'Contrato legal e inscripción de transferencia o licencia.',
      artist: { min: 1500, max: 1500, label: 'Bs 1.500', note: 'Tarifa todo incluido' },
      company: { min: 2250, max: 2250, label: 'Bs 2.250', note: 'Tarifa todo incluido' }
    },
    {
      id: 'ip-oposicion',
      title: 'Oposición o Defensa de Marca',
      scope: 'Memoriales jurídicos, respaldo probatorio y seguimiento.',
      artist: { min: 3000, max: 4500, label: 'Bs 3.000 – 4.500', note: 'Tarifa todo incluido' },
      company: { min: 5250, max: 5250, label: 'Bs 5.250', note: 'Tarifa todo incluido' }
    }
  ];

  const quoteCatalog = [
    // Grupo 1: Paquetes Estratégicos
    { id: 'pkg-lanzamiento', group: 'Paquetes Estratégicos', title: 'Paquete Lanzamiento Single', min: 3600, max: 3600, label: 'Bs 3.600', isModular: false },
    { id: 'pkg-identidad', group: 'Paquetes Estratégicos', title: 'Paquete Identidad Artística', min: 5800, max: 5800, label: 'Bs 5.800', isModular: false },
    { id: 'pkg-artista360', group: 'Paquetes Estratégicos', title: 'Paquete Artista 360º Completo', min: 6900, max: 6900, label: 'Bs 6.900', isModular: false },
    { id: 'pkg-sello', group: 'Paquetes Estratégicos', title: 'Paquete Empresa / Sello Básico', min: 7900, max: 7900, label: 'Bs 7.900', isModular: false },
    // Grupo 2: Producción & EPK
    { id: 'prod-llave', group: 'Producción & EPK', title: 'Producción Musical Integral "Llave en Mano"', min: 3000, max: 3000, label: 'Bs 3.000', isModular: false },
    { id: 'prod-beat', group: 'Producción & EPK', title: 'Creación de Beat Original a Medida (Custom Beat)', min: 800, max: 1500, label: 'Bs 800 – 1.500', isModular: false },
    { id: 'prod-letra', group: 'Producción & EPK', title: 'Composición Musical y Venta de Letras Inéditas', min: 700, max: 1500, label: 'Bs 700 – 1.500', isModular: false },
    { id: 'prod-epk', group: 'Producción & EPK', title: 'Portafolio Web Artístico (EPK Digital)', min: 0, max: 0, label: 'Según módulos', isModular: true }
  ];

  ipTariffs.forEach((item) => {
    quoteCatalog.push({
      id: item.id,
      group: 'Propiedad Intelectual & Contratos SENAPI',
      title: item.title,
      tariffRef: item,
      isModular: false
    });
  });

  let activeProfile = 'artist';
  const selectedIds = new Set();

  function formatBs(value) {
    return 'Bs ' + Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getItemRate(item) {
    if (item.tariffRef) {
      return item.tariffRef[activeProfile];
    }
    return { min: item.min, max: item.max, label: item.label, note: 'Todo incluido' };
  }

  function buildWhatsAppUrl(customBody) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customBody)}`;
  }

  /* ==========================================================================
     3. BLOQUE C TARIFF TABLE + PROFILE SWITCHER + QUOTE BUILDER SYNC
     ========================================================================== */
  const tariffTableBody = document.getElementById('tariffTableBody');
  const tariffModeLabel = document.getElementById('tariffModeLabel');
  const profileButtons = document.querySelectorAll('.profile-switch__btn');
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

  let isSummaryInView = false;
  const quoteSummaryPanel = document.querySelector('.quote-summary-panel');
  if ('IntersectionObserver' in window && quoteSummaryPanel) {
    const dockObs = new IntersectionObserver(
      (entries) => {
        isSummaryInView = entries.some((entry) => entry.isIntersecting);
        if (quoteDock) {
          quoteDock.classList.toggle('is-visible', selectedIds.size > 0 && !isSummaryInView);
        }
      },
      { threshold: 0.25 }
    );
    dockObs.observe(quoteSummaryPanel);
  }

  function renderTariffTable() {
    if (!tariffTableBody) return;
    const artistLabel = PROFILE_LABELS[activeProfile];
    if (tariffModeLabel) tariffModeLabel.textContent = artistLabel;

    tariffTableBody.innerHTML = ipTariffs
      .map((item) => {
        const rate = item[activeProfile];
        const isChecked = selectedIds.has(item.id);
        const artistName = quoteArtistName && quoteArtistName.value.trim() ? ` (${quoteArtistName.value.trim()})` : '';
        const rowWa = buildWhatsAppUrl(
          `Hola Rodrigo${artistName}, en modalidad "${artistLabel}" deseo solicitar: ${item.title} (${rate.label} Todo Incluido) y agendar una sesión.`
        );
        return `
          <tr class="${isChecked ? 'is-selected' : ''}" data-quote-id="${item.id}">
            <td><span class="tariff-service-name">${item.title}</span></td>
            <td><span class="tariff-scope">${item.scope}</span></td>
            <td>
              <span class="tariff-price-badge">${rate.label}</span>
              <span class="tariff-price-note">${rate.note}</span>
            </td>
            <td>
              <div class="tariff-row-actions">
                <label class="quote-toggle">
                  <input type="checkbox" class="quote-check" data-quote-id="${item.id}" ${isChecked ? 'checked' : ''} />
                  <span>Cotizar</span>
                </label>
                <a href="${rowWa}" target="_blank" rel="noopener noreferrer" class="mini-wa-btn glow-btn">WHATSAPP &#10022;</a>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function renderQuoteChecklist() {
    if (!quoteChecklistGroups) return;
    const groups = ['Paquetes Estratégicos', 'Producción & EPK', 'Propiedad Intelectual & Contratos SENAPI'];
    quoteChecklistGroups.innerHTML = groups
      .map((groupName) => {
        const items = quoteCatalog.filter((it) => it.group === groupName);
        const chipsHtml = items
          .map((item) => {
            const rate = getItemRate(item);
            const isChecked = selectedIds.has(item.id);
            return `
              <label class="quote-chip ${isChecked ? 'is-selected' : ''}" data-quote-id="${item.id}">
                <span class="quote-chip__left">
                  <input type="checkbox" class="quote-check" data-quote-id="${item.id}" ${isChecked ? 'checked' : ''} />
                  <span class="quote-chip__label">${item.title}</span>
                </span>
                <span class="quote-chip__price">${rate.label}</span>
              </label>
            `;
          })
          .join('');
        return `
          <div class="quote-group">
            <h4 class="quote-group__title">${groupName}</h4>
            <div class="quote-chips-wrap">${chipsHtml}</div>
          </div>
        `;
      })
      .join('');
  }

  function syncQuoteState() {
    const selectedItems = quoteCatalog.filter((it) => selectedIds.has(it.id));

    document.querySelectorAll('.quote-check').forEach((chk) => {
      chk.checked = selectedIds.has(chk.dataset.quoteId);
    });

    document.querySelectorAll('[data-quote-id]').forEach((el) => {
      const id = el.dataset.quoteId;
      if (!el.matches('input')) {
        el.classList.toggle('is-selected', selectedIds.has(id));
      }
    });

    let sumMin = 0;
    let sumMax = 0;
    let hasModular = false;
    let hasConsult = false;

    selectedItems.forEach((item) => {
      const rate = getItemRate(item);
      sumMin += rate.min;
      sumMax += rate.max;
      if (item.isModular) hasModular = true;
      if (rate.isConsult) hasConsult = true;
    });

    let totalStr = 'Bs 0';
    if (selectedItems.length > 0) {
      const suffix =
        hasModular && hasConsult
          ? ' + EPK modular y a consulta'
          : hasModular
            ? ' + EPK modular'
            : hasConsult
              ? ' + servicios a consulta'
              : '';
      if (sumMin === 0 && sumMax === 0) {
        totalStr = hasModular && !hasConsult ? 'Cotización según módulos EPK' : 'A consulta según evaluación del caso';
      } else if (sumMin === sumMax) {
        totalStr = `${formatBs(sumMin)}${suffix}`;
      } else {
        const rangeStr = `${formatBs(sumMin)} – ${formatBs(sumMax).replace('Bs ', '')}`;
        totalStr = `${rangeStr}${suffix}`;
      }
    }

    if (quoteCountBadge) {
      quoteCountBadge.textContent = `${selectedItems.length} SELECCIONADO${selectedItems.length === 1 ? '' : 'S'}`;
    }
    if (quoteTotalDisplay) {
      quoteTotalDisplay.textContent = totalStr;
    }

    if (quoteSelectedList) {
      if (selectedItems.length === 0) {
        quoteSelectedList.innerHTML =
          '<p class="quote-empty-msg">Marca uno o más paquetes o servicios para ver el detalle y calcular tu presupuesto cerrado en Bs.</p>';
      } else {
        quoteSelectedList.innerHTML = selectedItems
          .map((item) => {
            const rate = getItemRate(item);
            return `
              <div class="quote-selected-item">
                <span>${item.title}</span>
                <strong class="quote-item-price">${rate.label}</strong>
              </div>
            `;
          })
          .join('');
      }
    }

    if (quoteTotalNote) {
      if (selectedItems.length === 0) {
        quoteTotalNote.textContent =
          'Selecciona servicios arriba o directamente desde los bloques de Paquetes, Producción, Contratos y Tarifario SENAPI.';
      } else if (hasConsult) {
        quoteTotalNote.textContent =
          'Incluye evaluación jurídica a consulta según el caso concreto (procesos legales / rescisión 360º), además de tarifas cerradas en Bs.';
      } else if (hasModular) {
        quoteTotalNote.textContent =
          'Incluye Portafolio Web EPK (a definir según módulos) + tarifas cerradas Todo Incluido en Bolivianos.';
      } else {
        quoteTotalNote.textContent =
          'Tarifa final estimada Todo Incluido según el perfil seleccionado, sin costos ocultos.';
      }
    }

    const artistText = quoteArtistName && quoteArtistName.value.trim() ? quoteArtistName.value.trim() : 'No especificado';
    const profileLabel = PROFILE_LABELS[activeProfile];
    let waText;

    if (selectedItems.length === 0) {
      waText = `Hola Rodrigo, soy ${artistText} (Perfil: ${profileLabel}). Quiero asesoría sobre tus paquetes y servicios musicales y agendar una sesión contigo.`;
    } else {
      const lines = selectedItems.map((it) => `• ${it.title}: ${getItemRate(it).label}`).join('\n');
      waText =
        `Hola Rodrigo, te envío mi cotización desde tu portafolio oficial:\n\n` +
        `• Artista / Sello: ${artistText}\n` +
        `• Perfil: ${profileLabel}\n\n` +
        `Servicios seleccionados (Todo Incluido):\n${lines}\n\n` +
        `• Total Estimado: ${totalStr}\n\n` +
        `Por favor indícame fecha y hora disponibles para agendar nuestra sesión.`;
    }

    const waHref = buildWhatsAppUrl(waText);
    if (quoteSendWaBtn) quoteSendWaBtn.href = waHref;
    if (quoteDockWa) quoteDockWa.href = waHref;
    if (quoteDockCount) {
      quoteDockCount.textContent = `${selectedItems.length} ITEM${selectedItems.length === 1 ? '' : 'S'} • ${profileLabel.toUpperCase()}`;
    }
    if (quoteDockTotal) quoteDockTotal.textContent = totalStr;
    if (quoteDock) quoteDock.classList.toggle('is-visible', selectedItems.length > 0 && !isSummaryInView);
  }

  document.addEventListener('change', (e) => {
    const chk = e.target.closest('.quote-check');
    if (!chk) return;
    const id = chk.dataset.quoteId;
    if (!id) return;
    if (chk.checked) {
      selectedIds.add(id);
    } else {
      selectedIds.delete(id);
    }
    syncQuoteState();
  });

  if (quoteArtistName) {
    quoteArtistName.addEventListener('input', syncQuoteState);
  }

  if (quoteClearBtn) {
    quoteClearBtn.addEventListener('click', () => {
      selectedIds.clear();
      syncQuoteState();
    });
  }

  profileButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextProfile = btn.dataset.profile;
      if (!nextProfile || nextProfile === activeProfile) return;
      activeProfile = nextProfile;
      profileButtons.forEach((b) => {
        const active = b.dataset.profile === activeProfile;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderTariffTable();
      renderQuoteChecklist();
      syncQuoteState();
    });
  });

  renderTariffTable();
  renderQuoteChecklist();
  syncQuoteState();

  /* ==========================================================================
     4. 15 EXECUTIVE SERVICES DATA FOR 3D COVERFLOW CAROUSEL
     ========================================================================== */
  const services = [
    {
      num: '01',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      badge: 'SERVICIO 01 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 800 – 3.500',
      img: 'assets/services/s01.webp',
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
      badge: 'SERVICIO 02 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 700 – 1.400',
      img: 'assets/services/s02.webp',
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
      badge: 'SERVICIO 03 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 600 – 1.200',
      img: 'assets/services/s03.webp',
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
      badge: 'SERVICIO 04 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      priceTag: 'Bs 3.000 (Todo incluido)',
      img: 'assets/services/s04.webp',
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
      badge: 'SERVICIO 05 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 800 Artistas / Bs 1.200 Sellos',
      img: 'assets/services/s05.webp',
      title: 'Registro de Obras y Fonogramas ante SENAPI',
      summary: 'Inscripción de 1 a 15 canciones en un solo trámite (Bs 800 Artistas / Bs 1.200 Sellos).',
      queEs: 'Protección formal de la obra musical (letra y composición) y del fonograma (máster) ante SENAPI en tarifa única todo incluido.',
      porQue: 'Sin registro oficial eres vulnerable a copias, disputas de autoría o reclamos indebidos en plataformas digitales.',
      paraQue: 'Proteger hasta 15 canciones en un solo trámite y acreditar titularidad legal antes de distribuir o negociar.',
      waMsg: 'Hola Rodrigo, quiero solicitar: 05. Registro de Obras y Fonogramas ante SENAPI (Inversión: Bs 800 Artistas / Bs 1.200 Sellos).'
    },
    {
      num: '06',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 06 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 2.800 (1 signo) / Bs 5.200 (Nombre + Logo)',
      img: 'assets/services/s06.webp',
      title: 'Registro de Marca Artística',
      summary: 'Viabilidad y registro de nombre artístico o logotipo hasta título (todo incluido).',
      queEs: 'Búsqueda previa y registro oficial de nombre artístico, agrupación, sello o logotipo ante SENAPI en tarifa todo incluido.',
      porQue: 'Evita que terceros registren tu nombre o isotipo y te impidan usar comercialmente tu propia identidad.',
      paraQue: 'Obtener el título oficial ante SENAPI: Bs 2.800 (1 signo) o Bs 5.200 (Nombre + Logo).',
      waMsg: 'Hola Rodrigo, quiero solicitar: 06. Registro de Marca Artística (Inversión: Bs 2.800 (1 signo) / Bs 5.200 (Nombre + Logo)).'
    },
    {
      num: '07',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 07 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 900 – 1.500 Artistas / Bs 1.800 – 3.000 Sellos',
      img: 'assets/services/s07.webp',
      title: 'Contratos de la Industria Musical',
      summary: 'Acuerdos integrales 360º, featuring, productores, cesiones y sync (y revisiones desde Bs 100 arriba).',
      queEs: 'Redacción y negociación integral de contratos fonográficos, acuerdos 360º, featuring, cesión de derechos y sincronización.',
      porQue: 'Un acuerdo informal o mal revisado puede hacerte perder derechos sobre tu máster o bloquear lanzamientos y regalías.',
      paraQue: 'Firmar con respaldo jurídico sólido (Bs 900 – 1.500 Artistas / Bs 1.800 – 3.000 Sellos en paquetes contractuales complejos).',
      waMsg: 'Hola Rodrigo, quiero cotizar: 07. Contratos de la Industria Musical (Inversión: Bs 900 – 1.500 Artistas / Bs 1.800 – 3.000 Sellos).'
    },
    {
      num: '08',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 08 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 750 – 1.200',
      img: 'assets/services/s08.webp',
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
      badge: 'SERVICIO 09 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: 'Bs 450 Sesión / Bs 1.200 mes',
      img: 'assets/services/s09.webp',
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
      badge: 'SERVICIO 10 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: 'Bs 350 Single / Bs 850 EP (o Alianza %)',
      img: 'assets/services/s10.webp',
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
      badge: 'SERVICIO 11 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      priceTag: '20% Comisión / Override sobre cierre',
      img: 'assets/services/s11.webp',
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
      badge: 'SERVICIO 12 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      priceTag: 'Bs 1.400 – 2.200',
      img: 'assets/services/s12.webp',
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
      badge: 'SERVICIO 13 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      priceTag: 'Bs 1.800 – 3.200',
      img: 'assets/services/s13.webp',
      title: 'Portafolios Web Artísticos (EPK Digital)',
      summary: 'Web oficial con biografía, Spotify/YouTube, agenda de shows y botón directo de booking.',
      queEs: 'Diseño y desarrollo de tu perfil web oficial (EPK) con biografía, reproductor de lanzamientos, redes y agenda de eventos.',
      porQue: 'Enviar archivos sueltos por chat resta autoridad frente a una vitrina oficial centralizada lista para contratación.',
      paraQue: 'Convertir visitas de promotores y fans en contrataciones directas con vitrina digital profesional.',
      waMsg: 'Hola Rodrigo, quiero cotizar: 13. Portafolios Web Artísticos EPK Digital (Inversión: Bs 1.800 – 3.200).'
    },
    {
      num: '14',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 14 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 1.500 – 3.000',
      img: 'assets/services/s14.webp',
      title: 'Renovación, Transferencia y Licencias de Marca',
      summary: 'Renovación decenal (Bs 2.200/3.000) e inscripción de transferencia o licencia (Bs 1.500/2.250).',
      queEs: 'Gestión decenal de renovación de marca cada 10 años y contratos legales con inscripción de transferencia o licencia de uso.',
      porQue: 'Vencer el plazo decenal hace perder la exclusividad marcaria; ceder una marca sin inscripción carece de oponibilidad.',
      paraQue: 'Mantener vigente tu marca o monetizar licencias de uso ante SENAPI en tarifa única todo incluido.',
      waMsg: 'Hola Rodrigo, quiero gestionar: 14. Renovación, Transferencia o Licencia de Uso de Marca ante SENAPI.'
    },
    {
      num: '15',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 15 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      priceTag: 'Bs 800 – 5.250',
      img: 'assets/services/s15.webp',
      title: 'Oposición, Defensa de Marca y Obra Audiovisual',
      summary: 'Memoriales y defensa marcaria (Bs 3.000–5.250) + Obra Literaria/Audiovisual (Bs 800/1.200).',
      queEs: 'Memoriales jurídicos, respaldo probatorio en oposiciones/defensas de marca e inscripción de obras literarias o audiovisuales.',
      porQue: 'Una oposición sin defensa técnica o un videoclip/guion sin registro deja expuestos tus activos más rentables.',
      paraQue: 'Defender tu marca en litigios administrativos y proteger letras, guiones y piezas audiovisuales con tarifa cerrada.',
      waMsg: 'Hola Rodrigo, necesito asesoría en: 15. Oposición/Defensa de Marca o Registro Audiovisual.'
    },
    {
      num: '16',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 16 // DIVISIÓN II — RESCISIÓN 360º & LITIGIOS MUSICALES',
      priceTag: 'A consulta (según caso)',
      img: 'assets/services/s16.webp',
      title: 'Rescisión de Contratos 360º y Procesos Musicales',
      summary: 'Anulación o renegociación de acuerdos 360º y patrocinio en procesos legales musicales.',
      queEs: 'Estrategia jurídica personalizada para anular o rescindir contratos 360º abusivos y defensa legal en procesos o litigios musicales.',
      porQue: 'Cada conflicto por regalías impagas, plagio, usurpación de marca o liberación de máster requiere un análisis procesal propio.',
      paraQue: 'Recuperar el control de tu carrera y catálogo ante incumplimientos o disputas judiciales/administrativas.',
      waMsg: 'Hola Rodrigo, quiero agendar consulta sobre: 16. Rescisión de Contrato 360º o Proceso Legal Musical.'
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
    const loadingAttr = idx <= 2 || idx >= services.length - 2 ? 'eager' : 'lazy';
    card.innerHTML = `
      <div class="cflow-card__inner">
        <div class="cflow-card__face cflow-card__face--front">
          <img src="${s.img}" alt="${s.title}" width="380" height="214" loading="${loadingAttr}" decoding="async" />
          <div class="cflow-card__shade"></div>
          <span class="cflow-card__tag">#${s.num} &bull; ${s.priceTag}</span>
          <div class="cflow-card__content">
            <h3>${s.title.toUpperCase()}</h3>
            <span class="cflow-card__line"></span>
            <p>${s.summary}</p>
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
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="oval-pill oval-pill--luminous glow-btn dossier-wa">
              <span>COTIZAR POR WHATSAPP</span>
              <i class="star" aria-hidden="true">&#10022;</i>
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

    const isMobile = window.innerWidth <= 640;
    const stepX = isMobile ? 136 : 220;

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
        card.style.transform = `translate3d(${sign * stepX * 2.4}px, 0, -240px) scale(0.58)`;
        return;
      }

      card.style.visibility = 'visible';
      const tx = offset * stepX;
      const tz = offset === 0 ? 20 : -absOff * 110;
      const scale = offset === 0 ? 1.04 : absOff === 1 ? 0.8 : 0.64;
      const rotY = offset === 0 ? 0 : offset > 0 ? -16 : 16;
      const opacity = offset === 0 ? 1 : absOff === 1 ? 0.62 : 0.34;

      card.style.opacity = String(opacity);
      card.style.pointerEvents = 'auto';
      card.style.zIndex = String(10 - absOff);
      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) scale(${scale}) rotateY(${rotY}deg)`;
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
        : allCards.filter((c) => c.dataset.div === filterKey);

    activePos = 0;
    buildDots();
    renderCoverflow();
  }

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
      applyFilter(tab.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const divKey = link.getAttribute('data-jump-filter');
      if (divKey) applyFilter(divKey);
    });
  });

  if (cflowStage) {
    let startX = 0;
    let pointerDown = false;

    cflowStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      startX = e.clientX;
      pointerDown = true;
    });

    window.addEventListener('pointerup', (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 48) {
        closeAllFlips();
        activePos =
          delta < 0
            ? (activePos + 1) % visibleCards.length
            : (activePos - 1 + visibleCards.length) % visibleCards.length;
        renderCoverflow();
      }
    });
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
});
