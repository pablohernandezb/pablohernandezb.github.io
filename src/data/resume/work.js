/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * Text fields may be a plain string (same in every language) or an
 * { en, es } pair.
 *
 * @property {string} name - Name of the company
 * @property {string} position - Position title
 * @property {string} url - Company website
 * @property {string} startDate - Start date of the position in YYYY-MM-DD format
 * @property {string|undefined} endDate - End date of the position in YYYY-MM-DD format.
 * If undefined, the position is still active.
 * @property {string|undefined} summary - html/markdown summary of the position
 * @property {string[]} highlights - plain text highlights of the position (bulleted list)
 */
const USB = { en: 'Universidad Simon Bolivar', es: 'Universidad Simón Bolívar' };

const work = [
  {
    name: { en: 'Remote', es: 'Remoto' },
    position: {
      en: 'Independent ML Consultant & Data Scientist',
      es: 'Consultoría independiente en ML y ciencia de datos',
    },
    url: '#',
    startDate: '2024-09-01',
    summary: {
      en: 'Consulting for research organizations, NGOs, and government analytics.',
      es: 'Consultoría para organizaciones de investigación, ONG y analítica gubernamental.',
    },
    highlights: {
      en: [
        'Engineered large-scale data platform processing electoral, geocoded, and survey datasets through distributed computing, reducing feature extraction time by 70% through optimized HPC pipelines.',
        'Built anomaly detection system achieving 92% precision for data quality validation across multi-source datasets, enabling automated error flagging for governance analytics clients.',
        'Automated data integration pipelines merging multi-source datasets (V-Dem, ERT, Transparency International) with 99%+ consistency validation, eliminating manual reconciliation workflows.',
        'Developed 15+ automated geospatial visualization pipelines processing large raster datasets (maritime traffic, climate, population, terrain) using R, implementing 3D rendering, bivariate classification, geospatial models, and publication-ready cartography workflows that reduced manual cartography time by 70%.',
      ],
      es: [
        'Diseñé una plataforma de datos a gran escala que procesa conjuntos de datos electorales, georreferenciados y de encuestas mediante computación distribuida, reduciendo en un 70% el tiempo de extracción de variables gracias a pipelines de HPC optimizados.',
        'Construí un sistema de detección de anomalías con una precisión del 92% para validar la calidad de datos de múltiples fuentes, lo que permitió señalar errores de forma automatizada para clientes de analítica de gobernanza.',
        'Automaticé pipelines de integración que combinan datos de múltiples fuentes (V-Dem, ERT, Transparencia Internacional) con una validación de consistencia superior al 99%, eliminando los procesos de conciliación manual.',
        'Desarrollé más de 15 pipelines automatizados de visualización geoespacial en R que procesan grandes conjuntos de datos ráster (tráfico marítimo, clima, población, terreno), con renderizado 3D, clasificación bivariada, modelos geoespaciales y flujos de cartografía listos para publicación que redujeron en un 70% el tiempo de cartografía manual.',
      ],
    },
  },
  {
    name: USB,
    position: { en: 'Visiting Professor', es: 'Docente visitante' },
    url: 'http://usb.ve',
    startDate: '2025-04-01',
    summary: {
      en: 'Serving as an adjunct faculty member, I contribute my expertise in social sciences to teach and mentor students and enrich the academic curriculum.',
      es: 'Como parte del cuerpo docente, aporto mi experiencia en ciencias sociales para enseñar y orientar a los estudiantes y enriquecer el plan de estudios.',
    },
    highlights: {
      en: [
        'Developed and led the "Republic of Sartenejas" project, an innovative educational simulation for social science courses, bridging theory with practical application in politics, economics, and sociology.',
        'Fostered awareness about politically relevant worldwide and national recent events, fostering collaboration, critical thinking, and problem-solving skills through class discussions.',
        'Designed and implemented curricula for core freshman courses, integrating project-based learning and digital tools (Google Sites, IA) to enhance student engagement and tech literacy.',
      ],
      es: [
        'Desarrollé y dirigí el proyecto "República de Sartenejas", una simulación educativa innovadora para cursos de ciencias sociales que vincula la teoría con la aplicación práctica en política, economía y sociología.',
        'Promoví la reflexión sobre acontecimientos recientes de relevancia política, tanto nacionales como internacionales, fomentando la colaboración, el pensamiento crítico y la resolución de problemas mediante discusiones en clase.',
        'Diseñé e implementé los programas de cursos básicos de primer año, integrando el aprendizaje basado en proyectos y herramientas digitales (Google Sites, IA) para aumentar la participación de los estudiantes y su alfabetización tecnológica.',
      ],
    },
  },
  {
    name: 'Texas Tech University',
    position: { en: 'Research Assistant & Instructor', es: 'Asistente de investigación y docente' },
    url: 'https://ttu.edu',
    startDate: '2018-09-01',
    endDate: '2024-08-31',
    summary: {
      en: 'Spearheaded data-driven research projects using advanced statistical analysis, programming, and data management, including advanced skills in R, Python, and Stata for data-driven research. Taught six courses related to political science methodology with a lab component in R and Stata.',
      es: 'Lideré proyectos de investigación basados en datos mediante análisis estadístico avanzado, programación y gestión de datos, con dominio avanzado de R, Python y Stata. Impartí seis cursos de metodología de la ciencia política con un componente de laboratorio en R y Stata.',
    },
    highlights: {
      en: [
        'Experience with high-performance computing and database management for scalable and efficient structured and unstructured data processing (scraping, cleaning, merging, and coding).',
        'Developed and organized three workshops in R and R Studio for graduate students in the implementation of methods for research projects covering the following topics: data cleaning, merging datasets, running statistical models, data visualization, and data analysis.',
        'Provided mentorship for 15 graduate students and 40 undergraduate students in their research projects, leading to five award-winning research posters.',
        'Assisted in three data-driven research projects relating to political science that included image-generation, data collection, merging, cleaning, and coding.',
      ],
      es: [
        'Experiencia en computación de alto rendimiento y gestión de bases de datos para el procesamiento escalable y eficiente de datos estructurados y no estructurados (extracción web, limpieza, integración y codificación).',
        'Desarrollé y organicé tres talleres de R y RStudio para estudiantes de posgrado sobre la aplicación de métodos en proyectos de investigación, que abarcaron: limpieza de datos, combinación de bases de datos, estimación de modelos estadísticos, visualización y análisis de datos.',
        'Brindé mentoría a 15 estudiantes de posgrado y 40 de pregrado en sus proyectos de investigación, lo que resultó en cinco pósteres de investigación premiados.',
        'Asistí en tres proyectos de investigación en ciencia política basados en datos, que incluyeron generación de imágenes, recolección, integración, limpieza y codificación de datos.',
      ],
    },
  },
  {
    name: {
      en: 'Executive Cabinet Composition Project',
      es: 'Proyecto de Composición de Gabinetes Ejecutivos',
    },
    position: { en: 'Independent Researcher', es: 'Investigación independiente' },
    startDate: '2018-01-01',
    endDate: '2018-08-31',
    summary: {
      en: 'Research assistant under the supervision of Dr. Iñaki Sagarzazu.',
      es: 'Asistente de investigación bajo la supervisión de Iñaki Sagarzazu.',
    },
    highlights: {
      en: [
        'Data collection and archival work from the period 1979 to 1993 for the Executive Cabinet Composition Dataset for Venezuela.',
        'The aim of this project was to analyze cabinet rotation and coalition formation across presidential administrations in Venezuela.',
      ],
      es: [
        'Recolección de datos y trabajo de archivo del período 1979-1993 para la base de datos de composición de gabinetes ejecutivos de Venezuela.',
        'El objetivo de este proyecto fue analizar la rotación ministerial y la formación de coaliciones en los distintos gobiernos presidenciales de Venezuela.',
      ],
    },
  },
  {
    name: USB,
    position: { en: 'Adjunct Professor', es: 'Docente por contrato' },
    url: 'http://usb.ve',
    startDate: '2017-09-01',
    endDate: '2018-04-01',
    summary: {
      en: 'Hired as a professor for the Department of Social Sciences. Lecturer in basic courses for freshmen students.',
      es: 'Contratación como docente del Departamento de Ciencias Sociales para dictar cursos básicos a estudiantes de primer año.',
    },
    highlights: {
      en: [
        'Taught CSA-311 "Men, Culture and Society I" and CSA-312 "Men, Culture and Society II" (Jan-Mar 2018).',
        'Taught CSA-211 "Venezuela in the 21st Century: Culture and Society" (Sep-Dec 2017).',
      ],
      es: [
        'Dicté CSA-311 "Hombre, cultura y sociedad I" y CSA-312 "Hombre, cultura y sociedad II" (ene-mar 2018).',
        'Dicté CSA-211 "Venezuela en el siglo XXI: Cultura y sociedad" (sep-dic 2017).',
      ],
    },
  },
  {
    name: USB,
    position: { en: 'IT Systems Analyst', es: 'Analista de sistemas' },
    url: 'https://usb.ve',
    startDate: '2014-12-01',
    endDate: '2016-12-01',
    summary: {
      en: 'I implemented the final phase of the SIEVAPAO project, a university-wide HR solution for employee peer-to-peer and performance evaluations.',
      es: 'Implementé la fase final del proyecto SIEVAPAO, una solución de recursos humanos para toda la universidad destinada a las evaluaciones de desempeño y entre pares del personal.',
    },
    highlights: {
      en: [
        'I developed modules for specific tasks such as reporting and summarizing the evaluations for managers and directors within the department.',
        'Technologies and tools used include PHP, MariaDB, PostgreSQL, HTML5, CSS3, JavaScript, jQuery.',
        'Project sponsored by the Director of Human Capital Management.',
      ],
      es: [
        'Desarrollé módulos para tareas específicas, como la generación de reportes y resúmenes de las evaluaciones para gerentes y directores de la dependencia.',
        'Tecnologías y herramientas utilizadas: PHP, MariaDB, PostgreSQL, HTML5, CSS3, JavaScript y jQuery.',
        'Proyecto patrocinado por la Dirección de Gestión del Capital Humano.',
      ],
    },
  },
];

export default work;
