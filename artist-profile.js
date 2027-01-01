/* ==========================================================================
   LEXTECH MUSIC — MOTOR INTERACTIVO DE PERFIL OFICIAL DE ARTISTA
   Incluye: Hero EPK, Copiar URL, Biografía, Redes/DSPs, Reproductor en vivo,
   Descarga Preview WAV real, Modal Compra MP3/WAV, Videos, Calendario mensual
   de disponibilidad y Formulario de Contratación para todo tipo de eventos.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '59176264631';
  const ALL_ARTISTS = window.LEXTECH_ARTISTS || {};
  const slug = document.body.dataset.artistSlug;
  const artist = ALL_ARTISTS[slug];
  const app = document.getElementById('artistProfileApp');

  if (!artist || !app) {
    if (app) {
      app.innerHTML = `<div class="ln-container" style="padding:8rem 0;text-align:center;">
        <h1>Artista no encontrado</h1>
        <p style="color:#b8b8b8;">Vuelve al roster oficial de Lextech Music.</p>
        <a href="../index.html#artistas" class="ln-btn ln-btn--yellow">Ver artistas</a>
      </div>`;
    }
    return;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBs(n) {
    return 'Bs ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function buildWa(msg) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.9 12l-6.3 3.6Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.04.88.12V9.4a6.33 6.33 0 0 0-.88-.06A6.34 6.34 0 0 0 3 15.68 6.34 6.34 0 0 0 15.72 15.7V8.78a8.16 8.16 0 0 0 4.77 1.52V6.86a4.85 4.85 0 0 1-.9-.17Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.43a.62.62 0 0 1-.86.2c-2.35-1.44-5.3-1.76-8.78-.96a.62.62 0 0 1-.28-1.22c3.8-.87 7.07-.5 9.72 1.12a.62.62 0 0 1 .2.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.16a.78.78 0 1 1-.46-1.49c3.64-1.1 8.15-.57 11.24 1.32a.78.78 0 0 1 .26 1.07Zm.1-2.83c-3.22-1.91-8.54-2.09-11.61-1.16a.93.93 0 1 1-.54-1.78c3.53-1.07 9.4-.86 13.1 1.34a.93.93 0 1 1-.95 1.6Z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 3.1a1 1 0 0 1 .27.68v10.67a3.25 3.25 0 1 1-1.6-2.8V7.22l-7.2 1.62v7.61a3.25 3.25 0 1 1-1.6-2.8V6.9a1.4 1.4 0 0 1 1.09-1.36l8.2-1.85a1 1 0 0 1 .84-.59Z"/></svg>',
    play: '<svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg>',
    pause: '<svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1"/><rect x="13.5" y="5.5" width="4" height="13" rx="1"/></svg>'
  };

  function showToast(text) {
    let el = document.getElementById('epkToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'epkToast';
      el.className = 'epk-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  /* ==========================================================================
     RENDER FULL ARTIST PROFILE PAGE
     ========================================================================== */
  const otherArtists = Object.values(ALL_ARTISTS).filter((a) => a.slug !== artist.slug);
  const displayUrlPath = `rodrigo-musica-portafolio.vercel.app/artistas/${artist.slug}`;

  app.innerHTML = `
    <header class="ln-navbar is-scrolled" id="epkNavbar">
      <div class="ln-navbar__inner">
        <a href="../index.html#inicio" class="ln-brand" aria-label="Lextech Music Inicio">
          <span class="ln-brand__mark">
            <img src="../assets/brand/lextech-hex-logo.webp" alt="" width="38" height="38" decoding="async" />
          </span>
          <span class="ln-brand__text">
            <strong>lextech</strong>
            <small>music network</small>
          </span>
        </a>

        <nav class="ln-nav" aria-label="Secciones del perfil artístico">
          <a href="#bio" class="ln-nav__link">Biografía</a>
          <span class="ln-nav__sep" aria-hidden="true">&rsaquo;</span>
          <a href="#musica" class="ln-nav__link">Música &amp; Tienda</a>
          <span class="ln-nav__sep" aria-hidden="true">&rsaquo;</span>
          <a href="#videos" class="ln-nav__link">Videos</a>
          <span class="ln-nav__sep" aria-hidden="true">&rsaquo;</span>
          <a href="#calendario" class="ln-nav__link">Calendario</a>
          <span class="ln-nav__sep" aria-hidden="true">&rsaquo;</span>
          <a href="#contratar" class="ln-nav__link">Contratar</a>
        </nav>

        <div class="ln-navbar__actions">
          <a href="../index.html#artistas" class="epk-back-link">&larr; Volver al sello</a>
          <a href="#contratar" class="ln-btn ln-btn--yellow" style="min-height:40px;padding:0.45rem 0.95rem;font-size:0.84rem;">Contratar</a>
        </div>
      </div>
    </header>

    <main>
      <!-- HERO DE IDENTIDAD ARTÍSTICA -->
      <section class="epk-hero">
        <div class="epk-hero__bg" aria-hidden="true">
          <img src="${escapeHtml(artist.banner)}" alt="" loading="eager" decoding="async" />
          <div class="epk-hero__scrim"></div>
        </div>

        <div class="ln-container epk-hero__grid">
          <div class="epk-portrait">
            <img src="${escapeHtml(artist.photo)}" alt="${escapeHtml(artist.name)} — ${escapeHtml(artist.role)}" width="600" height="800" fetchpriority="high" />
            <span class="epk-portrait__badge">
              <img src="../assets/brand/lextech-hex-logo.webp" alt="" width="16" height="16" style="border-radius:50%;display:inline-block;" />
              ARTISTA OFICIAL
            </span>
          </div>

          <div class="epk-identity">
            <div class="epk-status-row">
              <span class="epk-status-pill">${escapeHtml(artist.availability.label)}</span>
              <span class="epk-location-pill">${escapeHtml(artist.location)}</span>
            </div>

            <h1 class="epk-name">${escapeHtml(artist.name)}</h1>
            <p class="epk-role">${escapeHtml(artist.role)} &bull; Lextech Music</p>
            <p class="epk-tagline">${escapeHtml(artist.tagline)}</p>

            <div class="epk-genre-tags">
              ${artist.genres.map((g) => `<span class="epk-genre-tag">${escapeHtml(g)}</span>`).join('')}
            </div>

            <div class="epk-share-bar" aria-label="Link oficial del perfil">
              <code>${escapeHtml(displayUrlPath)}</code>
              <button type="button" class="epk-copy-btn" id="epkCopyLinkBtn">Copiar link</button>
            </div>

            <div class="epk-cta-row">
              <a href="#musica" class="ln-btn ln-btn--yellow">Escuchar / Comprar MP3 &amp; WAV</a>
              <a href="#calendario" class="ln-btn ln-btn--outline">Ver disponibilidad</a>
              <a href="#contratar" class="ln-btn ln-btn--dark">Solicitar Show / Evento</a>
            </div>
          </div>
        </div>
      </section>

      <!-- BIOGRAFÍA & FICHA TÉCNICA -->
      <section class="epk-section" id="bio">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Press Kit Digital (EPK)</span>
              <h2>Biografía &amp; Ficha Artística</h2>
            </div>
            <p>Perfil oficial administrado por Lextech Music. Información lista para prensa, promotores, festivales y marcas.</p>
          </div>

          <div class="epk-bio-grid">
            <div class="epk-card epk-bio-text">
              ${artist.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </div>

            <div class="epk-card">
              <dl class="epk-specs-list">
                ${artist.specs
                  .map(
                    (sp) => `
                  <div class="epk-spec-row">
                    <dt>${escapeHtml(sp.label)}</dt>
                    <dd>${escapeHtml(sp.value)}</dd>
                  </div>`
                  )
                  .join('')}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <!-- REDES SOCIALES & PLATAFORMAS -->
      <section class="epk-section" id="redes-artista">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Ecosistema digital</span>
              <h2>Redes Sociales &amp; Plataformas</h2>
            </div>
            <p>Accede a los canales oficiales del sello y vincula aquí los perfiles directos de ${escapeHtml(artist.name)} en Spotify y Apple Music.</p>
          </div>

          <div class="epk-socials-grid">
            ${artist.socials
              .map((soc) => {
                const icon = ICONS[soc.platform] || ICONS.youtube;
                if (soc.url) {
                  return `
                    <a href="${escapeHtml(soc.url)}" target="_blank" rel="noopener noreferrer" class="epk-social-tile epk-social-tile--active">
                      <span class="epk-social-icon">${icon}</span>
                      <span class="epk-social-info">
                        <strong>${escapeHtml(soc.label)}</strong>
                        <small>${escapeHtml(soc.handle)} &bull; ${escapeHtml(soc.note)}</small>
                      </span>
                      <span style="color:var(--ln-yellow);font-weight:700;" aria-hidden="true">&nearr;</span>
                    </a>`;
                }
                return `
                  <div class="epk-social-tile epk-social-tile--pending" title="Enlace pendiente de vincular">
                    <span class="epk-social-icon">${icon}</span>
                    <span class="epk-social-info">
                      <strong>${escapeHtml(soc.label)}</strong>
                      <small>${escapeHtml(soc.handle)}</small>
                    </span>
                  </div>`;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- MÚSICA, REPRODUCTOR INTEGRADO & TIENDA MP3 / WAV -->
      <section class="epk-section" id="musica">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Escucha &amp; Descarga Oficial</span>
              <h2>Música &amp; Venta Directa (MP3 / WAV)</h2>
            </div>
            <p>Escucha previews aquí mismo, abre en Spotify/YouTube o compra cada lanzamiento para descarga directa en <strong>MP3 320 kbps</strong> o <strong>WAV 24-bit</strong>.</p>
          </div>

          <div class="epk-note-banner">
            <div>
              <strong>Compra directa verificada:</strong> Al elegir MP3 o WAV confirmas tu compra por WhatsApp Directo (+591 76264631) para recibir el enlace de descarga oficial al instante. También puedes bajar una muestra <strong>Preview .WAV</strong> para escuchar sin conexión.
            </div>
          </div>

          <div class="epk-tracks-list" id="epkTracksList">
            ${artist.tracks
              .map(
                (t) => `
              <article class="epk-track-card" data-track-id="${escapeHtml(t.id)}">
                <div class="epk-track-cover">
                  <img src="${escapeHtml(t.cover)}" alt="${escapeHtml(t.title)}" width="224" height="224" loading="lazy" />
                  <button type="button" class="epk-track-playbtn" data-play-track="${escapeHtml(t.id)}" aria-label="Reproducir ${escapeHtml(t.title)}">
                    ${ICONS.play}${ICONS.pause}
                  </button>
                </div>

                <div class="epk-track-meta">
                  <span class="epk-track-type">${escapeHtml(t.releaseType)}</span>
                  <h3>${escapeHtml(t.title)}</h3>
                  <div class="epk-track-specs">${escapeHtml(t.subtitle)} &bull; ${escapeHtml(t.bpm)} BPM &bull; ${escapeHtml(t.key)} &bull; ${escapeHtml(t.duration)}</div>
                  <div class="epk-track-dsp-links">
                    ${
                      t.spotifyUrl
                        ? `<a href="${escapeHtml(t.spotifyUrl)}" target="_blank" rel="noopener noreferrer" class="epk-dsp-chip">Spotify &nearr;</a>`
                        : `<span class="epk-dsp-chip is-muted">Spotify (por vincular)</span>`
                    }
                    ${
                      t.youtubeUrl
                        ? `<a href="${escapeHtml(t.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="epk-dsp-chip">YouTube &nearr;</a>`
                        : ''
                    }
                    ${
                      t.appleUrl
                        ? `<a href="${escapeHtml(t.appleUrl)}" target="_blank" rel="noopener noreferrer" class="epk-dsp-chip">Apple Music &nearr;</a>`
                        : ''
                    }
                  </div>
                </div>

                <div class="epk-track-buy">
                  <button type="button" class="epk-buy-btn" data-buy-track="${escapeHtml(t.id)}" data-buy-format="mp3">
                    <span>Comprar MP3 320k</span>
                    <strong>${formatBs(t.mp3Price)}</strong>
                  </button>
                  <button type="button" class="epk-buy-btn epk-buy-btn--wav" data-buy-track="${escapeHtml(t.id)}" data-buy-format="wav">
                    <span>Comprar WAV 24-bit</span>
                    <strong>${formatBs(t.wavPrice)}</strong>
                  </button>
                  <button type="button" class="epk-preview-dl" data-dl-preview="${escapeHtml(t.id)}">
                    Descargar Preview Demo (.WAV)
                  </button>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- VIDEOS OFICIALES -->
      <section class="epk-section" id="videos">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Visuales &amp; Sesiones</span>
              <h2>Videos Oficiales</h2>
            </div>
            <p>Reproduce videoclips, sesiones en vivo y previews verticales directamente desde el perfil de ${escapeHtml(artist.name)}.</p>
          </div>

          <div class="epk-videos-grid">
            ${artist.videos
              .map(
                (v) => `
              <article class="epk-video-card" data-video-id="${escapeHtml(v.id)}" role="button" tabindex="0" aria-label="Ver video ${escapeHtml(v.title)}">
                <div class="epk-video-thumb">
                  <img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" width="640" height="360" loading="lazy" />
                  <span class="epk-video-tag">${escapeHtml(v.category)}</span>
                  <span class="epk-video-play">${ICONS.play}</span>
                </div>
                <div class="epk-video-body">
                  <h3>${escapeHtml(v.title)}</h3>
                  <small>${escapeHtml(v.duration)}</small>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CALENDARIO DE EVENTOS & DISPONIBILIDAD -->
      <section class="epk-section" id="calendario">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Agenda en tiempo real</span>
              <h2>Calendario de Eventos &amp; Disponibilidad</h2>
            </div>
            <p>Toca cualquier fecha disponible para pre-cargarla automáticamente en el formulario de contratación de shows y eventos.</p>
          </div>

          <div class="epk-cal-grid">
            <div class="epk-card">
              <div class="epk-calendar-head">
                <button type="button" class="epk-cal-nav" id="calPrevBtn" aria-label="Mes anterior">&lsaquo;</button>
                <h3 id="calMonthLabel">Enero 2027</h3>
                <button type="button" class="epk-cal-nav" id="calNextBtn" aria-label="Mes siguiente">&rsaquo;</button>
              </div>
              <div class="epk-cal-weekdays">
                <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
              </div>
              <div class="epk-cal-days" id="calDaysGrid"></div>
              <div class="epk-cal-legend">
                <span class="epk-leg-item"><i class="epk-leg-swatch epk-leg-swatch--free"></i>Disponible</span>
                <span class="epk-leg-item"><i class="epk-leg-swatch epk-leg-swatch--hold"></i>En consulta</span>
                <span class="epk-leg-item"><i class="epk-leg-swatch epk-leg-swatch--booked"></i>Reservada</span>
              </div>
            </div>

            <div class="epk-card">
              <h3 style="margin-bottom:0.8rem;font-size:1.2rem;">Estado de la fecha &amp; Agenda</h3>
              <div class="epk-selected-date-box" id="calSelectedInfo">
                Selecciona una fecha en el calendario para verificar disponibilidad o solicitar reserva inmediata.
              </div>
              <div class="epk-agenda-list" id="calAgendaList"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- FORMULARIO DE BOOKING & CONTRATACIÓN -->
      <section class="epk-section" id="contratar">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Booking &amp; Representación</span>
              <h2>Contratar a ${escapeHtml(artist.name)} para Eventos</h2>
            </div>
            <p>Solicita shows para festivales, conciertos, clubs, eventos corporativos, bodas, fiestas privadas o colaboraciones de estudio.</p>
          </div>

          <div class="epk-card">
            <form class="epk-booking-form" id="epkBookingForm">
              <div class="epk-field">
                <label for="bookingType">Tipo de evento / solicitud *</label>
                <select id="bookingType" required>
                  ${artist.eventTypes.map((et) => `<option value="${escapeHtml(et)}">${escapeHtml(et)}</option>`).join('')}
                </select>
              </div>

              <div class="epk-field">
                <label for="bookingDate">Fecha solicitada *</label>
                <input type="date" id="bookingDate" required />
              </div>

              <div class="epk-field">
                <label for="bookingName">Nombre / Empresa / Promotor *</label>
                <input type="text" id="bookingName" placeholder="Ej. Producciones Aurora / Carlos M." required />
              </div>

              <div class="epk-field">
                <label for="bookingPhone">WhatsApp / Teléfono de contacto *</label>
                <input type="tel" id="bookingPhone" placeholder="Ej. +591 7XXXXXXX" required />
              </div>

              <div class="epk-field">
                <label for="bookingCity">Ciudad y País *</label>
                <input type="text" id="bookingCity" placeholder="Ej. La Paz, Bolivia / Santa Cruz" required />
              </div>

              <div class="epk-field">
                <label for="bookingCapacity">Aforo / Público estimado</label>
                <select id="bookingCapacity">
                  <option value="Menos de 100 personas">Menos de 100 personas</option>
                  <option value="100 – 300 personas" selected>100 – 300 personas</option>
                  <option value="300 – 1.000 personas">300 – 1.000 personas</option>
                  <option value="Más de 1.000 personas">Más de 1.000 personas</option>
                  <option value="Sesión privada / Estudio">Sesión privada / Estudio</option>
                </select>
              </div>

              <div class="epk-field epk-field--full">
                <label for="bookingDetails">Detalles del evento, lugar, horario y presupuesto estimado</label>
                <textarea id="bookingDetails" placeholder="Cuéntanos sobre el venue, horario de presentación, rider disponible o cualquier requerimiento especial..."></textarea>
              </div>

              <div class="epk-field epk-field--full" style="display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
                <small style="color:var(--ln-muted);">Respuesta directa de Booking &amp; Management Lextech Music (+591 76264631).</small>
                <button type="submit" class="ln-btn ln-btn--yellow">Enviar solicitud de show por WhatsApp</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <!-- OTROS ARTISTAS DEL SELLO -->
      <section class="epk-section" style="border-bottom:0;">
        <div class="ln-container">
          <div class="epk-sec-head">
            <div>
              <span class="ln-eyebrow">Roster Lextech Music</span>
              <h2>Explora otros artistas oficiales</h2>
            </div>
          </div>
          <div class="epk-other-grid">
            ${otherArtists
              .map(
                (oa) => `
              <a href="${escapeHtml(oa.slug)}" class="epk-other-card">
                <img src="${escapeHtml(oa.photo)}" alt="${escapeHtml(oa.name)}" width="156" height="156" loading="lazy" />
                <div>
                  <h3>${escapeHtml(oa.name)}</h3>
                  <small>${escapeHtml(oa.role)}</small>
                  <span style="color:var(--ln-yellow);font-size:0.8rem;font-weight:700;display:inline-block;margin-top:0.3rem;">Ver perfil, música y agenda &rarr;</span>
                </div>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>
    </main>

    <!-- REPRODUCTOR FLOTANTE INTEGRADO -->
    <div class="epk-player-bar" id="epkPlayerBar" aria-label="Reproductor de audio">
      <div class="epk-player-bar__inner">
        <button type="button" class="epk-player-ctrl" id="playerToggleBtn" aria-label="Reproducir o pausar">
          ${ICONS.play}
        </button>
        <div class="epk-player-info">
          <strong id="playerTrackTitle">${escapeHtml(artist.name)}</strong>
          <small id="playerTrackSub">Preview oficial</small>
        </div>
        <div class="epk-player-progress">
          <div class="epk-progress-track">
            <div class="epk-progress-fill" id="playerProgressFill"></div>
          </div>
          <span class="epk-player-time" id="playerTimeText">00:00 / 00:16</span>
        </div>
        <div class="epk-player-actions">
          <button type="button" class="ln-btn ln-btn--outline" id="playerBuyMp3" style="min-height:36px;padding:0.35rem 0.7rem;font-size:0.75rem;">MP3</button>
          <button type="button" class="ln-btn ln-btn--yellow" id="playerBuyWav" style="min-height:36px;padding:0.35rem 0.75rem;font-size:0.75rem;">WAV</button>
        </div>
      </div>
    </div>

    <!-- MODAL DE COMPRA DIRECTA MP3 / WAV -->
    <div class="epk-modal" id="epkBuyModal" hidden role="dialog" aria-modal="true" aria-labelledby="buyModalTitle">
      <div class="epk-modal__dialog">
        <div class="epk-modal__head">
          <div>
            <code style="font-size:0.68rem;color:var(--ln-yellow);">DESCARGA DIRECTA OFICIAL &bull; ${escapeHtml(artist.name)}</code>
            <h3 id="buyModalTitle">Comprar lanzamiento</h3>
          </div>
          <button type="button" class="epk-modal__close" data-close-modal="epkBuyModal" aria-label="Cerrar">&times;</button>
        </div>

        <div class="epk-format-picker">
          <button type="button" class="epk-format-opt" data-modal-fmt="mp3">
            <strong>MP3 320 kbps</strong>
            <span>Calidad alta para escucha personal y DJ</span>
            <b id="buyMp3Price">Bs 0</b>
          </button>
          <button type="button" class="epk-format-opt" data-modal-fmt="wav">
            <strong>WAV 24-bit Máster</strong>
            <span>Audio sin pérdida calidad estudio</span>
            <b id="buyWavPrice">Bs 0</b>
          </button>
        </div>

        <form id="epkBuyForm" style="display:flex;flex-direction:column;gap:0.8rem;">
          <div class="epk-field">
            <label for="buyerName">Tu nombre *</label>
            <input type="text" id="buyerName" placeholder="Ej. Luis Martínez" required />
          </div>
          <div class="epk-field">
            <label for="buyerEmail">Correo para recibir el enlace de descarga *</label>
            <input type="email" id="buyerEmail" placeholder="tu@correo.com" required />
          </div>
          <p style="margin:0;font-size:0.78rem;color:var(--ln-muted);line-height:1.5;">
            Al confirmar, abrimos WhatsApp Directo con tu pedido listo para recibir QR / link de pago y entrega inmediata del archivo original autorizado.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:0.2rem;">
            <button type="submit" class="ln-btn ln-btn--yellow" style="flex:1 1 210px;">Confirmar compra por WhatsApp</button>
            <button type="button" class="ln-btn ln-btn--dark" id="modalDlPreviewBtn">Bajar Preview .WAV</button>
          </div>
        </form>
      </div>
    </div>

    <!-- MODAL DE VIDEO -->
    <div class="epk-modal" id="epkVideoModal" hidden role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
      <div class="epk-modal__dialog epk-modal__dialog--video">
        <div class="epk-modal__head">
          <div>
            <code style="font-size:0.68rem;color:var(--ln-yellow);" id="videoModalCat">VIDEO OFICIAL</code>
            <h3 id="videoModalTitle">Video</h3>
          </div>
          <button type="button" class="epk-modal__close" data-close-modal="epkVideoModal" aria-label="Cerrar">&times;</button>
        </div>
        <div id="videoModalBody"></div>
      </div>
    </div>
  `;

  /* ==========================================================================
     1. COPY OFFICIAL SHAREABLE PROFILE LINK
     ========================================================================== */
  const copyBtn = document.getElementById('epkCopyLinkBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const shareUrl = artist.shareUrl || window.location.href;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Link oficial copiado al portapapeles');
      } catch {
        showToast(shareUrl);
      }
    });
  }

  /* ==========================================================================
     2. IN-PAGE AUDIO PLAYER (REAL <audio> OR WEB AUDIO SYNTH PREVIEW) + WAV DL
     ========================================================================== */
  let audioCtx = null;
  let synthTimer = null;
  let progressTimer = null;
  let realAudio = null;
  let activeTrack = null;
  let isPlaying = false;
  let previewElapsed = 0;
  const PREVIEW_SEC = 16;

  const playerBar = document.getElementById('epkPlayerBar');
  const playerToggleBtn = document.getElementById('playerToggleBtn');
  const playerTrackTitle = document.getElementById('playerTrackTitle');
  const playerTrackSub = document.getElementById('playerTrackSub');
  const playerProgressFill = document.getElementById('playerProgressFill');
  const playerTimeText = document.getElementById('playerTimeText');

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `00:${String(s % 60).padStart(2, '0')}`;
  }

  function stopPlayback(hideBar = false) {
    isPlaying = false;
    if (synthTimer) { clearInterval(synthTimer); synthTimer = null; }
    if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
    if (realAudio) { realAudio.pause(); }
    document.querySelectorAll('.epk-track-card.is-playing').forEach((c) => c.classList.remove('is-playing'));
    if (playerToggleBtn) playerToggleBtn.innerHTML = ICONS.play;
    if (hideBar && playerBar) playerBar.classList.remove('is-active');
  }

  function kick(ctx, t, freq) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * 2.4, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.085);
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.35);
  }

  function hat(ctx, t, accent) {
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.value = 6500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(accent ? 0.085 : 0.04, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    src.connect(flt);
    flt.connect(g);
    g.connect(ctx.destination);
    src.start(t);
  }

  function pad(ctx, t, freqs) {
    freqs.forEach((f) => {
      const o = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, t);
      flt.type = 'lowpass';
      flt.frequency.value = 1350;
      g.gain.setValueAtTime(0.045, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      o.connect(flt);
      flt.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.68);
    });
  }

  function playTrack(track) {
    if (activeTrack && activeTrack.id === track.id && isPlaying) {
      stopPlayback(false);
      return;
    }
    stopPlayback(false);
    activeTrack = track;
    isPlaying = true;
    previewElapsed = 0;

    const card = document.querySelector(`.epk-track-card[data-track-id="${track.id}"]`);
    if (card) card.classList.add('is-playing');
    if (playerBar) playerBar.classList.add('is-active');
    if (playerTrackTitle) playerTrackTitle.textContent = `${track.title} — ${artist.name}`;
    if (playerTrackSub) playerTrackSub.textContent = `${track.bpm} BPM • ${track.key} • Preview`;
    if (playerToggleBtn) playerToggleBtn.innerHTML = ICONS.pause;
    if (playerProgressFill) playerProgressFill.style.width = '0%';

    if (track.audioUrl) {
      if (!realAudio) realAudio = new Audio();
      realAudio.src = track.audioUrl;
      realAudio.play().catch(() => showToast('No se pudo cargar el archivo de audio.'));
      realAudio.ontimeupdate = () => {
        const dur = realAudio.duration || 1;
        playerProgressFill.style.width = `${Math.min(100, (realAudio.currentTime / dur) * 100)}%`;
        playerTimeText.textContent = `${fmtTime(realAudio.currentTime)} / ${fmtTime(dur)}`;
      };
      realAudio.onended = () => stopPlayback(false);
      return;
    }

    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      showToast('Tu navegador no soporta audio Web.');
      return;
    }
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const p = track.synth;
    const stepMs = (60 / p.bpm / 4) * 1000;
    let step = 0;
    const tick = () => {
      if (!isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const s = step % 16;
      if (p.kick.includes(s)) kick(audioCtx, now, p.root);
      if (s === 4 || s === 12) hat(audioCtx, now, true);
      else if (s % p.hat === 0) hat(audioCtx, now, false);
      if (s === 0 || s === 8) pad(audioCtx, now, p.chord);
      step++;
    };
    tick();
    synthTimer = setInterval(tick, stepMs);
    progressTimer = setInterval(() => {
      previewElapsed += 0.2;
      const pct = Math.min(100, (previewElapsed / PREVIEW_SEC) * 100);
      if (playerProgressFill) playerProgressFill.style.width = `${pct}%`;
      if (playerTimeText) playerTimeText.textContent = `${fmtTime(previewElapsed)} / 00:${PREVIEW_SEC}`;
      if (previewElapsed >= PREVIEW_SEC) stopPlayback(false);
    }, 200);
  }

  // Generate & download a genuine 6-second 16-bit PCM WAV preview directly in browser
  function downloadPreviewWav(track) {
    if (track.audioUrl) {
      const a = document.createElement('a');
      a.href = track.audioUrl;
      a.download = `${artist.slug}-${track.id}-preview.mp3`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    const sampleRate = 22050;
    const duration = 6;
    const numSamples = sampleRate * duration;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    const p = track.synth;
    const beatLen = 60 / p.bpm;
    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const stepFloat = (t / (beatLen / 4));
      const stepIdx = Math.floor(stepFloat) % 16;
      const frac = stepFloat - Math.floor(stepFloat);
      let s = 0;
      if (p.kick.includes(stepIdx) && frac < 0.85) {
        s += Math.sin(2 * Math.PI * (p.root * (1 + 1.8 * Math.exp(-frac * 14))) * t) * Math.exp(-frac * 8) * 0.55;
      }
      p.chord.forEach((f) => {
        s += Math.sin(2 * Math.PI * f * t) * 0.08 * (0.6 + 0.4 * Math.cos(2 * Math.PI * (t / (beatLen * 2))));
      });
      const env = Math.min(1, t * 5) * Math.min(1, (duration - t) * 2);
      const val = Math.max(-1, Math.min(1, s * env));
      view.setInt16(44 + i * 2, val * 0x7fff, true);
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${artist.slug}-${track.id}-preview.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast(`Preview .WAV descargado (${track.title})`);
  }

  document.querySelectorAll('[data-play-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = artist.tracks.find((x) => x.id === btn.dataset.playTrack);
      if (t) playTrack(t);
    });
  });

  if (playerToggleBtn) {
    playerToggleBtn.addEventListener('click', () => {
      if (activeTrack) playTrack(activeTrack);
    });
  }

  document.querySelectorAll('[data-dl-preview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = artist.tracks.find((x) => x.id === btn.dataset.dlPreview);
      if (t) downloadPreviewWav(t);
    });
  });

  /* ==========================================================================
     3. BUY MP3 / WAV CHECKOUT MODAL
     ========================================================================== */
  const buyModal = document.getElementById('epkBuyModal');
  const buyTitle = document.getElementById('buyModalTitle');
  const buyMp3Price = document.getElementById('buyMp3Price');
  const buyWavPrice = document.getElementById('buyWavPrice');
  const buyForm = document.getElementById('epkBuyForm');
  const modalDlPreviewBtn = document.getElementById('modalDlPreviewBtn');
  let buyTrackRef = null;
  let buyFormat = 'wav';

  function syncModalFormat() {
    document.querySelectorAll('[data-modal-fmt]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.modalFmt === buyFormat);
    });
  }

  function openBuyModal(track, format = 'wav') {
    buyTrackRef = track;
    buyFormat = format;
    if (buyTitle) buyTitle.textContent = track.title;
    if (buyMp3Price) buyMp3Price.textContent = formatBs(track.mp3Price);
    if (buyWavPrice) buyWavPrice.textContent = formatBs(track.wavPrice);
    syncModalFormat();
    if (buyModal) buyModal.hidden = false;
  }

  document.querySelectorAll('[data-buy-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = artist.tracks.find((x) => x.id === btn.dataset.buyTrack);
      if (t) openBuyModal(t, btn.dataset.buyFormat || 'wav');
    });
  });

  document.getElementById('playerBuyMp3')?.addEventListener('click', () => {
    if (activeTrack) openBuyModal(activeTrack, 'mp3');
  });
  document.getElementById('playerBuyWav')?.addEventListener('click', () => {
    if (activeTrack) openBuyModal(activeTrack, 'wav');
  });

  document.querySelectorAll('[data-modal-fmt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      buyFormat = btn.dataset.modalFmt;
      syncModalFormat();
    });
  });

  modalDlPreviewBtn?.addEventListener('click', () => {
    if (buyTrackRef) downloadPreviewWav(buyTrackRef);
  });

  if (buyForm) {
    buyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!buyTrackRef) return;
      const buyerName = document.getElementById('buyerName').value.trim();
      const buyerEmail = document.getElementById('buyerEmail').value.trim();
      const price = buyFormat === 'wav' ? buyTrackRef.wavPrice : buyTrackRef.mp3Price;
      const fmtLabel = buyFormat === 'wav' ? 'WAV 24-bit Máster' : 'MP3 320 kbps';
      const msg =
        `Hola Rodrigo, quiero COMPRAR y DESCARGAR:\n\n` +
        `• Artista: ${artist.name}\n` +
        `• Track: ${buyTrackRef.title}\n` +
        `• Formato: ${fmtLabel}\n` +
        `• Precio: ${formatBs(price)}\n` +
        `• Comprador: ${buyerName}\n` +
        `• Correo entrega: ${buyerEmail}\n` +
        `• Perfil: ${artist.shareUrl}\n\n` +
        `Por favor envíame los datos de pago para recibir la descarga oficial.`;
      window.open(buildWa(msg), '_blank', 'noopener,noreferrer');
      buyModal.hidden = true;
      showToast('Redirigiendo a WhatsApp para completar tu descarga');
    });
  }

  /* ==========================================================================
     4. VIDEO MODAL
     ========================================================================== */
  const videoModal = document.getElementById('epkVideoModal');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalCat = document.getElementById('videoModalCat');
  const videoModalBody = document.getElementById('videoModalBody');

  function openVideo(vid) {
    if (!videoModal || !videoModalBody) return;
    if (videoModalTitle) videoModalTitle.textContent = vid.title;
    if (videoModalCat) videoModalCat.textContent = `${vid.category.toUpperCase()} • ${artist.name}`;
    if (vid.youtubeId) {
      videoModalBody.innerHTML = `<div class="epk-video-frame"><iframe src="https://www.youtube.com/embed/${escapeHtml(vid.youtubeId)}?autoplay=1&rel=0" title="${escapeHtml(vid.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    } else {
      videoModalBody.innerHTML = `
        <div class="epk-video-frame" style="position:relative;display:grid;place-items:center;">
          <img src="${escapeHtml(vid.thumbnail)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;" />
          <div style="position:relative;z-index:2;text-align:center;padding:1.5rem;">
            <p style="margin:0 0 1rem;color:#fff;font-size:0.96rem;">Mira los videoclips y sesiones oficiales de <strong>${escapeHtml(artist.name)}</strong> en el canal oficial.</p>
            <a href="${escapeHtml(vid.fallbackUrl)}" target="_blank" rel="noopener noreferrer" class="ln-btn ln-btn--yellow">Abrir video en ${escapeHtml(vid.duration)} &nearr;</a>
          </div>
        </div>`;
    }
    videoModal.hidden = false;
  }

  document.querySelectorAll('[data-video-id]').forEach((el) => {
    const trigger = () => {
      const v = artist.videos.find((x) => x.id === el.dataset.videoId);
      if (v) openVideo(v);
    };
    el.addEventListener('click', trigger);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.closeModal);
      if (m) m.hidden = true;
      if (btn.dataset.closeModal === 'epkVideoModal' && videoModalBody) videoModalBody.innerHTML = '';
    });
  });

  [buyModal, videoModal].forEach((m) => {
    if (!m) return;
    m.addEventListener('click', (e) => {
      if (e.target === m) {
        m.hidden = true;
        if (m === videoModal && videoModalBody) videoModalBody.innerHTML = '';
      }
    });
  });

  /* ==========================================================================
     5. INTERACTIVE MONTHLY CALENDAR & AVAILABILITY SYNC WITH BOOKING FORM
     ========================================================================== */
  const calDaysGrid = document.getElementById('calDaysGrid');
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calSelectedInfo = document.getElementById('calSelectedInfo');
  const calAgendaList = document.getElementById('calAgendaList');
  const bookingDateInput = document.getElementById('bookingDate');

  const MONTH_NAMES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const eventMap = new Map(artist.calendarEvents.map((ev) => [ev.date, ev]));

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  let viewYear = today.getMonth() === 11 && today.getDate() >= 28 ? today.getFullYear() + 1 : today.getFullYear();
  let viewMonth = today.getMonth() === 11 && today.getDate() >= 28 ? 0 : today.getMonth();
  let selectedDateIso = '';

  function renderAgenda() {
    if (!calAgendaList) return;
    if (!artist.calendarEvents.length) {
      calAgendaList.innerHTML = `<p style="color:var(--ln-muted);font-size:0.86rem;margin:0;">Sin bloqueos cargados este mes. Todas las fechas próximas están disponibles.</p>`;
      return;
    }
    calAgendaList.innerHTML = artist.calendarEvents
      .map(
        (ev) => `
      <div class="epk-agenda-item">
        <div>
          <strong>${escapeHtml(ev.title)}</strong>
          <small>${escapeHtml(ev.date)} &bull; ${escapeHtml(ev.city)} &bull; ${escapeHtml(ev.type)}</small>
        </div>
        <span class="epk-status-tag epk-status-tag--${ev.status === 'booked' ? 'booked' : 'hold'}">
          ${ev.status === 'booked' ? 'RESERVADA' : 'EN CONSULTA'}
        </span>
      </div>`
      )
      .join('');
  }

  function renderCalendar() {
    if (!calDaysGrid || !calMonthLabel) return;
    calMonthLabel.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<span class="epk-cal-day is-empty" aria-hidden="true"></span>');
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const ev = eventMap.get(iso);
      const isPast = iso < todayIso;
      const cls = ['epk-cal-day'];
      if (isPast) cls.push('is-past');
      else if (ev && ev.status === 'booked') cls.push('is-booked');
      else if (ev && ev.status === 'hold') cls.push('is-hold');
      else cls.push('is-available');
      if (iso === selectedDateIso) cls.push('is-selected');
      const dot = ev ? '<span class="epk-cal-dot"></span>' : '';
      cells.push(`<button type="button" class="${cls.join(' ')}" data-cal-date="${iso}" ${isPast ? 'disabled' : ''}>${d}${dot}</button>`);
    }
    calDaysGrid.innerHTML = cells.join('');

    calDaysGrid.querySelectorAll('[data-cal-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const iso = btn.dataset.calDate;
        const ev = eventMap.get(iso);
        selectedDateIso = iso;
        if (ev && ev.status === 'booked') {
          calSelectedInfo.innerHTML = `<strong>${iso} — Reservada:</strong> ${escapeHtml(ev.title)} (${escapeHtml(ev.city)}). Por favor elige otra fecha disponible.`;
        } else if (ev && ev.status === 'hold') {
          calSelectedInfo.innerHTML = `<strong>${iso} — En consulta:</strong> Puedes enviar tu solicitud igual para prioridad. <a href="#contratar" style="color:var(--ln-yellow);text-decoration:underline;">Ir al formulario &rarr;</a>`;
          if (bookingDateInput) bookingDateInput.value = iso;
        } else {
          calSelectedInfo.innerHTML = `<strong>${iso} — ¡Fecha disponible!</strong> Pre-cargada en el formulario de contratación. <a href="#contratar" style="color:var(--ln-yellow);text-decoration:underline;">Completar reserva &rarr;</a>`;
          if (bookingDateInput) bookingDateInput.value = iso;
          showToast(`Fecha ${iso} seleccionada para reserva`);
        }
        renderCalendar();
      });
    });
  }

  document.getElementById('calPrevBtn')?.addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    renderCalendar();
  });
  document.getElementById('calNextBtn')?.addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    renderCalendar();
  });

  renderAgenda();
  renderCalendar();

  /* ==========================================================================
     6. EVENT BOOKING FORM -> WHATSAPP DIRECTO
     ========================================================================== */
  const bookingForm = document.getElementById('epkBookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('bookingType').value;
      const date = document.getElementById('bookingDate').value;
      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const city = document.getElementById('bookingCity').value.trim();
      const capacity = document.getElementById('bookingCapacity').value;
      const details = document.getElementById('bookingDetails').value.trim() || 'Sin notas adicionales.';

      const msg =
        `Hola Rodrigo, quiero CONTRATAR / SOLICITAR SHOW de ${artist.name} (Lextech Music):\n\n` +
        `• Tipo de evento: ${type}\n` +
        `• Fecha solicitada: ${date}\n` +
        `• Ciudad / País: ${city}\n` +
        `• Público estimado: ${capacity}\n` +
        `• Solicitante: ${name}\n` +
        `• Contacto: ${phone}\n` +
        `• Detalles: ${details}\n` +
        `• Perfil oficial: ${artist.shareUrl}`;

      window.open(buildWa(msg), '_blank', 'noopener,noreferrer');
      showToast(`Solicitud enviada por WhatsApp para ${artist.name}`);
    });
  }
});
