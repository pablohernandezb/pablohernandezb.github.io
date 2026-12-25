import React, { Suspense, lazy, useState } from 'react';

import { Link } from 'react-router-dom';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import routes from '../../data/routes';
import { useLanguage } from '../../i18n/LanguageContext';

const Menu = lazy(() => import('react-burger-menu/lib/menus/slide'));

const Hamburger = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="hamburger-container">
      <nav className="main" id="hambuger-nav">
        <ul>
          {open ? (
            <li className="menu close-menu">
              <div onClick={() => setOpen(!open)} className="menu-hover">
                &#10005;
              </div>
            </li>
          ) : (
            <li className="menu open-menu">
              <div onClick={() => setOpen(!open)} className="menu-hover">
                &#9776;
              </div>
            </li>
          )}
        </ul>
      </nav>
      <Suspense fallback={<></>}>
        <Menu right isOpen={open}>
          <ul className="hamburger-ul">
            {routes.map((l) => (
              <li key={l.key}>
                <Link to={l.path} onClick={() => setOpen(!open)}>
                  <h3 className={l.index && 'index-li'}>{t(`nav.${l.key}`)}</h3>
                </Link>
              </li>
            ))}
            {/* Shown on phones only; the header has no room for them there. */}
            <li className="hamburger-preferences">
              <LanguageToggle />
              <ThemeToggle />
            </li>
          </ul>
        </Menu>
      </Suspense>
    </div>
  );
};

export default Hamburger;
