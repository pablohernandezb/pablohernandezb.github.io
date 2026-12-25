import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import 'dayjs/locale/es';

import ui from './ui';

export const LANGUAGES = ['en', 'es'];
export const DEFAULT_LANGUAGE = 'en';
const STORAGE_KEY = 'language';

const isLanguage = (value) => LANGUAGES.includes(value);

const readStoredLanguage = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch (e) {
    return null; // Storage can be unavailable (e.g. blocked cookies).
  }
};

/**
 * Language links: /es, /es/resume, /en/... open the site in that language, so
 * you can share a link for a specific audience (each has its own link preview,
 * see scripts/build-language-pages.js). Call once before React renders: it
 * saves the language as the visitor's choice and removes the prefix from the
 * URL, so the router and internal links work unchanged. Returns the language,
 * or null when the URL has no language prefix.
 */
export const applyLanguageFromPath = () => {
  const { pathname, search, hash } = window.location;
  const match = pathname.match(new RegExp(`^/(${LANGUAGES.join('|')})(?=/|$)`));
  if (!match) return null;

  const lang = match[1];
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    // Storage unavailable: the site falls back to the browser language.
  }
  const rest = pathname.slice(match[0].length) || '/';
  window.history.replaceState(window.history.state, '', `${rest}${search}${hash}`);
  return lang;
};

// First supported language in the visitor's browser preferences.
const detectBrowserLanguage = () => {
  const preferred = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  const match = preferred
    .map((tag) => (tag || '').slice(0, 2).toLowerCase())
    .find(isLanguage);
  return match || DEFAULT_LANGUAGE;
};

const isPlainObject = (value) => value !== null
  && typeof value === 'object'
  && Object.getPrototypeOf(value) === Object.prototype;

// A translation is an object whose keys are all language codes, such as
// { en: 'Visiting Professor', es: 'Docente visitante' }.
const isTranslation = (value) => isPlainObject(value)
  && Object.prototype.hasOwnProperty.call(value, DEFAULT_LANGUAGE)
  && Object.keys(value).every(isLanguage);

/**
 * Returns a copy of `value` where every { en, es } pair is replaced by its
 * entry for `lang` (falling back to English). Works at any depth, so both
 * { en: {...whole page...}, es: {...} } and { title: { en, es } } shapes work.
 */
export const localize = (value, lang) => {
  if (Array.isArray(value)) return value.map((item) => localize(item, lang));
  if (isTranslation(value)) {
    const picked = value[lang] !== undefined ? value[lang] : value[DEFAULT_LANGUAGE];
    return localize(picked, lang);
  }
  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, localize(item, lang)]),
    );
  }
  return value;
};

const lookup = (source, path) => path
  .split('.')
  .reduce((node, key) => (node == null ? undefined : node[key]), source);

// Looks up a UI string by dotted path, e.g. t('nav.about'). Falls back to
// English, then to the path itself. `{name}` placeholders are filled from vars.
const translate = (lang, path, vars) => {
  let text = lookup(ui[lang], path);
  if (text === undefined) text = lookup(ui[DEFAULT_LANGUAGE], path);
  if (text === undefined) return path;
  if (vars && typeof text === 'string') {
    return text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? vars[key] : match));
  }
  return text;
};

// Formats a date with a format from ui.js (`dates.<formatKey>`), capitalized.
const formatDate = (lang, date, formatKey) => {
  const text = dayjs(date).locale(lang).format(translate(lang, `dates.${formatKey}`));
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => readStoredLanguage() || detectBrowserLanguage());

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Only an explicit choice is remembered; otherwise the browser language wins.
  const setLang = useCallback((next) => {
    if (!isLanguage(next)) return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Storage unavailable: the choice lasts until the page is reloaded.
    }
  }, []);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: (path, vars) => translate(lang, path, vars),
    localize: (content) => localize(content, lang),
    formatDate: (date, formatKey) => formatDate(lang, date, formatKey),
  }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

LanguageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside a LanguageProvider');
  return context;
};
