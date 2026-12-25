import React from 'react';
import { Link } from 'react-router-dom';

import ContactIcons from '../Contact/ContactIcons';
import Prose from './Prose';
import { useLanguage } from '../../i18n/LanguageContext';

const { PUBLIC_URL } = process.env; // set automatically from package.json:homepage

// The blurb is markdown: [text](url) makes a link.
const content = {
  en: {
    role: 'Data Scientist & Researcher',
    blurb: `Hello! I craft AI and ML models that help people and organizations in understanding our world.

I am a Computer Engineer from [Universidad Simon Bolivar](http://www.usb.ve/), with a PhD in Political Science from [Texas Tech University](https://www.ttu.edu/).

I was an Instructor at the [Department of Political Science](https://www.depts.ttu.edu/politicalscience/) at TTU, currently serving as Visiting Professor at the [Department of Social Sciences](https://www.cs.usb.ve/) at USB.

I am skilled in a variety of analytical techniques, from classic statistics to modern AI and Machine Learning. I use Python and R with key libraries to build predictive models and extract insights from complex, unstructured data, including text and network analysis. My experience includes working in high-performance computing environments. I am passionate about solving challenging problems to help make impactful decisions.

My research focuses on authoritarianism, legislatures, democratic backsliding, and innovations in political regimes. I try to understand why and how autocrats and leaders employ tools in their arsenal to expand their power. This includes ways to innovate and subvert democratic innovations to increase their chances of survival.`,
    learnMore: 'Learn More',
    aboutMe: 'About Me',
  },
  es: {
    role: 'Ciencia de Datos e Investigación',
    blurb: `¡Hola! Desarrollo modelos de IA y aprendizaje automático que ayudan a personas y organizaciones a comprender nuestro mundo.

Me gradué de Ingeniería de la Computación en la [Universidad Simón Bolívar](http://www.usb.ve/) y obtuve un doctorado (PhD) en Ciencia Política en [Texas Tech University](https://www.ttu.edu/).

Impartí clases en el [Departamento de Ciencia Política](https://www.depts.ttu.edu/politicalscience/) de TTU y actualmente me desempeño como docente visitante en el [Departamento de Ciencias Sociales](https://www.cs.usb.ve/) de la USB.

Domino una variedad de técnicas analíticas, desde la estadística clásica hasta la IA y el aprendizaje automático modernos. Uso Python y R con sus principales bibliotecas para construir modelos predictivos y extraer hallazgos de datos complejos y no estructurados, incluidos el análisis de texto y de redes. Mi experiencia incluye el trabajo en entornos de computación de alto rendimiento. Me apasiona resolver problemas desafiantes para ayudar a tomar decisiones de impacto.

Mi investigación se centra en el autoritarismo, los poderes legislativos, el retroceso democrático y las innovaciones en los regímenes políticos. Busco entender por qué y cómo los autócratas y líderes emplean las herramientas de su arsenal para expandir su poder, incluidas las formas en que innovan y subvierten las innovaciones democráticas para aumentar sus probabilidades de supervivencia.`,
    learnMore: 'Conoce más',
    aboutMe: 'Sobre mí',
  },
};

const SideBar = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <section id="sidebar">
      <section id="intro">
        <Link to="/" className="logo">
          <img src={`${PUBLIC_URL}/images/profile.png`} alt="" />
        </Link>
        <header>
          <h2>Pablo Hernandez Borges</h2>
          <p>{c.role}</p>
          <p style={{ textTransform: 'lowercase' }}>
            <a href="mailto:hi@pablohernandezb.dev">hi@pablohernandezb.dev</a>
          </p>
        </header>
      </section>

      <section className="blurb">
        <Prose>{c.blurb}</Prose>
        <ul className="actions">
          <li>
            {!window.location.pathname.includes('/resume') ? (
              <Link to="/resume" className="button">
                {c.learnMore}
              </Link>
            ) : (
              <Link to="/about" className="button">
                {c.aboutMe}
              </Link>
            )}
          </li>
        </ul>
      </section>

      <section id="footer">
        <ContactIcons />
        <p className="copyright">
          &copy; Pablo Hernandez Borges <Link to="/">pablohernandezb.dev</Link>.
        </p>
      </section>
    </section>
  );
};

export default SideBar;
