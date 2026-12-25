/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * Text fields may be a plain string (same in every language) or an
 * { en, es } pair. Titles of papers stay in their original language.
 *
 * @property {string} name - Name of the company
 * @property {string|undefined} summary - html/markdown summary of the position
 * @property {string[]} highlights - plain text highlights of the position (bulleted list)
 */
const research = [
  {
    name: { en: 'Publications', es: 'Publicaciones' },
    summary: {
      en: 'Research articles, edited volumes, articles and book reviews.',
      es: 'Artículos de investigación, volúmenes editados, artículos y reseñas de libros.',
    },
    highlights: [
      {
        en: 'Selçuk, O., & Hernández-Borges, P. (April 2025). One Step Forward, Two Steps Back: The Venezuelan Opposition under Maduro. In J. Polga-Hecimovich & R. Sanchez-Urribarri (Ed.), Authoritarian Consolidation in Times of Crisis: Venezuela under Nicolás Maduro. Routledge.',
        es: 'Selçuk, O., y Hernández-Borges, P. (abril de 2025). One Step Forward, Two Steps Back: The Venezuelan Opposition under Maduro. En J. Polga-Hecimovich y R. Sanchez-Urribarri (Eds.), Authoritarian Consolidation in Times of Crisis: Venezuela under Nicolás Maduro. Routledge.',
      },
    ],
  },
  {
    name: { en: 'Working Papers', es: 'Documentos de trabajo' },
    summary: {
      en: 'The current drafts from my research that I am working on, I already presented most of them at research conferences.',
      es: 'Borradores de investigación en los que estoy trabajando actualmente; la mayoría ya los he presentado en conferencias académicas.',
    },
    highlights: [
      'Authoritarian Electoral Engineering I: Small Polling Centers Creation in Venezuelan Presidential Elections (2013-2024).',
      'Authoritarian Electoral Engineering II: Transfer of voters and electoral participation in Venezuelan Sub-National Elections (2013-2024).',
      {
        en: 'Authoritarian or Democratic Innovations? A Reassessment of the Influence of Political Innovations in the Democratic Quality of Latin America. (with Henry Moncrieff)',
        es: 'Authoritarian or Democratic Innovations? A Reassessment of the Influence of Political Innovations in the Democratic Quality of Latin America. (con Henry Moncrieff)',
      },
      'The Crisis of Divided Government: The Effect of Democratic Backsliding on Legislative Oversight in Venezuela',
      'The Long Trace of Oil Money: A Social Network Analysis of Corruption during the Bolivarian Revolution in Venezuela',
      'The Long Search for a Safe Haven: A Cross-National Analysis of Peacefulness in Refugee-Receiving Countries',
      'Show Me the Carnet de la Patria!: A Quasi-Experiment on the Effect of Political Communications on Clientelistic Control Mechanisms in Venezuela',
    ],
  },
  {
    name: { en: 'Research Assistant Projects', es: 'Proyectos como asistente de investigación' },
    summary: {
      en: 'Served as research assistant under different PIs, mostly providing technical and methodological expertise.',
      es: 'Me desempeñé como asistente de investigación con distintos investigadores principales, aportando principalmente experiencia técnica y metodológica.',
    },
    highlights: {
      en: [
        'Candidate Appearance and Voter Evaluations. Lubbock, TX. January 2023 - May 2023. Design of portraits and flyers resembling candidate\'s advertisement for an experimental survey. Supervised by Dr. Steven Perry and Dr. Matt Lamb.',
        'Colombian Planning Secretariat Dataset. Lubbock, TX. January 2021 - July 2021. Data collection of Development Plans and Planning Directors of Colombia\'s Mayoralties from 2018 to 2021, compiled by Dr. Ricardo Bello-Gomez.',
      ],
      es: [
        'Candidate Appearance and Voter Evaluations. Lubbock, TX. Enero de 2023 - mayo de 2023. Diseño de retratos y volantes similares a la publicidad de una candidatura para una encuesta experimental. Bajo la supervisión de Steven Perry y Matt Lamb.',
        'Colombian Planning Secretariat Dataset. Lubbock, TX. Enero de 2021 - julio de 2021. Recolección de datos sobre los planes de desarrollo y las direcciones de planeación de las alcaldías de Colombia entre 2018 y 2021, compilados por Ricardo Bello-Gomez.',
      ],
    },
  },
  {
    name: { en: 'Conferences', es: 'Conferencias' },
    summary: {
      en: 'Attended local, regional, national, and international conferences where I presented original research, served as discussant for peers and undergraduate students.',
      es: 'Participé en conferencias locales, regionales, nacionales e internacionales, donde presenté investigaciones originales y fui comentarista de trabajos de colegas y de estudiantes de pregrado.',
    },
    highlights: {
      en: [
        'Annual MPSA Conference, Palmer House Hilton, Chicago, IL: (2019), (2021), (2022), (2023), and (2024).',
        'TX Comparative Politics Circle: UNT, Denton, TX (2024); TTU, Lubbock, TX (2023); UT, Austin, TX (2022); Rice and UH, Houston, TX (2020).',
        'SPSA Annual Conference: Hilton Riverside, New Orleans, LA (2024)',
        'LASA Congress (Online): 2025 (Forthcoming), (2024), (2023), and (2022)',
        'ISA Annual Convention: Gaylord Opryland Resort & Convention Center, Nashville, TN (2022)',
        'APSA Annual Meeting: Hilton Union Square, San Francisco, CA (2020)',
        'Atlanta Symposium on Political Science: Georgia State University, Atlanta, GA (2020)',
        'SeLAB Conference: University of Mississippi, Oxford, MS (2019)',
        'ECPR Standing Group on Latin American Politics: IE University, Segovia, Spain (2019)',
        'Annual Texas Tech Hispanic/Latinx Research and Creativity Symposium at TTU, Lubbock, TX: (2024), (2023), and (2020).',
        'Annual Graduate School Poster Competition at TTU, Lubbock, TX: (2022), (2021), (2020), and (2019).',
        'Arts and Humanities Graduate Student Research Conference at TTU, Lubbock, TX: (2021), (2020), and (2019)',
        'Cross-Disciplinary Doctoral Research Conference "United in Research" at TTU, Lubbock, TX (2021)',
      ],
      es: [
        'Conferencia Anual de la MPSA, Palmer House Hilton, Chicago, IL: (2019), (2021), (2022), (2023) y (2024).',
        'TX Comparative Politics Circle: UNT, Denton, TX (2024); TTU, Lubbock, TX (2023); UT, Austin, TX (2022); Rice y UH, Houston, TX (2020).',
        'Conferencia Anual de la SPSA: Hilton Riverside, Nueva Orleans, LA (2024)',
        'Congreso de LASA (en línea): 2025 (próximamente), (2024), (2023) y (2022)',
        'Convención Anual de la ISA: Gaylord Opryland Resort & Convention Center, Nashville, TN (2022)',
        'Reunión Anual de la APSA: Hilton Union Square, San Francisco, CA (2020)',
        'Atlanta Symposium on Political Science: Georgia State University, Atlanta, GA (2020)',
        'Conferencia SeLAB: University of Mississippi, Oxford, MS (2019)',
        'ECPR Standing Group on Latin American Politics: IE University, Segovia, España (2019)',
        'Simposio Anual de Investigación y Creatividad Hispana/Latinx de Texas Tech, TTU, Lubbock, TX: (2024), (2023) y (2020).',
        'Competencia Anual de Pósteres de la Escuela de Posgrado, TTU, Lubbock, TX: (2022), (2021), (2020) y (2019).',
        'Conferencia de Investigación de Estudiantes de Posgrado en Artes y Humanidades, TTU, Lubbock, TX: (2021), (2020) y (2019)',
        'Conferencia Interdisciplinaria de Investigación Doctoral "United in Research", TTU, Lubbock, TX (2021)',
      ],
    },
  },
];

export default research;
