import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';
import ScrollToTopButton from '../components/Template/ScrollToTopButton';

import Education from '../components/Resume/Education';
import Experience from '../components/Resume/Experience';
import Skills from '../components/Resume/Skills';
import Courses from '../components/Resume/Courses';
import Awards from '../components/Resume/Awards';
import Workshops from '../components/Resume/Workshops';
import Research from '../components/Resume/Research';
import References from '../components/Resume/References';

import research from '../data/resume/research';
import workshops from '../data/resume/workshops';
import awards from '../data/resume/awards';
import courses from '../data/resume/courses';
import degrees from '../data/resume/degrees';
import work from '../data/resume/work';
import { skills, categories } from '../data/resume/skills';
import { useLanguage } from '../i18n/LanguageContext';

// NOTE: sections are displayed in order defined. Each id is also the anchor
// (#education) and the key of its label in `resume.nav` in src/i18n/ui.js.
const sections = [
  { id: 'education', Section: Education, props: { data: degrees } },
  { id: 'experience', Section: Experience, props: { data: work } },
  { id: 'skills', Section: Skills, props: { skills, categories } },
  { id: 'research', Section: Research, props: { data: research } },
  { id: 'workshops', Section: Workshops, props: { data: workshops } },
  { id: 'courses', Section: Courses, props: { data: courses } },
  { id: 'awards', Section: Awards, props: { data: awards } },
  { id: 'references', Section: References, props: {} },
];

const content = {
  en: {
    title: 'Resume',
    description: "Pablo Hernandez Borges's Resume.",
    // PDF version linked at the top of the page, one per language.
    pdf: 'https://drive.google.com/file/d/1fQHxyMC1WmspA0LpxFtkqrmwq_Znhx_U/view?usp=sharing',
    pdfName: 'Resume - Pablo Hernandez Borges.pdf',
  },
  es: {
    title: 'Currículum',
    description: 'Currículum de Pablo Hernández Borges.',
    pdf: 'https://drive.google.com/file/d/181qATgO0OVG_i1cyMpwyDdbqqLWr2_c9/view?usp=sharing',
    pdfName: 'Currículum - Pablo Hernández Borges.pdf',
  },
};

const Resume = () => {
  const { t, localize } = useLanguage();
  const c = localize(content);

  return (
    <Main title={c.title} description={c.description}>
      <article className="post" id="resume">
        <header>
          <div className="title">
            <h2>
              <Link to="resume">{c.title}</Link>
            </h2>
            <p>
              <a href={c.pdf} download={c.pdfName}>{t('resume.download')}</a>
            </p>
            <div className="link-container">
              {sections.map(({ id }) => (
                <h4 key={id}>
                  <a href={`#${id}`}>{t(`resume.nav.${id}`)}</a>
                </h4>
              ))}
            </div>
          </div>
        </header>
        {sections.map(({ id, Section, props }) => (
          <Section key={id} {...localize(props)} />
        ))}
        <ScrollToTopButton />
      </article>
    </Main>
  );
};

export default Resume;
