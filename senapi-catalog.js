/**
 * ÚNICA FUENTE DE VERDAD (Single Source of Truth)
 * Catálogo unificado de 37 Trámites SENAPI "Todo Incluido" + Asesoría y Contratos Privados
 * Rodrigo Andrade — Abogado Musical, A&R y Propiedad Intelectual
 */
(() => {
  const SENAPI_CATEGORIES = [
    { id: 'cat-1', num: '01', name: 'Derecho de Autor', count: 11 },
    { id: 'cat-2', num: '02', name: 'Signos Distintivos / Marcas', count: 4 },
    { id: 'cat-3', num: '03', name: 'Propiedad Industrial — Gestiones y Defensa', count: 9 },
    { id: 'cat-4', num: '04', name: 'Patentes, Modelos de Utilidad y Diseño Industrial', count: 6 },
    { id: 'cat-5', num: '05', name: 'Indicaciones Geográficas — Denominación de Origen', count: 3 },
    { id: 'cat-6', num: '06', name: 'Trámites Administrativos y Acciones por Infracción', count: 4 }
  ];

  // Los 6 Trámites Más Solicitados (referencian directamente los IDs de senapiServices, sin duplicar datos)
  const SENAPI_FEATURED_IDS = [
    'senapi-01',
    'senapi-13',
    'senapi-12',
    'senapi-14',
    'senapi-07',
    'senapi-22'
  ];

  const SENAPI_SERVICES = [
    // =========================================================================
    // CATEGORÍA 1: DERECHO DE AUTOR (11 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-01',
      num: 1,
      catId: 'cat-1',
      title: 'Registro de Obras Artísticas (Musicales hasta 15 canciones, Dramáticas, Coreográficas, Pintura, Dibujo y otras)',
      shortTitle: 'Registro de Obras Artísticas / Musicales (hasta 15 canciones)',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y gestión integral hasta certificado.',
      national: 800,
      foreign: 1500,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-02',
      num: 2,
      catId: 'cat-1',
      title: 'Registro de Obras Cinematográficas / Audiovisuales',
      shortTitle: 'Registro de Obras Cinematográficas / Audiovisuales',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y seguimiento hasta certificado.',
      national: 950,
      foreign: 1800,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-03',
      num: 3,
      catId: 'cat-1',
      title: 'Registro de Programas de Ordenador (Software y Apps)',
      shortTitle: 'Registro de Software y Apps',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y expediente técnico-legal.',
      national: 1200,
      foreign: 2200,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-04',
      num: 4,
      catId: 'cat-1',
      title: 'Registro de Libros',
      shortTitle: 'Registro de Libros',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y gestión completa.',
      national: 1000,
      foreign: 1900,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-05',
      num: 5,
      catId: 'cat-1',
      title: 'Registro de Tesis',
      shortTitle: 'Registro de Tesis',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y trámite completo.',
      national: 700,
      foreign: 1300,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-06',
      num: 6,
      catId: 'cat-1',
      title: 'Registro de Folletos y Otras Obras',
      shortTitle: 'Registro de Folletos y Otras Obras',
      includes: 'Tasas SENAPI, publicación en Gaceta Oficial y gestión integral.',
      national: 600,
      foreign: 1100,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-07',
      num: 7,
      catId: 'cat-1',
      title: 'Registro de Contratos y otros Actos (Cesiones, Licencias, Splits)',
      shortTitle: 'Registro de Contratos y otros Actos ante SENAPI',
      includes: 'Tasa SENAPI e inscripción oficial del documento.',
      national: 650,
      foreign: 1200,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-08',
      num: 8,
      catId: 'cat-1',
      title: 'Certificaciones o Copias Legalizadas (Derecho de Autor)',
      shortTitle: 'Certificaciones / Copias Legalizadas (Autor)',
      includes: 'Tasa SENAPI y gestión de recojo y entrega oficial.',
      national: 350,
      foreign: 550,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-09',
      num: 9,
      catId: 'cat-1',
      title: 'Acta de Conciliación ante SENAPI',
      shortTitle: 'Acta de Conciliación ante SENAPI',
      includes: 'Tasa SENAPI, preparación legal y acompañamiento en audiencia.',
      national: 850,
      foreign: 1400,
      regimeLock: null,
      allowQty: false
    },
    {
      id: 'senapi-10',
      num: 10,
      catId: 'cat-1',
      title: 'Autorización de Funcionamiento de Sociedades Colectivas',
      shortTitle: 'Autorización de Sociedades Colectivas',
      includes: 'Tasa SENAPI, estructuración documental y gestión integral.',
      national: 5500,
      foreign: null,
      foreignNote: 'No aplica (Solo Nacional)',
      regimeLock: 'national',
      allowQty: false
    },
    {
      id: 'senapi-11',
      num: 11,
      catId: 'cat-1',
      title: 'Actualización Anual de Sociedades Colectivas',
      shortTitle: 'Actualización Anual de Sociedades Colectivas',
      includes: 'Tasa SENAPI y presentación de documentación anual.',
      national: 2200,
      foreign: null,
      foreignNote: 'No aplica (Solo Nacional)',
      regimeLock: 'national',
      allowQty: false
    },

    // =========================================================================
    // CATEGORÍA 2: SIGNOS DISTINTIVOS / MARCAS (4 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-12',
      num: 12,
      catId: 'cat-2',
      title: 'Búsqueda de Anterioridades (Viabilidad de Marca)',
      shortTitle: 'Búsqueda de Anterioridades / Viabilidad',
      includes: 'Tasa SENAPI e informe jurídico de viabilidad fonética y gráfica.',
      national: 250,
      nationalNote: 'Bonificable al contratar el registro',
      foreign: 450,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-13',
      num: 13,
      catId: 'cat-2',
      title: 'Registro Completo de Marca o Signo Distintivo (Nombre o Logotipo)',
      shortTitle: 'Registro Completo de Marca o Signo Distintivo',
      includes: 'Tasa de solicitud SENAPI, publicación en Gaceta Oficial, tasa de título y seguimiento hasta concesión.',
      national: 2800,
      foreign: 4900,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-14',
      num: 14,
      catId: 'cat-2',
      title: 'Renovación Completa de Marca (Cada 10 años)',
      shortTitle: 'Renovación Completa de Marca (10 años)',
      includes: 'Tasa de solicitud, tasa de título de renovación y gestión integral.',
      national: 1900,
      foreign: 3400,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-15',
      num: 15,
      catId: 'cat-2',
      title: 'Cancelación de Registro de Marca',
      shortTitle: 'Cancelación de Registro de Marca',
      includes: 'Tasa SENAPI, memorial fundamentado y patrocinio administrativo.',
      national: 2800,
      foreign: 4800,
      regimeLock: null,
      allowQty: true
    },

    // =========================================================================
    // CATEGORÍA 3: PROPIEDAD INDUSTRIAL — GESTIONES Y DEFENSA (9 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-16',
      num: 16,
      catId: 'cat-3',
      title: 'Modificaciones de Forma o de Fondo en Trámite',
      shortTitle: 'Modificaciones de Forma o de Fondo',
      includes: 'Tasa SENAPI y memorial de subsanación técnica/jurídica.',
      national: 850,
      foreign: 1500,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-17',
      num: 17,
      catId: 'cat-3',
      title: 'Certificaciones de Propiedad Industrial',
      shortTitle: 'Certificaciones de Propiedad Industrial',
      includes: 'Tasa SENAPI y trámite hasta entrega oficial.',
      national: 380,
      foreign: 650,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-18',
      num: 18,
      catId: 'cat-3',
      title: 'Cambio de Nombre o Cambio de Domicilio de Titular',
      shortTitle: 'Cambio de Nombre o Domicilio de Titular',
      includes: 'Tasa SENAPI y actualización registral completa.',
      national: 1100,
      foreign: 1900,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-19',
      num: 19,
      catId: 'cat-3',
      title: 'Inscripción de Transferencia / Cesión de Marca',
      shortTitle: 'Inscripción de Transferencia / Cesión de Marca',
      includes: 'Tasa SENAPI e inscripción oficial del cambio de titularidad.',
      national: 1500,
      foreign: 2600,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-20',
      num: 20,
      catId: 'cat-3',
      title: 'Inscripción de Fusión de Sociedades Titulares',
      shortTitle: 'Inscripción de Fusión de Sociedades',
      includes: 'Tasa SENAPI y registro societario de titularidad.',
      national: 1400,
      foreign: 2400,
      regimeLock: null,
      allowQty: false
    },
    {
      id: 'senapi-21',
      num: 21,
      catId: 'cat-3',
      title: 'Inscripción de Licencia de Uso de Marca',
      shortTitle: 'Inscripción de Licencia de Uso de Marca',
      includes: 'Tasa SENAPI e inscripción oficial de la licencia.',
      national: 1500,
      foreign: 2600,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-22',
      num: 22,
      catId: 'cat-3',
      title: 'Oposición a Solicitud (Marca, Patente o Diseño)',
      shortTitle: 'Oposición a Solicitud de Marca / Patente',
      includes: 'Tasa SENAPI, redacción jurídica, respaldo probatorio y seguimiento.',
      national: 3000,
      foreign: 5200,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-23',
      num: 23,
      catId: 'cat-3',
      title: 'Acción de Nulidad (Marcas, Patentes, Diseño o Modelo de Utilidad)',
      shortTitle: 'Acción de Nulidad ante SENAPI',
      includes: 'Tasa SENAPI, demanda administrativa de nulidad y defensa.',
      national: 3200,
      foreign: 5500,
      regimeLock: null,
      allowQty: false
    },
    {
      id: 'senapi-24',
      num: 24,
      catId: 'cat-3',
      title: 'Recursos de Impugnación (Revocatoria / Jerárquico)',
      shortTitle: 'Recursos de Impugnación (Revocatoria / Jerárquico)',
      includes: 'Tasa SENAPI y patrocinio integral del recurso administrativo.',
      national: 2200,
      foreign: 3800,
      regimeLock: null,
      allowQty: false
    },

    // =========================================================================
    // CATEGORÍA 4: PATENTES, MODELOS DE UTILIDAD Y DISEÑO INDUSTRIAL (6 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-25',
      num: 25,
      catId: 'cat-4',
      title: 'Búsqueda en Invenciones y Nuevas Tecnologías',
      shortTitle: 'Búsqueda en Invenciones y Tecnologías',
      includes: 'Tasa SENAPI e informe preliminar de antecedentes técnicos.',
      national: 550,
      foreign: 950,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-26',
      num: 26,
      catId: 'cat-4',
      title: 'Patente de Invención — Etapa 1 (Solicitud + Publicación en Gaceta)',
      shortTitle: 'Patente de Invención — Etapa 1',
      includes: 'Tasa de solicitud SENAPI, publicación en Gaceta Oficial y armado de expediente.',
      national: 3500,
      foreign: 6200,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-27',
      num: 27,
      catId: 'cat-4',
      title: 'Patente de Invención — Etapa 2 (Examen de Fondo de Patentabilidad)',
      shortTitle: 'Patente de Invención — Etapa 2 (Examen de Fondo)',
      includes: 'Tasa de examen de patentabilidad y seguimiento técnico-legal.',
      national: 2800,
      foreign: 4900,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-28',
      num: 28,
      catId: 'cat-4',
      title: 'Vigencia Anual de Patentes (Anualidad)',
      shortTitle: 'Vigencia Anual de Patentes',
      includes: 'Tasa anual SENAPI y acreditación oportuna de vigencia.',
      national: 1200,
      foreign: 2100,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-29',
      num: 29,
      catId: 'cat-4',
      title: 'Registro de Modelo de Utilidad (Solicitud + Publicación en Gaceta)',
      shortTitle: 'Registro de Modelo de Utilidad',
      includes: 'Tasa SENAPI, publicación en Gaceta Oficial y gestión integral.',
      national: 3000,
      foreign: 5400,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-30',
      num: 30,
      catId: 'cat-4',
      title: 'Registro de Diseño Industrial (Solicitud + Publicación en Gaceta)',
      shortTitle: 'Registro de Diseño Industrial',
      includes: 'Tasa SENAPI, publicación en Gaceta Oficial y trámite hasta concesión.',
      national: 2600,
      foreign: 4600,
      regimeLock: null,
      allowQty: true
    },

    // =========================================================================
    // CATEGORÍA 5: INDICACIONES GEOGRÁFICAS — DENOMINACIÓN DE ORIGEN (3 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-31',
      num: 31,
      catId: 'cat-5',
      title: 'Declaración de Denominación de Origen (Nacional)',
      shortTitle: 'Declaración de Denominación de Origen (Nacional)',
      includes: 'Tasa SENAPI y expediente técnico-legal completo.',
      national: 3800,
      foreign: null,
      foreignNote: 'No aplica (Solo Nacional)',
      regimeLock: 'national',
      allowQty: false
    },
    {
      id: 'senapi-32',
      num: 32,
      catId: 'cat-5',
      title: 'Reconocimiento de Denominación de Origen — Países Miembros de la CAN',
      shortTitle: 'Reconocimiento Denominación de Origen (CAN)',
      includes: 'Tasa SENAPI y gestión de reconocimiento comunitario.',
      national: null,
      nationalNote: 'No aplica (Solo Extranjero CAN)',
      foreign: 4800,
      regimeLock: 'foreign',
      allowQty: false
    },
    {
      id: 'senapi-33',
      num: 33,
      catId: 'cat-5',
      title: 'Reconocimiento de Denominación de Origen — Países No Miembros de la CAN',
      shortTitle: 'Reconocimiento Denominación de Origen (No CAN)',
      includes: 'Tasa SENAPI y tramitación internacional ante SENAPI.',
      national: null,
      nationalNote: 'No aplica (Solo Extranjero No CAN)',
      foreign: 6800,
      regimeLock: 'foreign',
      allowQty: false
    },

    // =========================================================================
    // CATEGORÍA 6: TRÁMITES ADMINISTRATIVOS Y ACCIONES POR INFRACCIÓN (4 SERVICIOS)
    // =========================================================================
    {
      id: 'senapi-34',
      num: 34,
      catId: 'cat-6',
      title: 'Desarchivo de Expediente',
      shortTitle: 'Desarchivo de Expediente',
      includes: 'Tasa SENAPI y gestión de recuperación del expediente.',
      national: 350,
      foreign: 600,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-35',
      num: 35,
      catId: 'cat-6',
      title: 'Notificación Oficial en Trámite',
      shortTitle: 'Notificación Oficial en Trámite',
      includes: 'Tasa SENAPI y diligenciamiento.',
      national: 250,
      foreign: 400,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-36',
      num: 36,
      catId: 'cat-6',
      title: 'Fotocopias Legalizadas (Base hasta 10 hojas; hoja adicional Bs 25)',
      shortTitle: 'Fotocopias Legalizadas (Base hasta 10 hojas)',
      includes: 'Tasa SENAPI por hoja (hasta 10 hojas) y trámite de legalización.',
      national: 350,
      foreign: 550,
      regimeLock: null,
      allowQty: true
    },
    {
      id: 'senapi-37',
      num: 37,
      catId: 'cat-6',
      title: 'Acción por Infracción de Propiedad Intelectual',
      shortTitle: 'Acción por Infracción de Propiedad Intelectual',
      includes: 'Tasa SENAPI, denuncia formal por infracción y defensa administrativa.',
      national: 3500,
      foreign: 6000,
      regimeLock: null,
      allowQty: false
    }
  ];

  // Asesoría y Contratos Privados (No registrales) — Diferenciados de SENAPI
  const PRIVATE_LEGAL_SERVICES = [
    {
      id: 'priv-asesoria',
      badge: 'SESIÓN 1 A 1 // DIAGNÓSTICO A&R Y LEGAL',
      title: 'Asesoría Legal Musical / Dirección A&R (1 hora)',
      desc: 'Diagnóstico contractual, revisión de regalías en SOBODAYCOM/ABAIEM/ASINPRO y hoja de ruta de lanzamiento.',
      artist: { min: 250, max: 250, label: 'Bs 250' },
      company: { min: 400, max: 400, label: 'Bs 400' },
      priceSummary: 'Bs 250 (Artistas) / Bs 400 (Empresas)'
    },
    {
      id: 'priv-contrato',
      badge: 'CONTRATOS PRIVADOS // NO REGISTRALES',
      title: 'Redacción o Revisión de Contrato Musical',
      desc: 'Acuerdos privados listos para firma o auditoría legal previa: contratos 360º, featuring, productores, cesiones, Split Sheets y licencias.',
      artist: { min: 900, max: 1500, label: 'Bs 900 – 1.500' },
      company: { min: 1800, max: 3000, label: 'Bs 1.800 – 3.000' },
      priceSummary: 'Bs 900 – 1.500 (Artistas) / Bs 1.800 – 3.000 (Sellos)'
    }
  ];

  window.SENAPI_DATA = {
    categories: SENAPI_CATEGORIES,
    featuredIds: SENAPI_FEATURED_IDS,
    services: SENAPI_SERVICES,
    privateLegal: PRIVATE_LEGAL_SERVICES
  };
})();
