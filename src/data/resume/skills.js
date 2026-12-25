// Titles may be an { en, es } pair. Category names are ids: their labels are
// translated in `resume.skillCategories` in src/i18n/ui.js.
const skills = [
  {
    title: 'JavaScript',
    competency: 1,
    category: ['Web Development', 'Languages'],
  },
  {
    title: 'React.js',
    competency: 1,
    category: ['Web Development', 'Frameworks'],
  },
  {
    title: 'Node.js',
    competency: 1,
    category: ['Web Development', 'Frameworks'],
  },
  {
    title: 'Java',
    competency: 1,
    category: ['Web Development', 'Languages'],
  },
  {
    title: 'R',
    competency: 1,
    category: ['Languages'],
  },
  {
    title: 'Bash/Shellscript',
    competency: 1,
    category: ['Tools', 'Languages'],
  },
  {
    title: 'C/C++/C#',
    competency: 1,
    category: ['Languages'],
  },
  {
    title: 'HTML + SCSS/CSS',
    competency: 1,
    category: ['Web Development', 'Languages'],
  },
  {
    title: 'PHP/Perl',
    competency: 1,
    category: ['Web Development', 'Languages'],
  },
  {
    title: 'GLM',
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Mixed-Effects Models', es: 'Modelos de efectos mixtos' },
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Synthetic Control Methods', es: 'Métodos de control sintético' },
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Time Series Analysis', es: 'Análisis de series de tiempo' },
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Text Analysis', es: 'Análisis de texto' },
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Data Mining', es: 'Minería de datos' },
    competency: 1,
    category: ['Data Science'],
  },
  {
    title: 'Stata',
    competency: 1,
    category: ['Statistics', 'Tools'],
  },
  {
    title: { en: 'Data Analysis', es: 'Análisis de datos' },
    competency: 1,
    category: ['Statistics', 'Research'],
  },
  {
    title: { en: 'Experimental Design', es: 'Diseño experimental' },
    competency: 1,
    category: ['Statistics', 'Research'],
  },
  {
    title: { en: 'Linear and Nonlinear Regression Analysis', es: 'Análisis de regresión lineal y no lineal' },
    competency: 1,
    category: ['Statistics', 'Research'],
  },
  {
    title: 'Git/GitHub',
    competency: 1,
    category: ['Tools'],
  },
  {
    title: 'Jupyter',
    competency: 1,
    category: ['Data Science', 'Research'],
  },
  {
    title: 'Python',
    competency: 1,
    category: ['Languages'],
  },
  {
    title: 'Ruby/Ruby on Rails',
    competency: 1,
    category: ['Languages'],
  },
  {
    title: 'MATLAB',
    competency: 1,
    category: ['Languages'],
  },
  {
    title: { en: 'Data Visualization', es: 'Visualización de datos' },
    competency: 1,
    category: ['Data Science', 'Research'],
  },
  {
    title: 'Tableau',
    competency: 1,
    category: ['Data Science', 'Tools'],
  },
  {
    title: { en: 'Causal Inference', es: 'Inferencia causal' },
    competency: 1,
    category: ['Statistics', 'Research'],
  },
  {
    title: { en: 'Network Analysis', es: 'Análisis de redes' },
    competency: 1,
    category: ['Statistics', 'Research', 'Tools'],
  },
  {
    title: { en: 'Survey Design and Analysis', es: 'Diseño y análisis de encuestas' },
    competency: 1,
    category: ['Statistics', 'Research', 'Tools'],
  },
  {
    title: 'Slurm',
    competency: 1,
    category: ['Frameworks', 'Research', 'Tools'],
  },
  {
    title: 'ArcGIS',
    competency: 1,
    category: ['Frameworks', 'Research', 'Tools'],
  },
  {
    title: 'Google Earth Engine',
    competency: 1,
    category: ['Research', 'Tools'],
  },
  {
    title: 'Fedora/CentOS/Red Hat Enterprise Linux',
    competency: 1,
    category: ['Tools'],
  },
  {
    title: 'Microsoft Excel',
    competency: 1,
    category: ['Tools'],
  },
  {
    title: 'GIMP/Inkscape',
    competency: 1,
    category: ['Tools'],
  },
  {
    title: { en: 'Spanish', es: 'Español' },
    competency: 1,
    category: ['World Languages'],
  },
  {
    title: { en: 'English', es: 'Inglés' },
    competency: 1,
    category: ['World Languages'],
  },
  {
    title: { en: 'Portuguese', es: 'Portugués' },
    competency: 1,
    category: ['World Languages'],
  },
  {
    title: { en: 'Assertive Communication', es: 'Comunicación asertiva' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Mentorship & Knowledge Sharing', es: 'Mentoría y transferencia de conocimiento' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Interdisciplinary Collaboration', es: 'Colaboración interdisciplinaria' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Cross-Functional Teamwork', es: 'Trabajo en equipos multifuncionales' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Problem-Solving', es: 'Resolución de problemas' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Adaptability', es: 'Adaptabilidad' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Resourcefulness', es: 'Ingenio' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Critical Thinking', es: 'Pensamiento crítico' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Continuous Learning', es: 'Aprendizaje continuo' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: { en: 'Industry Awareness', es: 'Conocimiento de la industria' },
    competency: 1,
    category: ['Core Competencies'],
  },
  {
    title: 'Pandas',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: 'Scikit-learn',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: 'Numpy',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: 'Matplotlib',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: 'NLTK',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: 'Textstat',
    competency: 1,
    category: ['AI/ML'],
  },
  {
    title: { en: 'Large Language Models', es: 'Modelos de lenguaje de gran escala (LLM)' },
    competency: 1,
    category: ['AI/ML', 'Data Science ', 'Research'],
  },
  {
    title: 'TensorFlow',
    competency: 1,
    category: ['AI/ML', 'Data Science '],
  },
].map((skill) => ({ ...skill, category: skill.category.sort() }));

// this is a list of colors that I like. The length should be === to the
// number of categories. Re-arrange this list until you find a pattern you like.
const colors = [
  '#FF4500',
  '#6968b3',
  '#37b1f5',
  '#40494e',
  '#515dd4',
  '#e47272',
  '#cc7b94',
  '#3896e2',
  '#c3423f',
  '#319e6a',
];

const categories = [...new Set(skills.flatMap(({ category }) => category))]
  .sort()
  .map((category, index) => ({
    name: category,
    color: colors[index],
  }));

export { categories, skills };
