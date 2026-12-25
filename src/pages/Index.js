import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';
import Prose from '../components/Template/Prose';
import { useLanguage } from '../i18n/LanguageContext';

const content = {
  en: {
    description: "Pablo Hernandez Borges's personal website. Data Scientist | Researcher | AI Engineer",
    greeting: 'print("Welcome to my site!")',
    subtitle: 'AI Engineering | Large-Scale Data Engineering & Causal Analytics',
    body: 'Please feel free to read more [about me](/about), or you can check out my [resume](/resume), [projects](/projects), [posters](/posters), [maps](/maps), or [contact](/contact) me.',
  },
  es: {
    description: 'Sitio web personal de Pablo Hernandez Borges. Ciencia de datos | Investigación | Ingeniería de IA',
    greeting: 'print("¡Te doy la bienvenida a mi sitio!")',
    subtitle: 'Ingeniería de IA | Ingeniería de datos a gran escala y análisis causal',
    body: 'Te invito a leer más [sobre mí](/about), o puedes revisar mi [currículum](/resume), mis [proyectos](/projects), [pósteres](/posters) y [mapas](/maps), o [contactarme](/contact).',
  },
};

const Index = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <Main description={c.description}>
      <article className="post" id="index">
        <header>
          <div className="title">
            <h2 style={{ textTransform: 'none' }}>
              <Link to="/">{c.greeting}</Link>
            </h2>
            <p>{c.subtitle}</p>
          </div>
        </header>
        <Prose>{c.body}</Prose>
      </article>
    </Main>
  );
};

export default Index;
