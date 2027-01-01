/* ==========================================================================
   LEXTECH MUSIC — BASE DE DATOS OFICIAL DE ARTISTAS (SINGLE SOURCE OF TRUTH)
   Edita aquí biografías, enlaces reales (Spotify/YouTube/TikTok/Facebook),
   canciones, precios MP3/WAV, archivos de audio, videos y fechas de agenda.
   ========================================================================== */

window.LEXTECH_ARTISTS = {
  'ayni-beats': {
    slug: 'ayni-beats',
    name: 'AYNI BEATS',
    role: 'Productor Musical & Beatmaker',
    tagline: 'Producción urbana, beats originales a medida y sesiones en vivo para artistas y escenarios.',
    location: 'Bolivia • Alcance Internacional',
    photo: '../assets/artists/artist-03.webp',
    banner: '../assets/brand/hero-studio-hd.webp',
    shareUrl: 'https://rodrigo-musica-portafolio.vercel.app/artistas/ayni-beats',
    availability: {
      status: 'available',
      label: 'Disponible para Beats, Sesiones y Shows'
    },
    genres: ['Trap Urbano', 'Afrobeat', 'Reggaetón Melódico', 'Hip-Hop', 'Custom Beats'],
    bio: [
      'AYNI BEATS forma parte del núcleo creativo y de producción de Lextech Music. Su enfoque combina sonoridad urbana contemporánea, arreglos con identidad y exportación profesional en 24-bit lista para plataformas digitales.',
      'Disponible tanto para licencias y venta directa de instrumentales en formato MP3 y WAV como para sesiones de producción en estudio, dirección musical en tarima, colaboraciones y presentaciones en todo tipo de eventos.'
    ],
    specs: [
      { label: 'Formatos de Entrega', value: 'MP3 320 kbps • WAV 24-Bit • Stems' },
      { label: 'Modalidades', value: 'Descarga directa, Licencia & Full Buyout' },
      { label: 'Eventos', value: 'Festivales, Clubs, Privados, Corporativos, Estudio' },
      { label: 'Cobertura', value: 'Nacional (Bolivia) e Internacional' },
      { label: 'Respaldo Legal', value: 'Split Sheet + Gestión SENAPI • Lextech Music' }
    ],
    socials: [
      {
        platform: 'youtube',
        label: 'YouTube Oficial',
        handle: '@LextechMusicBo',
        url: 'https://www.youtube.com/@LextechMusicBo',
        note: 'Beats, sesiones de estudio y lanzamientos'
      },
      {
        platform: 'tiktok',
        label: 'TikTok Oficial',
        handle: '@la_sombra092',
        url: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        note: 'Clips de producción y estrenos'
      },
      {
        platform: 'facebook',
        label: 'Facebook Oficial',
        handle: 'Lextech Music',
        url: 'https://www.facebook.com/profile.php?id=61598066814644',
        note: 'Anuncios, agenda y contacto del sello'
      },
      {
        platform: 'spotify',
        label: 'Spotify',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Spotify'
      },
      {
        platform: 'apple',
        label: 'Apple Music',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Apple Music'
      }
    ],
    tracks: [
      {
        id: 'ayni-01',
        title: 'Ruta del Beat (Catálogo #01)',
        subtitle: 'Afrobeat & Groove Melódico',
        cover: '../assets/services/srv-01-hd.webp',
        bpm: 106,
        key: 'Bb menor',
        duration: '03:12',
        releaseType: 'Instrumental / Beat Oficial',
        mp3Price: 120,
        wavPrice: 280,
        mp3Label: 'MP3 320 kbps • Bs 120',
        wavLabel: 'WAV 24-bit • Bs 280',
        audioUrl: '', // Reemplaza por ruta real ej: '../assets/audio/ayni-01.mp3'
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 106, root: 58.27, chord: [233.08, 293.66, 349.23], kick: [0, 3, 6, 10, 12], hat: 2 }
      },
      {
        id: 'ayni-02',
        title: 'Pulso Nocturno (Catálogo #02)',
        subtitle: 'Trap Urbano & Sub 808',
        cover: '../assets/packages/pkg-01-hd.webp',
        bpm: 138,
        key: 'F menor',
        duration: '02:58',
        releaseType: 'Instrumental / Beat Oficial',
        mp3Price: 150,
        wavPrice: 320,
        mp3Label: 'MP3 320 kbps • Bs 150',
        wavLabel: 'WAV 24-bit • Bs 320',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 138, root: 43.65, chord: [174.61, 207.65, 261.63], kick: [0, 6, 10], hat: 1 }
      },
      {
        id: 'ayni-03',
        title: 'Frecuencia Andina (Catálogo #03)',
        subtitle: 'Reggaetón Contemporáneo',
        cover: '../assets/services/srv-04-hd.webp',
        bpm: 96,
        key: 'A menor',
        duration: '03:24',
        releaseType: 'Instrumental / Beat Oficial',
        mp3Price: 120,
        wavPrice: 280,
        mp3Label: 'MP3 320 kbps • Bs 120',
        wavLabel: 'WAV 24-bit • Bs 280',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 96, root: 55.0, chord: [220.0, 261.63, 329.63], kick: [0, 4, 8, 12], hat: 2 }
      }
    ],
    videos: [
      {
        id: 'ayni-vid-1',
        title: 'Sesión de Estudio & Beatmaking — Lextech Music',
        category: 'Estudio',
        thumbnail: '../assets/brand/lextech-studio-banner.webp',
        youtubeId: '', // Pega aquí el ID real de YouTube ej: 'dQw4w9WgXcQ'
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'ayni-vid-2',
        title: 'Creación de Custom Beats & Mezcla 24-Bit',
        category: 'Producción',
        thumbnail: '../assets/services/srv-01-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'ayni-vid-3',
        title: 'Live Set / Colaboraciones del Sello',
        category: 'Live / Reels',
        thumbnail: '../assets/services/srv-11-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        duration: 'TikTok Oficial'
      }
    ],
    eventTypes: [
      'Licencia / Producción de Beat a Medida',
      'Festival / Concierto',
      'Discoteca / Club / DJ Set',
      'Evento Corporativo / Marca',
      'Evento Privado / Fiesta / Boda',
      'Sesión en Estudio / Colaboración'
    ],
    calendarEvents: [
      // Fechas de ejemplo de bloqueo/disponibilidad — edítalas con la agenda real
      { date: '2027-01-08', status: 'hold', title: 'Fecha en consulta', city: 'Por confirmar', type: 'Sesión / Evento' },
      { date: '2027-01-16', status: 'booked', title: 'Sesión privada de estudio', city: 'Lextech Studio', type: 'Producción' },
      { date: '2027-01-23', status: 'hold', title: 'Evaluación de fecha', city: 'Por confirmar', type: 'Show en vivo' }
    ]
  },

  'neytan': {
    slug: 'neytan',
    name: 'NEYTAN',
    role: 'Artista Oficial del Sello',
    tagline: 'Energía urbana, interpretación en vivo y catálogo original con respaldo integral de Lextech Music.',
    location: 'Bolivia • Alcance Internacional',
    photo: '../assets/artists/artist-01.webp',
    banner: '../assets/services/srv-11-hd.webp',
    shareUrl: 'https://rodrigo-musica-portafolio.vercel.app/artistas/neytan',
    availability: {
      status: 'available',
      label: 'Disponible para Shows y Eventos'
    },
    genres: ['Trap Urbano', 'Hip-Hop', 'Urbano Contemporáneo', 'Shows en Vivo'],
    bio: [
      'NEYTAN es artista oficial del roster de Lextech Music, proyectando una propuesta urbana sólida tanto en estudio como sobre escenario.',
      'Su catálogo está disponible para escucha directa, descarga autorizada en MP3 y WAV, colaboraciones (featuring) y contratación para conciertos, festivales, clubes, eventos privados y activaciones de marca.'
    ],
    specs: [
      { label: 'Formatos de Show', value: 'Solista • DJ + Voz • Full Show' },
      { label: 'Descargas Oficiales', value: 'MP3 320 kbps • WAV 24-Bit Máster' },
      { label: 'Eventos', value: 'Conciertos, Clubs, Privados, Corporativos, Festivales' },
      { label: 'Cobertura', value: 'Nacional (Bolivia) e Internacional' },
      { label: 'Management & Booking', value: 'Lextech Music • +591 76264631' }
    ],
    socials: [
      {
        platform: 'youtube',
        label: 'YouTube Oficial',
        handle: '@LextechMusicBo',
        url: 'https://www.youtube.com/@LextechMusicBo',
        note: 'Videoclips, audio oficial y sesiones'
      },
      {
        platform: 'tiktok',
        label: 'TikTok Oficial',
        handle: '@la_sombra092',
        url: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        note: 'Clips, previews y lanzamientos'
      },
      {
        platform: 'facebook',
        label: 'Facebook Oficial',
        handle: 'Lextech Music',
        url: 'https://www.facebook.com/profile.php?id=61598066814644',
        note: 'Eventos, prensa y anuncios oficiales'
      },
      {
        platform: 'spotify',
        label: 'Spotify',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Spotify'
      },
      {
        platform: 'apple',
        label: 'Apple Music',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Apple Music'
      }
    ],
    tracks: [
      {
        id: 'neytan-01',
        title: 'Lanzamiento Oficial #01',
        subtitle: 'Trap Urbano • Sencillo',
        cover: '../assets/services/srv-10-hd.webp',
        bpm: 140,
        key: 'A menor',
        duration: '03:05',
        releaseType: 'Single Oficial',
        mp3Price: 15,
        wavPrice: 35,
        mp3Label: 'MP3 320 kbps • Bs 15',
        wavLabel: 'WAV 24-bit • Bs 35',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 140, root: 55.0, chord: [220.0, 261.63, 329.63], kick: [0, 6, 10], hat: 2 }
      },
      {
        id: 'neytan-02',
        title: 'Sesión en Cabina #02',
        subtitle: 'Hip-Hop / Urbano',
        cover: '../assets/services/srv-02-hd.webp',
        bpm: 94,
        key: 'G menor',
        duration: '02:52',
        releaseType: 'Audio de Estudio',
        mp3Price: 15,
        wavPrice: 35,
        mp3Label: 'MP3 320 kbps • Bs 15',
        wavLabel: 'WAV 24-bit • Bs 35',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 94, root: 49.0, chord: [196.0, 233.08, 293.66], kick: [0, 8, 10], hat: 2 }
      }
    ],
    videos: [
      {
        id: 'neytan-vid-1',
        title: 'Videoclip / Estreno Oficial — Lextech Music',
        category: 'Videoclip',
        thumbnail: '../assets/services/srv-11-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'neytan-vid-2',
        title: 'Cabina de Grabación & Proceso Creativo',
        category: 'Estudio',
        thumbnail: '../assets/services/srv-02-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'neytan-vid-3',
        title: 'Clips & Previews en Directo',
        category: 'TikTok / Reels',
        thumbnail: '../assets/brand/lextech-studio-banner.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        duration: 'TikTok Oficial'
      }
    ],
    eventTypes: [
      'Festival / Concierto',
      'Discoteca / Club',
      'Evento Privado / Cumpleaños / Boda',
      'Evento Corporativo / Lanzamiento de Marca',
      'Show Acústico / Prensa',
      'Colaboración / Featuring'
    ],
    calendarEvents: [
      { date: '2027-01-09', status: 'booked', title: 'Agenda reservada', city: 'Privado', type: 'Show' },
      { date: '2027-01-22', status: 'hold', title: 'Fecha en consulta', city: 'Por confirmar', type: 'Club / Concierto' }
    ]
  },

  'micell-ross': {
    slug: 'micell-ross',
    name: 'MICELL ROSS',
    role: 'Artista Oficial del Sello',
    tagline: 'Identidad vocal, presencia escénica y repertorio contemporáneo representado por Lextech Music.',
    location: 'Bolivia • Alcance Internacional',
    photo: '../assets/artists/artist-02.webp',
    banner: '../assets/services/srv-09-hd.webp',
    shareUrl: 'https://rodrigo-musica-portafolio.vercel.app/artistas/micell-ross',
    availability: {
      status: 'available',
      label: 'Disponible para Shows y Eventos'
    },
    genres: ['Latin Pop', 'R&B Contemporáneo', 'Urbano Melódico', 'Shows en Vivo'],
    bio: [
      'MICELL ROSS integra el roster oficial de Lextech Music, destacando por su versatilidad interpretativa, estética cuidada y conexión directa con el público en vivo y plataformas digitales.',
      'Desde este perfil oficial puedes escuchar sus lanzamientos, adquirir descargas autorizadas en MP3 o WAV, ver sus videos, consultar su disponibilidad mensual y contratarla para conciertos, eventos privados, galas corporativas, clubes y colaboraciones.'
    ],
    specs: [
      { label: 'Formatos de Show', value: 'Solista • Acústico • Full Show' },
      { label: 'Descargas Oficiales', value: 'MP3 320 kbps • WAV 24-Bit Máster' },
      { label: 'Eventos', value: 'Festivales, Galas, Corporativos, Bodas, Clubs' },
      { label: 'Cobertura', value: 'Nacional (Bolivia) e Internacional' },
      { label: 'Management & Booking', value: 'Lextech Music • +591 76264631' }
    ],
    socials: [
      {
        platform: 'youtube',
        label: 'YouTube Oficial',
        handle: '@LextechMusicBo',
        url: 'https://www.youtube.com/@LextechMusicBo',
        note: 'Videoclips, sesiones acústicas y estrenos'
      },
      {
        platform: 'tiktok',
        label: 'TikTok Oficial',
        handle: '@la_sombra092',
        url: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        note: 'Contenido vertical, previews y backstage'
      },
      {
        platform: 'facebook',
        label: 'Facebook Oficial',
        handle: 'Lextech Music',
        url: 'https://www.facebook.com/profile.php?id=61598066814644',
        note: 'Agenda, prensa y noticias oficiales'
      },
      {
        platform: 'spotify',
        label: 'Spotify',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Spotify'
      },
      {
        platform: 'apple',
        label: 'Apple Music',
        handle: 'Perfil en vinculación',
        url: '',
        note: 'Agrega aquí el enlace oficial de Apple Music'
      }
    ],
    tracks: [
      {
        id: 'micell-01',
        title: 'Lanzamiento Oficial #01',
        subtitle: 'Latin Pop & R&B • Sencillo',
        cover: '../assets/services/srv-03-hd.webp',
        bpm: 100,
        key: 'C menor',
        duration: '03:18',
        releaseType: 'Single Oficial',
        mp3Price: 15,
        wavPrice: 35,
        mp3Label: 'MP3 320 kbps • Bs 15',
        wavLabel: 'WAV 24-bit • Bs 35',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 100, root: 65.41, chord: [261.63, 311.13, 392.0], kick: [0, 7, 10], hat: 2 }
      },
      {
        id: 'micell-02',
        title: 'Sesión Acústica #02',
        subtitle: 'R&B Contemporáneo',
        cover: '../assets/services/srv-13-hd.webp',
        bpm: 92,
        key: 'D menor',
        duration: '03:32',
        releaseType: 'Versión Especial',
        mp3Price: 15,
        wavPrice: 35,
        mp3Label: 'MP3 320 kbps • Bs 15',
        wavLabel: 'WAV 24-bit • Bs 35',
        audioUrl: '',
        spotifyUrl: '',
        youtubeUrl: 'https://www.youtube.com/@LextechMusicBo',
        appleUrl: '',
        synth: { bpm: 92, root: 73.42, chord: [293.66, 349.23, 440.0], kick: [0, 8], hat: 2 }
      }
    ],
    videos: [
      {
        id: 'micell-vid-1',
        title: 'Videoclip & Sesiones Oficiales — Lextech Music',
        category: 'Videoclip',
        thumbnail: '../assets/services/srv-09-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'micell-vid-2',
        title: 'Sesión Vocal en Estudio',
        category: 'Estudio',
        thumbnail: '../assets/services/srv-02-hd.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.youtube.com/@LextechMusicBo',
        duration: 'Canal Oficial'
      },
      {
        id: 'micell-vid-3',
        title: 'Backstage & Previews Exclusivos',
        category: 'TikTok / Reels',
        thumbnail: '../assets/brand/lextech-studio-banner.webp',
        youtubeId: '',
        fallbackUrl: 'https://www.tiktok.com/@la_sombra092?is_from_webapp=1&sender_device=pc',
        duration: 'TikTok Oficial'
      }
    ],
    eventTypes: [
      'Festival / Concierto',
      'Evento Corporativo / Gala / Marca',
      'Boda / Fiesta / Evento Privado',
      'Discoteca / Club / Rooftop',
      'Show Acústico / Lanzamiento',
      'Colaboración / Featuring'
    ],
    calendarEvents: [
      { date: '2027-01-15', status: 'booked', title: 'Agenda reservada', city: 'Privado', type: 'Evento' },
      { date: '2027-01-29', status: 'hold', title: 'Fecha en consulta', city: 'Por confirmar', type: 'Show / Gala' }
    ]
  }
};
