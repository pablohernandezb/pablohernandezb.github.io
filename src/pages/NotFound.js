import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

import Prose from '../components/Template/Prose';
import { useLanguage } from '../i18n/LanguageContext';

const content = {
  en: {
    title: '404 Not Found',
    description: 'The content you are looking for cannot be found.',
    heading: 'Page Not Found',
    body: 'Return [home](/).',
  },
  es: {
    title: '404 No encontrado',
    description: 'No se encontró el contenido que buscas.',
    heading: 'Página no encontrada',
    body: 'Volver al [inicio](/).',
  },
};

const PageNotFound = () => {
  const { localize } = useLanguage();
  const c = localize(content);

  return (
    <HelmetProvider>
      <div className="not-found">
        <Helmet title={c.title}>
          <meta name="description" content={c.description} />
        </Helmet>
        <h1>{c.heading}</h1>
        <Prose>{c.body}</Prose>
      </div>
    </HelmetProvider>
  );
};

export default PageNotFound;
