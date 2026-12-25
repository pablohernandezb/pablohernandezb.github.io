import React from 'react';

import { LANGUAGES, useLanguage } from '../../i18n/LanguageContext';

// Each language is named in itself, so it is recognizable whatever the
// current language is.
const NAMES = {
  en: 'English',
  es: 'Español',
};

const LanguageToggle = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="language-toggle" role="group" aria-label={t('preferences.language')}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={code === lang ? 'active' : undefined}
          aria-pressed={code === lang}
          aria-label={NAMES[code]}
          title={NAMES[code]}
          onClick={() => setLang(code)}
        >
          <span className="language-code">{code}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
