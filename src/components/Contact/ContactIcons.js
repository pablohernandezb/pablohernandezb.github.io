import React from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import data from '../../data/contact';
import { useLanguage } from '../../i18n/LanguageContext';

const ContactIcons = () => {
  const { localize } = useLanguage();

  return (
    <ul className="icons">
      {localize(data).map((s) => (
        <li key={s.label}>
          <a href={s.link} aria-label={s.label}>
            {typeof s.icon === 'function' ? (
              React.createElement(s.icon, { className: 'icon' })
            ) : (
              <FontAwesomeIcon className="icon" icon={s.icon} transform="grow-3" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ContactIcons;
