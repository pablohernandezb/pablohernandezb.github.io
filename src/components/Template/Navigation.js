import React from 'react';
import { Link } from 'react-router-dom';

import Hamburger from './Hamburger';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import routes from '../../data/routes';
import { useLanguage } from '../../i18n/LanguageContext';

// Websites Navbar, displays routes defined in 'src/data/routes'
const Navigation = () => {
  const { t } = useLanguage();

  return (
    <header id="header">
      <h1 className="index-link">
        {routes
          .filter((l) => l.index)
          .map((l) => (
            <Link key={l.key} to={l.path}>
              {t(`nav.${l.key}`)}
            </Link>
          ))}
      </h1>
      <nav className="links">
        <ul>
          {routes
            .filter((l) => !l.index)
            .map((l) => (
              <li key={l.key}>
                <Link to={l.path}>{t(`nav.${l.key}`)}</Link>
              </li>
            ))}
        </ul>
      </nav>
      <div className="preferences">
        <LanguageToggle />
        <ThemeToggle />
      </div>
      <Hamburger />
    </header>
  );
};

export default Navigation;
