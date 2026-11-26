// Información general de la fundación
export const fundacionInfo = {
  nombre: 'Fundación Monte Sinaí Chile',
  eslogan: 'Trazando un camino de esperanza',
  descripcion: 'Fundación dedicada a la ayuda, apoyo y servicio social hacia nuestra comunidad',
  historia: `La Fundación Monte Sinaí Chile nació el 11 de mayo de 2023 como el brazo social de la iglesia Ministerios Monte Sinaí Chile.
Desde nuestros comienzos como iglesia hemos trabajado con personas y familias, brindándoles acompañamiento y ayuda espiritual en momentos de necesidad. Esta experiencia nos permitió comprender que muchas de ellas también enfrentaban dificultades económicas, laborales y sociales que requerían una respuesta concreta.
La Fundación surge para complementar el apoyo espiritual con acciones prácticas, desarrollando una labor integral que considere las distintas necesidades de cada persona. Por esta razón, realizamos operativos solidarios, campañas de invierno, entrega de alimentos y vestuario, acompañamiento a personas mayores y actividades de capacitación.
También buscamos entregar herramientas que favorezcan la autonomía y la integración laboral. Entre las iniciativas realizadas se encuentran capacitaciones de esmaltado permanente de uñas para mujeres, alfabetización digital y formación en manejo de sonido para iglesias y organizaciones comunitarias.
Nuestro propósito es acompañar a las personas de manera cercana, atendiendo sus necesidades espirituales, sociales y materiales, y ayudándolas a avanzar con dignidad, esperanza y nuevas oportunidades.
`, 
  mision: `Brindar apoyo integral a personas y familias en situación de vulnerabilidad, atendiendo sus necesidades espirituales, sociales y materiales. Trabajamos mediante el acompañamiento, la ayuda concreta y la capacitación, entregando herramientas que favorezcan su desarrollo personal, fortalezcan su esperanza y contribuyan a su integración social y laboral.`,
  vision: `Ser una fundación cristiana cercana a las personas, reconocida por brindar una ayuda integral que atienda sus necesidades espirituales, sociales y materiales. Aspiramos a contribuir al desarrollo de personas y comunidades, fortaleciendo su fe, dignidad, autonomía e integración social y laboral.`,
  valores: [
    { nombre: 'AYUDA SOCIAL', descripcion: 'Realizamos operativos solidarios y campañas para entregar alimentos, vestuario y artículos de primera necesidad a personas que enfrentan condiciones de vulnerabilidad.' },
    { nombre: 'CAMPAÑAS DE INVIERNO', descripcion: 'Entregamos gorros, guantes, calcetines nuevos, ropa en buen estado y alimentos para ayudar a personas expuestas al frío y a condiciones habitacionales precarias.' },
    { nombre: 'CAPACITACIÓN LABORAL', descripcion: 'Desarrollamos cursos y talleres destinados a entregar conocimientos prácticos que puedan transformarse en oportunidades de trabajo y generación de ingresos.' },
    { nombre: 'ALFABETIZACIÓN DIGITAL', descripcion: 'Ayudamos a las personas a adquirir conocimientos tecnológicos básicos para desenvolverse con mayor autonomía en sus trámites, comunicaciones y actividades laborales.' },
    { nombre: 'FORMACIÓN COMUNITARIA', descripcion: 'Impartimos capacitaciones técnicas, como manejo de sonido, destinadas a fortalecer el trabajo de iglesias y organizaciones que prestan servicios a la comunidad.' },
    { nombre: 'ACOMPAÑAMIENTO A PERSONAS MAYORES', descripcion: 'Visitamos hogares de ancianos para compartir tiempo con sus residentes, escuchar sus historias y entregar afecto, compañía y ayuda material.' }
  ],
  contacto: {
    email: 'fundacionmontesinaichile@gmail.com',
    telefono: '+56 9 3481 6143',
    telefonoDisplay: '+56 9 3481 6143',
    facebook: 'https://www.facebook.com/people/Fundaci%C3%B3n-Monte-Sina%C3%AD-Chile/100095426798380/',
    instagram: '#', // Puedes agregar si tienen
    youtube: '#',   // Puedes agregar si tienen
    direccion: 'Santiago, Chile'
  },
  estadisticas: {
    familiasAyudadas: 150,
    voluntarios: 25,
    proyectos: 12,
    años: 3
  }
};

// Equipo directivo y fundadores
export const equipoDirectiva = [
  {
    id: 1,
    nombre: 'Carla Fuentes',
    cargo: 'Presidenta / Fundadora',
    foto: '/images/equipo/lissette-garay.jpg',
    bio: 'Su visión y dedicación han sido fundamentales para el crecimiento de la fundación.',
    redes: {
      facebook: 'https://www.facebook.com/lissette.garayoyarce',
    }
  },
  // Agrega más miembros según los conozcas
];

// Galería de trabajos realizados (basado en sus publicaciones de Facebook)
export const galeriaTrabajos = [
  {
    id: 1,
    titulo: 'Misión de Navidad',
    descripcion: 'Llevamos alegría y regalos a familias necesitadas durante la temporada navideña.',
    imagen: '/images/galeria/navidad-1.jpg',
    categoria: 'Misiones',
    fecha: 'Diciembre 2025'
  },
  {
    id: 2,
    titulo: 'Ayuda Alimentaria',
    descripcion: 'Distribución de alimentos y productos básicos a familias vulnerables de la comunidad.',
    imagen: '/images/galeria/ayuda-alimentaria-1.jpg',
    categoria: 'Ayuda Social',
    fecha: 'Noviembre 2025'
  },
  {
    id: 3,
    titulo: 'Taller de Capacitación',
    descripcion: 'Talleres de habilidades y emprendimiento para madres solteras de la comunidad.',
    imagen: '/images/galeria/taller-1.jpg',
    categoria: 'Capacitación',
    fecha: 'Octubre 2025'
  },
  {
    id: 4,
    titulo: 'Visita a Hogares de Ancianos',
    descripcion: 'Compartiendo amor y compañía con los adultos mayores de nuestra comunidad.',
    imagen: '/images/galeria/ancianos-1.jpg',
    categoria: 'Visitas',
    fecha: 'Septiembre 2025'
  },
  {
    id: 5,
    titulo: 'Jornada de Salud',
    descripcion: 'Jornada médica gratuita con atención primaria y medicamentos para la comunidad.',
    imagen: '/images/galeria/salud-1.jpg',
    categoria: 'Salud',
    fecha: 'Agosto 2025'
  },
  {
    id: 6,
    titulo: 'Campaña Escolar',
    descripcion: 'Entrega de útiles escolares y mochilas para niños de bajos recursos.',
    imagen: '/images/galeria/escolar-1.jpg',
    categoria: 'Educación',
    fecha: 'Marzo 2025'
  }
];

// Testimonios de personas beneficiadas
export const testimonios = [
  {
    id: 1,
    nombre: 'María Rodríguez',
    testimonio: 'La fundación llegó a mi familia en el momento más difícil. Nos ayudaron con alimentos y nos dieron esperanza. Bendiciones para todos.',
    imagen: '/images/testimonios/maria.jpg',
    ubicacion: 'Santiago'
  },
  {
    id: 2,
    nombre: 'Juan Pérez',
    testimonio: 'Gracias a los talleres de la fundación pude emprender mi propio negocio. Ahora puedo mantener a mi familia.',
    imagen: '/images/testimonios/juan.jpg',
    ubicacion: 'Santiago'
  }
];

// Versículos bíblicos para la página
export const versiculos = [
  {
    texto: 'Porque yo sé los planes que tengo para ustedes —declara el Señor—, planes de bienestar y no de calamidad, para darles un futuro y una esperanza.',
    referencia: 'Jeremías 29:11'
  },
  {
    texto: 'Ama al Señor tu Dios con todo tu corazón y con toda tu alma y con toda tu mente. Y ama a tu prójimo como a ti mismo.',
    referencia: 'Mateo 22:37-39'
  },
  {
    texto: 'La fe es la certeza de lo que se espera, la convicción de lo que no se ve.',
    referencia: 'Hebreos 11:1'
  }
];