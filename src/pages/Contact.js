import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';
import ContactIcons from '../components/Contact/ContactIcons';
import Prose from '../components/Template/Prose';
import { useLanguage } from '../i18n/LanguageContext';

const content = {
  en: {
    title: 'Contact',
    description: 'Contact Pablo Hernandez Borges via email @ hi[at]pablohernandezb.dev',
    subtitle: 'Feel free to get in touch',
    body: "Let's connect on [LinkedIn](https://www.linkedin.com/in/pablohernandezb/), check some of my projects on [GitHub](https://github.com/pablohernandezb), or you can email me at [hi[at]pablohernandezb.dev](mailto:hi@pablohernandezb.dev)",
  },
  es: {
    title: 'Contacto',
    description: 'Contacta a Pablo Hernandez Borges por correo electrónico: hi[at]pablohernandezb.dev',
    subtitle: 'No dudes en escribirme',
    body: 'Conectemos en [LinkedIn](https://www.linkedin.com/in/pablohernandezb/), revisa algunos de mis proyectos en [GitHub](https://github.com/pablohernandezb) o escríbeme a [hi[at]pablohernandezb.dev](mailto:hi@pablohernandezb.dev)',
  },
};

const Contact = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <Main title={c.title} description={c.description}>
      <article className="post" id="contact">
        <header>
          <div className="title">
            <h2>
              <Link to="/contact">{c.title}</Link>
            </h2>
            <p>{c.subtitle}</p>
          </div>
        </header>
        <div className="email-at">
          <Prose>{c.body}</Prose>
        </div>
        <ContactIcons />
      </article>
    </Main>
  );
};

export default Contact;
