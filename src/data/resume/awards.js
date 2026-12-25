/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * Text fields may be a plain string (same in every language) or an
 * { en, es } pair.
 *
 * @property {string} name - Name of the company
 * @property {string} date - Year of the award/grant or range of the fellowship
 * @property {string|undefined} url - Company website
 * @property {string} org - Organization granting the award
 * @property {string|undefined} summary - html/markdown summary of the position
 */
const POLITICAL_SCIENCE = {
  en: 'Department of Political Science, Texas Tech University',
  es: 'Departamento de Ciencia Política, Texas Tech University',
};
const INTERNATIONAL_AFFAIRS = {
  en: 'Office of International Affairs, Texas Tech University',
  es: 'Oficina de Asuntos Internacionales, Texas Tech University',
};

const awards = [
  {
    name: { en: 'Student Academic Leadership Award', es: 'Premio al Liderazgo Académico Estudiantil' },
    date: '2023',
    url: 'https://www.texastechparents.org/',
    org: 'Texas Tech Parents Association',
    summary: {
      en: 'Awarded to one student from each of the colleges, for academic and leadership achievements.',
      es: 'Se otorga a un estudiante de cada facultad por sus logros académicos y de liderazgo.',
    },
  },
  {
    name: { en: 'Graduate Student of the Year Award', es: 'Premio Estudiante de Posgrado del Año' },
    date: '2022',
    url: 'https://www.depts.ttu.edu/politicalscience/',
    org: POLITICAL_SCIENCE,
    summary: {
      en: 'Awarded to graduate students based on academic and extra-curricular achievements throughout the academic year.',
      es: 'Se otorga a estudiantes de posgrado por sus logros académicos y extracurriculares durante el año académico.',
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
      en: 'J.T. and Margaret Talkington Graduate Fellowship',
      es: 'Beca de Posgrado J.T. y Margaret Talkington',
    },
    date: '2018-2022',
    url: 'https://www.depts.ttu.edu/gradschool/',
    org: {
      en: 'Graduate School, Texas Tech University',
      es: 'Escuela de Posgrado, Texas Tech University',
    },
    summary: {
      en: 'The Fellowship is a competitive grant awarded to graduate students in Texas Tech University.',
      es: 'Beca competitiva otorgada a estudiantes de posgrado de Texas Tech University.',
    },
  },
  {
    name: {
      en: '2021 EITM Summer Institute Graduate Stipend',
      es: 'Estipendio de posgrado del Instituto de Verano EITM 2021',
    },
    date: '2021',
    url: 'https://eitminstitute.org/',
    org: 'EITM, Duke University',
    summary: {
      en: 'The stipend was granted to all students attending the 2021 Empirical Implications of Theoretical Models Summer Institute.',
      es: 'Estipendio otorgado a todos los estudiantes que asistieron al Instituto de Verano sobre Implicaciones Empíricas de Modelos Teóricos 2021.',
    },
  },
  {
    name: { en: 'Dr. William A. Jackson Scholarship', es: 'Beca Dr. William A. Jackson' },
    date: '2020 - 2021',
    url: 'https://www.depts.ttu.edu/politicalscience/',
    org: POLITICAL_SCIENCE,
    summary: {
      en: 'Established by William A. Jackson Jr. and Mrs. N.G. Kerr in honor of Dr. William A. Jackson, an early member of the Department of Political Science and first head of what later became the Graduate School. Administered by the Department Scholarship Committee.',
      es: 'Establecida por William A. Jackson Jr. y la Sra. N. G. Kerr en honor de William A. Jackson, integrante de los primeros años del Departamento de Ciencia Política y primera persona en dirigir lo que más tarde sería la Escuela de Posgrado. Administrada por el Comité de Becas del Departamento.',
    },
  },
  {
    name: { en: 'R. Guy Carter Scholarship', es: 'Beca R. Guy Carter' },
    date: '2019 - 2021',
    url: 'https://www.depts.ttu.edu/politicalscience/',
    org: POLITICAL_SCIENCE,
    summary: {
      en: 'Established in honor of R. Guy Carter, an attorney, political science alumnus, and member of Texas Tech\'s first graduating class in 1928. Administered by the Department Scholarship Committee and the Alumni Association.',
      es: 'Establecida en honor de R. Guy Carter, quien ejerció la abogacía, se graduó en Ciencia Política y formó parte de la primera promoción de Texas Tech en 1928. Administrada por el Comité de Becas del Departamento y la Asociación de Egresados.',
    },
  },
  {
    name: { en: 'Gordon Treadaway Scholarship', es: 'Beca Gordon Treadaway' },
    date: '2021',
    url: 'https://www.depts.ttu.edu/politicalscience/',
    org: POLITICAL_SCIENCE,
    summary: {
      en: 'Awarded annually to one or more graduate or undergraduate students who have demonstrated a strong interest in a public service career. Established in honor of Gordon Treadaway, a political science alumnus and member of Texas Tech\'s first student class.',
      es: 'Se otorga anualmente a uno o más estudiantes de pregrado o posgrado que hayan demostrado un gran interés en una carrera de servicio público. Establecida en honor de Gordon Treadaway, quien se graduó en Ciencia Política y formó parte de la primera cohorte de estudiantes de Texas Tech.',
    },
  },
  {
    name: { en: 'Graduate Emerging Scholar Award', es: 'Premio a la Investigación Emergente de Posgrado' },
    date: '2020 - 2021',
    url: 'https://www.depts.ttu.edu/politicalscience/',
    org: POLITICAL_SCIENCE,
    summary: {
      en: 'The Graduate Emerging Scholar Award is awarded annually to the best graduate student research paper written for coursework or for the second year paper requirement, during the previous two long semesters. The award includes a travel grant, aimed at assisting the awardee in presenting this research at a research conference.',
      es: 'Se otorga anualmente al mejor trabajo de investigación de posgrado escrito para un curso o para el requisito del trabajo de segundo año durante los dos semestres regulares anteriores. El premio incluye una beca de viaje para ayudar a presentar la investigación en una conferencia académica.',
    },
  },
  {
    name: { en: 'Global Guides Scholarship', es: 'Beca Global Guides' },
    date: '2019 - 2021',
    url: 'https://www.depts.ttu.edu/international/isss/studentlife/global-guides/index.php',
    org: INTERNATIONAL_AFFAIRS,
    summary: {
      en: 'The International Global Guides program connects current Texas Tech University students with prospective students to promote, share, and support their efforts to attend the university. Global Guides will also provide assistance with student life and retention activities through the Office of International Student Life.',
      es: 'El programa International Global Guides conecta a estudiantes actuales de Texas Tech University con futuros estudiantes para promover, compartir y apoyar sus esfuerzos por ingresar a la universidad. Los Global Guides también colaboran con actividades de vida estudiantil y retención a través de la Oficina de Vida Estudiantil Internacional.',
    },
  },
  {
    name: { en: 'John A. Garcia Scholarship', es: 'Beca John A. Garcia' },
    date: '2020',
    url: 'https://polmeth.org/',
    org: 'Society for Political Methodology',
    summary: {
      en: 'Awarded by the Society for Political Methodology to encourage women and underrepresented graduate students in political science to attend the ICPSR Summer Program. The award is named in honor of John A. Garcia, major figure in quantitative social science research and strong supporter of the ICPSR Summer Program.',
      es: 'Otorgada por la Society for Political Methodology para alentar a mujeres y a estudiantes de posgrado de grupos subrepresentados en ciencia política a asistir al Programa de Verano del ICPSR. Lleva el nombre de John A. Garcia, figura destacada de la investigación cuantitativa en ciencias sociales que brindó un firme apoyo al Programa de Verano del ICPSR.',
    },
  },
  {
    name: {
      en: 'Student International Research Award (First runner-up)',
      es: 'Premio Estudiantil de Investigación Internacional (segundo lugar)',
    },
    date: '2019',
    url: 'https://www.depts.ttu.edu/international/intlopr/global_vision_awards.php',
    org: INTERNATIONAL_AFFAIRS,
    summary: {
      en: 'The Student International Research Award recognizes international scholarship by a graduate student and is based on the 18th Annual Graduate Student Research Poster Competition.',
      es: 'El Premio Estudiantil de Investigación Internacional reconoce la labor académica internacional de estudiantes de posgrado y se basa en la 18.ª Competencia Anual de Pósteres de Investigación de Estudiantes de Posgrado.',
    },
  },
];

export default awards;
