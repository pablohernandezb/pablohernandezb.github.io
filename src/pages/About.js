import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Markdown from 'markdown-to-jsx';

import Main from '../layouts/Main';
import ScrollToTopButton from '../components/Template/ScrollToTopButton';
import { useLanguage } from '../i18n/LanguageContext';

// The page body lives in one markdown file per language.
const sources = {
  en: () => import('../data/about.md'),
  es: () => import('../data/about.es.md'),
};

const content = {
  en: {
    title: 'About',
    description: 'Learn about Pablo Hernandez Borges',
    wordCount: '(in about {count} words)',
  },
  es: {
    title: 'Sobre mí',
    description: 'Conoce a Pablo Hernández Borges',
    wordCount: '(en unas {count} palabras)',
  },
};

const About = () => {
  const { lang, localize } = useLanguage();
  const c = localize(content);
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    let cancelled = false; // ignore a slow response for a language we left
    sources[lang]().then((res) => {
      fetch(res.default)
        .then((r) => r.text())
        .then((text) => {
          if (!cancelled) setMarkdown(text);
        });
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const count = markdown
    .split(/\s+/)
    .map((s) => s.replace(/\W/g, ''))
    .filter((s) => s.length).length;

  return (
    <Main title={c.title} description={c.description}>
      <article className="post markdown" id="about">
        <header>
          <div className="title">
            <h2>
              <Link to="/about">{c.title}</Link>
            </h2>
            <p>{c.wordCount.replace('{count}', count)}</p>
          </div>
        </header>
        <Markdown>{markdown}</Markdown>
        <ScrollToTopButton />
      </article>
    </Main>
  );
};

export default About;
