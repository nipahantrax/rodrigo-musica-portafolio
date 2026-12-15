document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '59176264631';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. CURSOR SPOTLIGHT ILLUMINATION ON BUTTONS & SURFACES
     ========================================================================== */
  function attachGlowTracking(root = document) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    root.querySelectorAll('.glow-btn, .spotlight-surface').forEach((el) => {
      if (el.dataset.glowBound) return;
      el.dataset.glowBound = '1';
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', `${x.toFixed(1)}%`);
        el.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }
  attachGlowTracking();

  /* ==========================================================================
     2. SCROLL PROGRESS BAR, HERO PARALLAX & REVEAL CHOREOGRAPHY
     ========================================================================== */
  const progressBar = document.getElementById('scrollProgress');
  const heroMasthead = document.getElementById('heroMasthead');
  const heroSubject = document.getElementById('heroSubject');

  function updateScrollEffects() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / docHeight))})`;
    }

    if (!prefersReduced && scrollTop < 700) {
      if (heroMasthead) {
        heroMasthead.style.transform = `translate3d(0, ${(scrollTop * 0.14).toFixed(1)}px, 0)`;
      }
      if (heroSubject) {
        heroSubject.style.transform = `translate3d(0, ${(scrollTop * 0.05).toFixed(1)}px, 0)`;
      }
    }
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollEffects();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealBlocks.forEach((b) => observer.observe(b));
  } else {
    revealBlocks.forEach((b) => b.classList.add('is-visible'));
  }

  /* ==========================================================================
     3. 13 EXECUTIVE SERVICES DATA (QUÉ ES • POR QUÉ • PARA QUÉ • PRECIO WA)
     ========================================================================== */
  const services = [
    {
      num: '01',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      badge: 'SERVICIO 01 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      img: 'assets/services/s01.webp',
      title: 'Creación de Beats e Instrumentales',
      summary: 'Custom beats originales por género y concepto sonoro, en full buyout o splits.',
      queEs: 'Producción de instrumentales originales a medida (custom beats) creados desde cero según tu género urbano o comercial y concepto sonoro.',
      porQue: 'Evitas usar pistas genéricas con problemas de copyright en YouTube/Spotify y obtienes exclusividad real sobre tu sonido.',
      paraQue: 'Lanzar sencillos con identidad propia bajo modalidad de cesión total (full buyout) o coautoría editorial (splits).',
      waMsg: 'Hola Rodrigo, quiero consultar el precio y detalles de: 01. Creación de Beats e Instrumentales (Full Buyout o Splits).'
    },
    {
      num: '02',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      badge: 'SERVICIO 02 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      img: 'assets/services/s02.webp',
      title: 'Composición Musical y Arreglos',
      summary: 'Melodías, estructuras armónicas, hooks comerciales y arreglos de exportación.',
      queEs: 'Diseño de melodías principales, progresiones armónicas, ganchos comerciales (hooks) y arreglos vocales o instrumentales.',
      porQue: 'Una canción memorable necesita estructura profesional, dinámica y un hook que retenga al oyente desde los primeros segundos.',
      paraQue: 'Elevar tus demos al estándar de exportación para radio, playlists editoriales y sincronización.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 02. Composición Musical y Arreglos.'
    },
    {
      num: '03',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      badge: 'SERVICIO 03 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      img: 'assets/services/s03.webp',
      title: 'Venta y Cesión de Letras (Songwriting)',
      summary: 'Letras inéditas y por encargo entregadas con su Split Sheet lista para registro.',
      queEs: 'Adquisición de letras inéditas o composición lírica por encargo adaptada al timbre, métrica y estilo del intérprete.',
      porQue: 'Te garantiza una letra original sin riesgos de plagio y con porcentajes autorales claros desde el primer día.',
      paraQue: 'Grabar temas listos para estreno junto con su Hoja de Reparto (Split Sheet) lista para registro legal.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 03. Venta y Cesión de Letras (Songwriting con Split Sheet).'
    },
    {
      num: '04',
      div: 'div-1',
      divShort: 'DIVISIÓN I',
      badge: 'SERVICIO 04 // DIVISIÓN I — CREACIÓN MUSICAL, PRODUCCIÓN Y CATÁLOGO',
      img: 'assets/services/s04.webp',
      title: 'Producción Fonográfica "Llave en Mano"',
      summary: 'Grabación vocal, mezcla, mastering y paquete WAV 24-bit, instrumental, a capella y stems.',
      queEs: 'Producción integral: coordinación de grabación vocal, edición, mezcla (mixing) y masterización (mastering).',
      porQue: 'Sin mezcla y máster profesional tu canción suena con menor volumen y claridad frente al catálogo internacional en Spotify.',
      paraQue: 'Recibir tu paquete técnico completo: WAV 24 bits, MP3 320 kbps, instrumental, a capella y stems consolidados.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 04. Producción Fonográfica Llave en Mano (WAV 24-bit y Stems).'
    },
    {
      num: '05',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 05 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      img: 'assets/services/s05.webp',
      title: 'Registro de Obras y Fonogramas ante SENAPI',
      summary: 'Inscripción y protección legal de la obra musical y del máster en Bolivia.',
      queEs: 'Trámite formal de inscripción de la obra musical (letra y composición) y del fonograma (máster grabado) ante el SENAPI.',
      porQue: 'Sin registro oficial eres vulnerable a copias, disputas de autoría o reclamos indebidos en plataformas digitales.',
      paraQue: 'Acreditar titularidad legal oponible en Bolivia y el extranjero antes de distribuir o negociar tu catálogo.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 05. Registro de Obras y Fonogramas ante SENAPI.'
    },
    {
      num: '06',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 06 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      img: 'assets/services/s06.webp',
      title: 'Registro de Marca Artística',
      summary: 'Viabilidad y registro de nombre artístico, agrupación, sello o logotipo ante SENAPI.',
      queEs: 'Búsqueda de antecedentes fonéticos/figurativos y registro oficial de tu nombre artístico, banda, sello o logotipo ante el SENAPI.',
      porQue: 'Evita que un tercero registre tu nombre artístico y te obligue a cambiar de identidad tras haber invertido en tu carrera.',
      paraQue: 'Blindar el uso comercial exclusivo de tu marca para shows, merchandising, lanzamientos y patrocinios.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 06. Registro de Marca Artística ante SENAPI.'
    },
    {
      num: '07',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 07 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      img: 'assets/services/s07.webp',
      title: 'Contratos de la Industria Musical',
      summary: 'Producción fonográfica, cesión, acuerdos 360º, featuring, estudios y sincronización.',
      queEs: 'Redacción, revisión y negociación de contratos de producción fonográfica, cesión de derechos, acuerdos 360º, featuring y sync.',
      porQue: 'Un acuerdo informal o mal redactado puede hacerte perder los derechos de tu máster o bloquear tu lanzamiento por años.',
      paraQue: 'Dejar reglas claras sobre porcentajes, plazos, créditos y explotación con productores, estudios, artistas y marcas.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 07. Contratos de la Industria Musical (360º, Featuring, Sync).'
    },
    {
      num: '08',
      div: 'div-2',
      divShort: 'DIVISIÓN II',
      badge: 'SERVICIO 08 // DIVISIÓN II — PROPIEDAD INTELECTUAL, MARCAS Y CONTRATOS',
      img: 'assets/services/s08.webp',
      title: 'Estructura de Regalías y Gestión Colectiva',
      summary: 'Split Sheets, códigos ISRC e ISWC y recaudación ante SOBODAYCOM, ABAIEM y ASINPRO.',
      queEs: 'Elaboración de Split Sheets, asignación de códigos ISRC/ISWC y guía para afiliación ante SOBODAYCOM, ABAIEM y ASINPRO.',
      porQue: 'Si tus obras no tienen códigos ni registro en sociedades de gestión, tus regalías por radio, TV y eventos se pierden.',
      paraQue: 'Asegurar trazabilidad global de cada reproducción y cobrar correctamente tus derechos autorales y conexos.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 08. Estructura de Regalías, ISRC/ISWC y Gestión Colectiva.'
    },
    {
      num: '09',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      badge: 'SERVICIO 09 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      img: 'assets/services/s09.webp',
      title: 'Dirección Artística y Estrategia A&R',
      summary: 'Desarrollo de talento, identidad sonora, curaduría de repertorio y hoja de ruta.',
      queEs: 'Acompañamiento ejecutivo A&R para definir tu identidad sonora, seleccionar singles, curar repertorio y planificar lanzamientos.',
      porQue: 'Lanzar canciones sueltas sin coherencia artística ni calendario estratégico diluye tu inversión y confunde al público.',
      paraQue: 'Construir una propuesta artística sólida, competitiva y con una hoja de ruta clara de crecimiento.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 09. Dirección Artística y Estrategia A&R.'
    },
    {
      num: '10',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      badge: 'SERVICIO 10 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      img: 'assets/services/s10.webp',
      title: 'Distribución Digital Global',
      summary: 'Metadatos y monetización en Spotify, Apple Music, YouTube Content ID y TikTok.',
      queEs: 'Carga técnica de lanzamientos, administración exacta de metadatos y activación de monetización en tiendas digitales.',
      porQue: 'Errores en créditos, códigos ISRC o activación de Content ID te impiden cobrar ingresos en YouTube, TikTok y Spotify.',
      paraQue: 'Distribuir y monetizar tu catálogo en Spotify, Apple Music, YouTube Content ID, TikTok y plataformas globales.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 10. Distribución Digital Global y YouTube Content ID.'
    },
    {
      num: '11',
      div: 'div-3',
      divShort: 'DIVISIÓN III',
      badge: 'SERVICIO 11 // DIVISIÓN III — DIRECCIÓN A&R, DISTRIBUCIÓN Y MANAGEMENT 360º',
      img: 'assets/services/s11.webp',
      title: 'Booking y Negociación con Sellos',
      summary: 'Shows en vivo, conexión con DJs/productores y representación ante distribuidoras o sellos.',
      queEs: 'Gestión comercial de presentaciones en vivo (shows), conexión para colaboraciones con DJs/productores y negociación con sellos.',
      porQue: 'Un artista independiente necesita representación firme para negociar caché, condiciones técnicas y acuerdos justos.',
      paraQue: 'Cerrar fechas, ampliar tu red de featurings estratégicos y negociar con distribuidoras o discográficas.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 11. Booking, Shows y Negociación con Sellos.'
    },
    {
      num: '12',
      div: 'div-4',
      divShort: 'DIVISIÓN IV',
      badge: 'SERVICIO 12 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      img: 'assets/services/s12.webp',
      title: 'Construcción de Marca Personal Artística',
      summary: 'Identidad visual, estética de lanzamientos, narrativa y press kit comercial.',
      queEs: 'Diseño de la identidad visual, dirección estética de lanzamientos, narrativa artística y press kit comercial profesional.',
      porQue: 'Promotores, marcas y medios juzgan el nivel de tu proyecto en segundos por la coherencia de tu imagen.',
      paraQue: 'Presentar una marca artística memorable y convincente ante prensa, festivales y patrocinadores.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 12. Construcción de Marca Personal Artística y Press Kit.'
    },
    {
      num: '13',
      div: 'div-4',
      divShort: 'DIVISIÓN IV',
      badge: 'SERVICIO 13 // DIVISIÓN IV — MARCA PERSONAL Y PORTAFOLIOS ARTÍSTICOS (EPK)',
      img: 'assets/services/s13.webp',
      title: 'Portafolios Web Artísticos (EPK Digital)',
      summary: 'Perfiles web oficiales con biografía, reproductor, Spotify, prensa y booking directo.',
      queEs: 'Desarrollo de tu sitio web oficial (Electronic Press Kit) con biografía, reproductor de lanzamientos y enlaces directos a DSPs.',
      porQue: 'Enviar archivos sueltos por chat resta profesionalismo frente a un enlace oficial centralizado y listo para contratación.',
      paraQue: 'Tener tu vitrina oficial 24/7 con enlaces a Spotify, Apple Music, YouTube, galería de prensa, rider y booking directo.',
      waMsg: 'Hola Rodrigo, quiero consultar el precio de: 13. Portafolios Web Artísticos (EPK Digital).'
    }
  ];

  const trackEl = document.getElementById('cflowTrack');
  const catTabs = document.querySelectorAll('.cat-tab');
  const cflowStage = document.getElementById('cflowStage');
  const cflowAmbient = document.getElementById('cflowAmbient');
  const cflowPrev = document.getElementById('cflowPrev');
  const cflowNext = document.getElementById('cflowNext');
  const cflowDots = document.getElementById('cflowDots');
  const cflowCounter = document.getElementById('cflowCounter');
  const dockBadge = document.getElementById('cflowDockBadge');
  const dockTitle = document.getElementById('cflowDockTitle');
  const dockDesc = document.getElementById('cflowDockDesc');
  const dockWa = document.getElementById('cflowDockWa');
  const flipBtn = document.getElementById('cflowFlipBtn');

  // Build 3D Flip Cards in DOM
  const allCards = services.map((s, idx) => {
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(s.waMsg)}`;
    const card = document.createElement('article');
    card.className = 'cflow-card';
    card.dataset.div = s.div;
    card.dataset.idx = String(idx);
    card.dataset.img = s.img;
    card.dataset.wa = waUrl;
    card.innerHTML = `
      <div class="cflow-card__inner">
        <div class="cflow-card__face cflow-card__face--front">
          <img src="${s.img}" alt="${s.title}" width="480" height="270" />
          <div class="cflow-card__shade"></div>
          <span class="cflow-card__tag">#${s.num} &bull; ${s.divShort}</span>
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
              <strong>Consultar por WhatsApp</strong>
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

  attachGlowTracking(trackEl || document);

  let activeFilter = 'all';
  let visibleCards = [...allCards];
  let activePos = 0;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function closeAllFlips() {
    allCards.forEach((c) => c.classList.remove('is-flipped'));
    syncFlipButtonText();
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
    const stepX = isMobile ? 132 : 215;

    allCards.forEach((card) => {
      if (!visibleCards.includes(card)) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = 'translate3d(0, 40px, -400px) scale(0.5)';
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
        card.style.zIndex = '0';
        const sign = offset > 0 ? 1 : -1;
        card.style.transform = `translate3d(${sign * stepX * 2.6}px, 0, -280px) scale(0.58) rotateY(${sign * -26}deg)`;
        card.style.filter = 'brightness(0.35)';
        return;
      }

      const tx = offset * stepX;
      const tz = offset === 0 ? 30 : -absOff * 115;
      const scale = offset === 0 ? 1.03 : absOff === 1 ? 0.82 : 0.66;
      const rotY = offset === 0 ? 0 : offset > 0 ? -15 - absOff * 4 : 15 + absOff * 4;
      const opacity = offset === 0 ? 1 : absOff === 1 ? 0.8 : 0.45;
      const brightness = offset === 0 ? 1 : absOff === 1 ? 0.66 : 0.42;

      card.style.opacity = String(opacity);
      card.style.pointerEvents = 'auto';
      card.style.zIndex = String(10 - absOff);
      card.style.filter = `brightness(${brightness})`;
      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) scale(${scale}) rotateY(${rotY}deg)`;
    });

    const centerCard = visibleCards[activePos];
    const origIdx = Number(centerCard.dataset.idx || 0);
    const s = services[origIdx];

    if (cflowAmbient && s) {
      cflowAmbient.style.backgroundImage = `url("${s.img}")`;
    }

    if (cflowCounter) {
      cflowCounter.textContent = `${pad2(activePos + 1)} / ${pad2(total)}`;
    }

    if (s) {
      if (dockBadge) dockBadge.textContent = s.badge;
      if (dockTitle) dockTitle.textContent = s.title;
      if (dockDesc) dockDesc.textContent = s.queEs + ' ' + s.paraQue;
    }

    if (dockWa && centerCard.dataset.wa) {
      dockWa.href = centerCard.dataset.wa;
    }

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

  // Click flanking card -> bring to center; Click centered card -> flip 180° dossier!
  allCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return; // let WhatsApp link work directly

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

  window.addEventListener('resize', () => {
    renderCoverflow();
  });

  applyFilter(activeFilter);
});
