// Short interface strings shared across components. Read them with
// `const { t } = useLanguage(); t('nav.about')`. A key missing in `es` falls
// back to `en`. Longer page copy lives next to each page, and resume/project
// content lives in src/data as { en, es } pairs.
const ui = {
  en: {
    // Site owner's name, as written in each language.
    name: 'Pablo Hernandez Borges',
    meta: {
      description: "Pablo Hernandez Borges's personal website.",
    },
    nav: {
      home: 'Pablo Hernandez Borges',
      about: 'About',
      resume: 'Resume',
      projects: 'Projects',
      posters: 'Posters',
      maps: 'Maps',
      contact: 'Contact',
    },
    preferences: {
      language: 'Language',
      darkTheme: 'Switch to dark theme',
      lightTheme: 'Switch to light theme',
    },
    backToTop: 'Back to top',
    dates: {
      // dayjs format strings: https://day.js.org/docs/en/display/format
      monthYear: 'MMMM YYYY',
      published: 'MMMM, YYYY',
    },
    resume: {
      download: 'Download PDF version',
      present: 'PRESENT',
      // Labels for the jump links at the top of the resume.
      nav: {
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        research: 'Research',
        workshops: 'Workshops',
        courses: 'Courses',
        awards: 'Awards',
        references: 'References',
      },
      headings: {
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        research: 'Research',
        workshops: 'Workshops and Professional Training',
        courses: 'Selected Courses',
        awards: 'Grants and Awards',
        references: 'References are available upon request',
      },
      // Keyed by the category names used in src/data/resume/skills.js.
      skillCategories: {
        All: 'All',
        'AI/ML': 'AI/ML',
        'Core Competencies': 'Core Competencies',
        'Data Science': 'Data Science',
        Frameworks: 'Frameworks',
        Languages: 'Languages',
        Research: 'Research',
        Statistics: 'Statistics',
        Tools: 'Tools',
        'Web Development': 'Web Development',
        'World Languages': 'World Languages',
      },
    },
    projects: {
      repository: 'Go to GitHub repository',
      overview: 'Overview',
      data: 'Data',
      tech: 'Technologies & Methods',
      challenges: 'Challenges & Opportunities',
      retrospective: 'Retrospective',
    },
  },
  es: {
    name: 'Pablo Hernández Borges',
    meta: {
      description: 'Sitio web personal de Pablo Hernández Borges.',
    },
    nav: {
      home: 'Pablo Hernández Borges',
      about: 'Sobre mí',
      resume: 'Currículum',
      projects: 'Proyectos',
      posters: 'Pósteres',
      maps: 'Mapas',
      contact: 'Contacto',
    },
    preferences: {
      language: 'Idioma',
      darkTheme: 'Activar tema oscuro',
      lightTheme: 'Activar tema claro',
    },
    backToTop: 'Volver arriba',
    dates: {
      monthYear: 'MMMM YYYY',
      published: 'MMMM [de] YYYY',
    },
    resume: {
      download: 'Descargar versión en PDF (en inglés)',
      present: 'ACTUALIDAD',
      nav: {
        education: 'Educación',
        experience: 'Experiencia',
        skills: 'Habilidades',
        research: 'Investigación',
        workshops: 'Talleres',
        courses: 'Cursos',
        awards: 'Premios',
        references: 'Referencias',
      },
      headings: {
        education: 'Educación',
        experience: 'Experiencia',
        skills: 'Habilidades',
        research: 'Investigación',
        workshops: 'Talleres y formación profesional',
        courses: 'Cursos seleccionados',
        awards: 'Becas y premios',
        references: 'Referencias disponibles a solicitud',
      },
      skillCategories: {
        All: 'Todas',
        'AI/ML': 'IA/ML',
        'Core Competencies': 'Competencias clave',
        'Data Science': 'Ciencia de datos',
        Frameworks: 'Frameworks',
        Languages: 'Lenguajes',
        Research: 'Investigación',
        Statistics: 'Estadística',
        Tools: 'Herramientas',
        'Web Development': 'Desarrollo web',
        'World Languages': 'Idiomas',
      },
    },
    projects: {
      repository: 'Ver repositorio en GitHub',
      overview: 'Resumen',
      data: 'Datos',
      tech: 'Tecnologías y métodos',
      challenges: 'Desafíos y oportunidades',
      retrospective: 'Retrospectiva',
    },
  },
};

export default ui;
