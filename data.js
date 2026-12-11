// CONFIG de Full Service — todo lo que cambia de un comercio a otro vive acá.
// Marcado con "PENDIENTE CLIENTE" lo que falta confirmar.

const CONFIG = {
  negocio: {
    nombre: "Full Service",
    rubro: "Mantenimiento general a hogares y edificios",
    zona: "Zona Norte y CABA",
    logo: "img/logo.webp",
  },

  contacto: {
    whatsapp: "5491153322444",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar por un servicio.",
    telefonoVisible: "11 5332-2444",
    telefonoLink: "+541153322444",
    instagram: "https://instagram.com/full_service247",
    instagramUser: "@full_service247",
    // Otros contactos que figuran en sus historias de Instagram
    equipo: [
      { nombre: "Lucas", telefono: "11 5332-2444", wa: "5491153322444" },
      { nombre: "Alejandro", telefono: "11 6202-8679", wa: "5491162028679" },
    ],
  },

  textos: {
    heroTitulo: "Todo el mantenimiento de tu casa, en un solo llamado.",
    heroSub: "Aire acondicionado, gas, electricidad y plomería con técnicos matriculados. Trabajamos en Zona Norte y CABA, con urgencias las 24 hs.",
    heroCta: "Pedí tu presupuesto sin cargo",
    heroCta2: "Ver promo de aire",
    heroChips: ["Técnicos matriculados", "Trabajos garantizados", "Urgencias 24 hs"],
    cinta: ["Instalación de aire", "Reparación", "Mantenimiento preventivo", "Carga de gas", "Gas", "Electricidad", "Plomería", "Urgencias 24 hs"],
  },

  servicios: [
    {
      id: "aire", grande: true, titulo: "Aire acondicionado y refrigeración",
      resumen: "Instalación, reparación y mantenimiento de equipos split de todas las marcas.",
      items: ["Instalación de equipos split", "Carga de gas R410, R22 y R32", "Limpieza y mantenimiento preventivo", "Heladeras y freezers, familiares y comerciales"],
    },
    {
      id: "gas", titulo: "Gas",
      resumen: "Instalaciones seguras y en regla.",
      items: ["Instalaciones nuevas y refacciones", "Pruebas de hermeticidad", "Cañerías en termofusión y epoxi", "Conexión de artefactos"],
    },
    {
      id: "electricidad", titulo: "Electricidad",
      resumen: "Desde un enchufe hasta el tablero completo.",
      items: ["Instalaciones y reparaciones", "Tableros y disyuntores", "Iluminación LED", "Cortocircuitos y fallas eléctricas"],
    },
    {
      id: "plomeria", titulo: "Plomería",
      resumen: "Resolvemos pérdidas y obras de agua.",
      items: ["Instalación y reparación de cañerías", "Filtraciones y pérdidas de agua", "Destapes y cloacas", "Grifería y sanitarios"],
    },
  ],

  // PENDIENTE CLIENTE: confirmar si la promo sigue vigente (en Instagram figura como "Promo noviembre")
  promo: {
    activa: true,
    titulo: "Instalación de aire con materiales incluidos",
    precio: 240000,
    incluye: ["Hasta 3 metros de cañería", "Equipos de hasta 3.000 frigorías", "Materiales incluidos", "Trabajamos todas las marcas"],
    mensajeWhatsapp: "¡Hola! Vi la promo de instalación de aire con materiales incluidos y quiero consultar.",
  },

  sintomas: {
    titulo: "¿Qué le pasa a tu aire?",
    sub: "Tocá lo que te pasa y te contamos qué suele ser.",
    lista: [
      { id: "noenfria", chip: "No enfría", causa: "Suele ser falta de gas, filtros tapados o un problema de presión en el sistema.", solucion: "Revisamos presión, hacemos la carga de gas que corresponda y limpiamos el equipo." },
      { id: "olores", chip: "Tira olores feos", causa: "Se acumulan hongos y bacterias en filtros y serpentina, sobre todo si hace tiempo que no se limpia.", solucion: "Limpieza profunda del sistema y desinfección antiolor." },
      { id: "congela", chip: "Se congela", causa: "Puede ser poca carga de gas, filtros sucios o falta de circulación de aire.", solucion: "Diagnóstico completo, control de presión y limpieza del equipo." },
      { id: "agua", chip: "Pierde agua", causa: "Generalmente el desagüe está obstruido o la bandeja tiene suciedad.", solucion: "Destape del desagüe y limpieza de la bandeja de condensado." },
    ],
    beneficios: ["Limpieza del sistema", "Desinfección antiolor", "Control de presión", "Más rendimiento y confort", "Cuidamos tu equipo y tu salud"],
  },

  pasos: [
    { titulo: "Escribinos", texto: "Contanos por WhatsApp qué necesitás. Si podés, mandá una foto." },
    { titulo: "Presupuesto sin cargo", texto: "Te respondemos rápido con el precio y coordinamos el día." },
    { titulo: "Lo resolvemos", texto: "Vamos, hacemos el trabajo en regla y te lo dejamos garantizado." },
  ],

  porque: [
    { t: "24 hs", d: "Urgencias todos los días" },
    { t: "Matriculados", d: "Técnicos calificados" },
    { t: "Todas las marcas", d: "Split y equipos del hogar" },
    { t: "Garantía", d: "Trabajos seguros y garantizados" },
    { t: "Sin cargo", d: "Presupuestos sin compromiso" },
    { t: "Hogares, comercios y edificios", d: "Servicio integral" },
  ],

  // PENDIENTE CLIENTE: confirmar las localidades exactas que cubren
  zonas: ["CABA", "Vicente López", "San Isidro", "San Martín", "Tigre", "San Fernando", "Tres de Febrero", "Zona Norte"],

  servicioOpciones: ["Aire acondicionado", "Gas", "Electricidad", "Plomería", "Heladera / freezer", "Otro / no sé"],

  faq: [
    { p: "¿Trabajan con todas las marcas de aire?", r: "Sí, trabajamos todas las marcas de equipos split." },
    { p: "¿Qué gases cargan?", r: "Hacemos carga de gas R410, R22 y R32." },
    { p: "¿El presupuesto tiene costo?", r: "No. Escribinos por WhatsApp y te pasamos el presupuesto sin cargo." },
    { p: "¿Atienden urgencias?", r: "Sí, tenemos urgencias las 24 hs en Zona Norte y CABA." },
    { p: "¿Atienden comercios y edificios?", r: "Sí. Hacemos mantenimiento general para hogares, comercios y edificios." },
  ],

  seo: {
    titulo: "Aire acondicionado, gas, electricidad y plomería | Full Service",
    descripcion: "Instalación y service de aire acondicionado, gas, electricidad y plomería en Zona Norte y CABA. Matriculados, urgencias 24 hs. Presupuesto sin cargo.",
    url: "", // PENDIENTE CLIENTE: dominio final
  },
};
