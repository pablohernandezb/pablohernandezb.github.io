/* eslint-disable  import/no-unresolved */
import React from 'react';
import { Link } from 'react-router-dom';
import { SlideshowLightbox } from 'lightbox.js-react';

import Main from '../layouts/Main';
import Prose from '../components/Template/Prose';
import ScrollToTopButton from '../components/Template/ScrollToTopButton';
import { useLanguage } from '../i18n/LanguageContext';

const EMAIL = '[hi[at]pablohernandezb.dev](mailto:hi@pablohernandezb.dev)';
const LATIN_MODERN = 'https://www.gust.org.pl/projects/e-foundry/latin-modern';

// Page copy is markdown: [text](url) makes a link.
const content = {
  en: {
    title: 'Posters',
    description: "Learn about Pablo Hernandez Borges's posters.",
    subtitle: 'Visualizing research, where data meets design',
    stage: {
      heading: 'Setting the Stage',
      body: 'Research isn\'t just about data; for me, it\'s also about communication, networking, and art. Through these posters, I not only showcase my research findings but also my commitment to transmitting knowledge in a clear, creative, and engaging manner to a wide range of audiences. I emphasize visual simplicity to make complex information accessible, as I aim to craft an "elevator pitch" that connects with a diverse public and hopefully sparks discussion. Below, you will find a selection of my posters from my graduate student years, demonstrating my progression in both research complexity and design.',
    },
    early: {
      heading: 'The Early Years (2019-2020)',
      body: `These posters were made using [LaTeX](https://www.latex-project.org/), you can find dozens of templates on [Overleaf](https://www.overleaf.com/). If you feel intimidated by LaTeX, you can also use Microsoft PowerPoint, Google Slides or Keynote. If you are taking this route, I suggest using the [Latin Modern font](${LATIN_MODERN}) to make it look like LaTeX.`,
    },
    better: {
      heading: 'The Better Years (2021-2024)',
      body: 'During my third year as a doctoral student, I searched the web for inspiration for poster designs. I discovered the [Better Poster Design](https://osf.io/ef53g/) framework, which offered improvements in two key areas: design and simplicity. This framework helped me create more engaging posters that captivated audiences and allowed me to be more concise during my presentations.',
    },
    reflection: {
      heading: 'Reflection & Impact',
      body: 'I discovered a new passion in crafting posters. I even served as discussant for poster sessions at research conferences. But more importantly, I trained graduate and undergraduate students in the Better Poster philosophy which resulted in award-winning presentations. This journey also allowed me to hone valuable soft skills:',
      points: [
        'Creating these posters refined my ability to communicate complex research with a diverse set of methods in an effective manner, both visually and verbally.',
        'Working with my co-authors and my dissertation advisor on some of these projects strengthened my collaboration and teamwork skills.',
        'Each poster presented unique challenges, due to the research methodology employed, requiring creative problem-solving and attention to detail.',
        'Presenting at diverse conferences taught me to adapt my communication style to different audiences, from peers within political science to general public and practitioners.',
      ],
    },
    closing: {
      heading: 'Continue the Story',
      body: `If you got here and are interested in discussing my research or need poster design advice, please feel free to email me at ${EMAIL}.`,
    },
  },
  es: {
    title: 'Pósteres',
    description: 'Conoce los pósteres de Pablo Hernandez Borges.',
    subtitle: 'Visualizando la investigación: donde los datos se encuentran con el diseño',
    stage: {
      heading: 'Preparando el escenario',
      body: 'La investigación no se trata solo de datos; para mí, también es comunicación, construcción de redes y arte. Con estos pósteres no solo presento los hallazgos de mi investigación, sino también mi compromiso con transmitir el conocimiento de forma clara, creativa y atractiva a públicos muy diversos. Priorizo la simplicidad visual para hacer accesible la información compleja, ya que busco construir un "discurso de ascensor" (elevator pitch) que conecte con un público diverso y, ojalá, genere discusión. A continuación encontrarás una selección de los pósteres de mis años como estudiante de posgrado, que muestran mi progresión tanto en la complejidad de la investigación como en el diseño.',
    },
    early: {
      heading: 'Los primeros años (2019-2020)',
      body: `Estos pósteres los hice con [LaTeX](https://www.latex-project.org/); puedes encontrar decenas de plantillas en [Overleaf](https://www.overleaf.com/). Si LaTeX te intimida, también puedes usar Microsoft PowerPoint, Google Slides o Keynote. Si tomas ese camino, te sugiero usar la [fuente Latin Modern](${LATIN_MODERN}) para que luzca como LaTeX.`,
    },
    better: {
      heading: 'Los mejores años (2021-2024)',
      body: 'Durante mi tercer año como estudiante de doctorado busqué en la web inspiración para el diseño de pósteres. Descubrí el marco [Better Poster Design](https://osf.io/ef53g/), que ofrecía mejoras en dos áreas clave: diseño y simplicidad. Este marco me ayudó a crear pósteres más atractivos que cautivaron al público y me permitieron comunicar con más concisión durante mis presentaciones.',
    },
    reflection: {
      heading: 'Reflexión e impacto',
      body: 'Descubrí una nueva pasión en la elaboración de pósteres. Incluso fui comentarista en sesiones de pósteres de conferencias académicas. Pero, más importante aún, formé a estudiantes de pregrado y posgrado en la filosofía Better Poster, lo que resultó en presentaciones premiadas. Este camino también me permitió perfeccionar valiosas habilidades blandas:',
      points: [
        'Crear estos pósteres refinó mi capacidad para comunicar de manera efectiva, tanto visual como verbalmente, investigaciones complejas que emplean métodos diversos.',
        'Colaborar con coautores y con quien dirigió mi tesis en algunos de estos proyectos fortaleció mis habilidades de colaboración y trabajo en equipo.',
        'Cada póster presentó desafíos únicos según la metodología de investigación empleada, lo que exigió creatividad para resolver problemas y atención al detalle.',
        'Presentar en conferencias diversas me enseñó a adaptar mi estilo de comunicación a distintas audiencias, desde colegas de la ciencia política hasta el público general y profesionales del área.',
      ],
    },
    closing: {
      heading: 'La historia continúa',
      body: `Si llegaste hasta aquí y te interesa conversar sobre mi investigación o necesitas consejos para diseñar pósteres, no dudes en escribirme a ${EMAIL}.`,
    },
  },
};

const Posters = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <Main title={c.title} description={c.description}>
      <article className="post" id="posters">
        <header>
          <div className="title">
            <h2>
              <Link to="/posters">{c.title}</Link>
            </h2>
            <p>{c.subtitle}</p>
          </div>
        </header>
        <h3>{c.stage.heading}</h3>
        <Prose>{c.stage.body}</Prose>
        <h3>{c.early.heading}</h3>
        <Prose>{c.early.body}</Prose>
        <p>
          <SlideshowLightbox className="images" showThumbnails theme="lightbox">
            <img alt="" src="/images/posters/poster_18th_ttu_PCHB.png" />
            <img alt="" src="/images/posters/poster_SeLAB_2019_PCHB.png" />
            <img alt="" src="/images/posters/poster_TX_Circle_2020_PCHB.png" />
            <img alt="" src="/images/posters/poster_19th_ttu_PCHB.png" />
          </SlideshowLightbox>
        </p>
        <h3>{c.better.heading}</h3>
        <Prose>{c.better.body}</Prose>
        <p>
          <SlideshowLightbox className="images" showThumbnails theme="lightbox">
            <img alt="" src="/images/posters/poster_20th_ttu_PCHB.png" />
            <img alt="" src="/images/posters/poster_21st_ttu_PCHB.png" />
            <img alt="" src="/images/posters/poster_TX_Circle_2023_PCHB.png" />
            <img alt="" src="/images/posters/poster_TX_Circle_2024_PCHB.png" />
          </SlideshowLightbox>
        </p>
        <h3>{c.reflection.heading}</h3>
        <p>
          <Prose inline>{c.reflection.body}</Prose>
          <ul className="points">
            {c.reflection.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </p>
        <h3>{c.closing.heading}</h3>
        <Prose>{c.closing.body}</Prose>
        <ScrollToTopButton />
      </article>
    </Main>
  );
};

export default Posters;
