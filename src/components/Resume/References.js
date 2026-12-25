import React from 'react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext';

const References = () => {
  const { t } = useLanguage();

  return (
    <div className="references">
      <div className="link-to" id="references" />
      <div className="title">
        <Link to="/contact">
          <h3>{t('resume.headings.references')}</h3>
        </Link>
      </div>
    </div>
  );
};

export default References;
