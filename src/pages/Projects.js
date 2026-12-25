import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';
import ScrollToTopButton from '../components/Template/ScrollToTopButton';

import Cell from '../components/Projects/Cell';
import data from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';

const content = {
  en: {
    title: 'Projects',
    description: "Learn about Pablo Hernandez Borges's projects.",
    subtitle: "A selection of projects that I'm not too ashamed of",
  },
  es: {
    title: 'Proyectos',
    description: 'Conoce los proyectos de Pablo Hernandez Borges.',
    subtitle: 'Una selección de proyectos de los que no me avergüenzo demasiado',
  },
};

const Projects = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <Main title={c.title} description={c.description}>
      <article className="post" id="projects">
        <header>
          <div className="title">
            <h2>
              <Link to="/projects">{c.title}</Link>
            </h2>
            <p>{c.subtitle}</p>
          </div>
        </header>
        {localize(data).map((project) => (
          <Cell data={project} key={project.link} />
        ))}
        <ScrollToTopButton />
      </article>
    </Main>
  );
};

export default Projects;
