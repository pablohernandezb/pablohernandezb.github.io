/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * Text fields may be a plain string (same in every language) or an
 * { en, es } pair.
 *
 * @property {string} name - Name of the workshops/course
 * @property {string} date - Year/period of the workshop/course
 * @property {string|undefined} url - Company website
 * @property {string} org - Organization granting the workshop/course
 * @property {string|undefined} summary - html/markdown summary of the position
 */
const CTC = {
  en: 'Communication Training Center (CTC), Texas Tech University',
  es: 'Centro de Formación en Comunicación (CTC), Texas Tech University',
};

const workshops = [
  {
    name: {
      en: 'Graduate Certificate in Geographical Information Science and Technology',
      es: 'Certificado de Posgrado en Ciencia y Tecnología de la Información Geográfica',
    },
    date: '2021-2022',
    url: 'https://www.depts.ttu.edu/geospatial/center/GraduateCertificate.html#:~:text=A%20graduate%20certificate%20in%20Geographic,their%20education%20in%20geospatial%20technology.',
    org: {
      en: 'Department of Geosciences, Texas Tech University',
      es: 'Departamento de Geociencias, Texas Tech University',
    },
    summary: {
      en: 'Offered through the Department of Geosciences at Texas Tech University. The certificate program is designed to provide a flexible solution for professionals, graduate students and recent graduates who would like to further their education in geospatial technology.',
      es: 'Ofrecido por el Departamento de Geociencias de Texas Tech University. El programa de certificado está diseñado como una opción flexible para profesionales, estudiantes de posgrado y personas recién graduadas que desean ampliar su formación en tecnología geoespacial.',
    },
  },
  {
    name: {
      en: 'Empirical Implications of Theoretical Models (EITM) Summer Institute',
      es: 'Instituto de Verano sobre Implicaciones Empíricas de Modelos Teóricos (EITM)',
    },
    date: { en: 'July 18-31 2021', es: '18-31 de julio de 2021' },
    url: 'https://eitminstitute.org/',
    org: 'Duke University',
    summary: {
      en: 'Funded by the National Science Foundation (NSF), this program trains graduate students and junior faculty in EITM, a research strategy that integrates theoretical models and empirical research to improve and expand our understanding of politics. The institute will integrate developments and findings from throughout political science, including the substantive areas of American politics, comparative politics, international relations, and political economy.',
      es: 'Financiado por la National Science Foundation (NSF), este programa forma a estudiantes de posgrado y docentes en inicio de carrera en EITM, una estrategia de investigación que integra modelos teóricos e investigación empírica para mejorar y ampliar nuestra comprensión de la política. El instituto integra avances y hallazgos de toda la ciencia política, incluidas las áreas de política estadounidense, política comparada, relaciones internacionales y economía política.',
    },
  },
  {
    name: { en: 'IPAC Academic Fellowship', es: 'Beca Académica del IPAC' },
    date: '2022',
    url: 'https://www.depts.ttu.edu/ipac/',
    org: {
      en: 'Institute for Peace & Conflict, Texas Tech University',
      es: 'Instituto para la Paz y el Conflicto (IPAC), Texas Tech University',
    },
    summary: {
      en: 'IPAC strives to attract faculty and graduate student scholars from a wide variety of university disciplines whose work touches on the themes of peace and conflict and the numerous ways in which societies respond to war, diplomacy, and the pursuit of peace.',
      es: 'El IPAC busca atraer a docentes y estudiantes de posgrado de una amplia variedad de disciplinas universitarias cuyo trabajo aborde los temas de la paz y el conflicto, y las numerosas formas en que las sociedades responden a la guerra, la diplomacia y la búsqueda de la paz.',
    },
  },
  {
    name: {
      en: 'ICPSR Summer Program in Quantitative Methods of Social Research',
      es: 'Programa de Verano del ICPSR en Métodos Cuantitativos de Investigación Social',
    },
    date: { en: 'June-August 2020', es: 'Junio-agosto de 2020' },
    url: 'https://www.icpsr.umich.edu/',
    org: {
      en: 'Institute for Social Research, University of Michigan',
      es: 'Instituto de Investigación Social, University of Michigan',
    },
    summary: {
      en: 'Comprehensive, integrated program of studies in research design, statistics, data analysis, and social methodology. Workshops taken: Machine Learning: Applications in Social Science Research; Network Analysis I: Introduction; Data Science and Text Analysis; and Structural Equation Models with Latent Variables.',
      es: 'Programa de estudios integral en diseño de investigación, estadística, análisis de datos y metodología social. Talleres cursados: Aprendizaje automático: aplicaciones en la investigación en ciencias sociales; Análisis de redes I: introducción; Ciencia de datos y análisis de texto; y Modelos de ecuaciones estructurales con variables latentes.',
    },
  },
  {
    name: {
      en: 'Type, Teaching, & Communication Series',
      es: 'Serie Tipo, Enseñanza y Comunicación',
    },
    date: { en: 'October-November 2019', es: 'Octubre-noviembre de 2019' },
    url: 'https://www.depts.ttu.edu/comc/',
    org: CTC,
    summary: {
      en: 'Discover your styles of learning and decision making with the theory behind the Myers-Briggs system. Learn how to harness the strengths of each style to maximize student engagement, teacher-student interaction, and classroom communication.',
      es: 'Descubre tus estilos de aprendizaje y de toma de decisiones con la teoría detrás del sistema Myers-Briggs. Aprende a aprovechar las fortalezas de cada estilo para maximizar la participación estudiantil, la interacción docente-estudiante y la comunicación en el aula.',
    },
  },
  {
    name: { en: 'Signature Workshops', es: 'Talleres Signature' },
    date: { en: 'January-March 2019', es: 'Enero-marzo de 2019' },
    url: 'https://www.depts.ttu.edu/comc/',
    org: CTC,
    summary: {
      en: 'The Signature Workshops is a series of eight workshops designed to improve instructor awareness in order to facilitate and positively impact undergraduate student learning.',
      es: 'Los Talleres Signature son una serie de ocho talleres diseñados para mejorar la conciencia docente con el fin de facilitar e impactar positivamente el aprendizaje de los estudiantes de pregrado.',
    },
  },
  {
    name: { en: 'Groundwork Program', es: 'Programa Groundwork' },
    date: { en: 'January 2019', es: 'Enero de 2019' },
    url: 'https://www.depts.ttu.edu/tlpdc/',
    org: {
      en: 'Teaching, Learning and Professional Development Center, Texas Tech University',
      es: 'Centro de Enseñanza, Aprendizaje y Desarrollo Profesional, Texas Tech University',
    },
    summary: {
      en: 'The Groundwork Program (Groundwork) is an opportunity for graduate students at Texas Tech University to learn more about teaching in the college classroom. Groundwork is a face-to-face, 2 and a half day program of workshops, discussions, and micro-teaching opportunities.',
      es: 'El Programa Groundwork es una oportunidad para que los estudiantes de posgrado de Texas Tech University aprendan más sobre la docencia universitaria. Groundwork es un programa presencial de dos días y medio con talleres, discusiones y prácticas de microenseñanza.',
    },
  },
  {
    name: {
      en: 'Research Strategies Training Program',
      es: 'Programa de Formación en Estrategias de Investigación',
    },
    date: { en: 'September 2018 - November 2018', es: 'Septiembre de 2018 - noviembre de 2018' },
    url: 'https://www.depts.ttu.edu/library/',
    org: {
      en: 'University Libraries, Texas Tech University',
      es: 'Bibliotecas Universitarias, Texas Tech University',
    },
    summary: {
      en: 'A series of workshops hosted by the Graduate School to introduce students to a variety of skills to successfully conduct research.',
      es: 'Una serie de talleres organizados por la Escuela de Posgrado para introducir a los estudiantes en diversas habilidades para investigar con éxito.',
    },
  },
];

export default workshops;
