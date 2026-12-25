/**
 * @jest-environment jsdom
 */

import '@testing-library/jest-dom';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from '../App';
import { applyLanguageFromPath, localize } from '../i18n/LanguageContext';

describe('localize', () => {
  it('picks the requested language at any depth', () => {
    const data = {
      url: 'https://example.com',
      title: { en: 'Projects', es: 'Proyectos' },
      items: [{ en: 'One', es: 'Uno' }, 'Shared'],
      nested: { en: { label: 'Hi' }, es: { label: 'Hola' } },
    };
    expect(localize(data, 'es')).toEqual({
      url: 'https://example.com',
      title: 'Proyectos',
      items: ['Uno', 'Shared'],
      nested: { label: 'Hola' },
    });
  });

  it('falls back to English when a translation is missing', () => {
    expect(localize({ en: 'Only English' }, 'es')).toBe('Only English');
  });

  it('leaves objects that are not translations alone', () => {
    const icon = { prefix: 'fab', iconName: 'github' };
    expect(localize({ icon }, 'es')).toEqual({ icon });
  });
});

describe('applyLanguageFromPath', () => {
  afterEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('takes the language from the link and drops the prefix', () => {
    window.history.replaceState(null, '', '/es/resume?x=1#top');
    expect(applyLanguageFromPath()).toBe('es');
    expect(window.location.pathname).toBe('/resume');
    expect(window.location.search).toBe('?x=1');
    expect(window.location.hash).toBe('#top');
    expect(window.localStorage.getItem('language')).toBe('es');
  });

  it('turns a bare language link into the home page', () => {
    window.history.replaceState(null, '', '/en/');
    expect(applyLanguageFromPath()).toBe('en');
    expect(window.location.pathname).toBe('/');
    expect(window.localStorage.getItem('language')).toBe('en');
  });

  it('ignores paths that only start with the same letters', () => {
    window.history.replaceState(null, '', '/essays');
    expect(applyLanguageFromPath()).toBeNull();
    expect(window.location.pathname).toBe('/essays');
    expect(window.localStorage.getItem('language')).toBeNull();
  });
});

describe('language and theme preferences', () => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
  }));
  window.scrollTo = jest.fn();

  let container;
  let root;

  const renderApp = async () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    await act(async () => {
      root = ReactDOM.createRoot(container);
      root.render(<App />);
    });
  };

  const navLabels = () => [...document.querySelectorAll('#header .links a')]
    .map((a) => a.textContent);

  const click = async (element) => {
    await act(async () => {
      element.click();
    });
  };

  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  afterEach(() => {
    act(() => root.unmount());
    document.body.removeChild(container);
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.setAttribute('lang', 'en');
    jest.restoreAllMocks();
  });

  it('switches the interface to Spanish and remembers the choice', async () => {
    await renderApp();
    expect(navLabels()[0]).toBe('About');
    expect(document.querySelector('#sidebar h2')).toHaveTextContent('Pablo Hernandez Borges');

    await click(document.querySelector('.language-toggle button[lang="es"]'));

    expect(navLabels()).toEqual([
      'Sobre mí', 'Currículum', 'Proyectos', 'Pósteres', 'Mapas', 'Contacto',
    ]);
    expect(document.documentElement.getAttribute('lang')).toBe('es');
    expect(window.localStorage.getItem('language')).toBe('es');
    expect(document.querySelector('.language-toggle button[lang="es"]'))
      .toHaveAttribute('aria-pressed', 'true');

    // The name is written with its accent in Spanish.
    expect(document.querySelector('#sidebar h2')).toHaveTextContent('Pablo Hernández Borges');

    // Page content and titles follow the language too.
    await click(document.querySelector('#header .links a[href="/resume"]'));
    expect(document.title).toBe('Currículum | Pablo Hernández Borges');
    expect(document.querySelector('.education h3')).toHaveTextContent('Educación');
  });

  it('links the resume PDF in the current language', async () => {
    window.history.pushState({}, '', '/resume');
    await renderApp();
    const pdfLink = () => document.querySelector('#resume header a[href*="drive.google.com"]');
    expect(pdfLink()).toHaveTextContent('Download PDF version');
    expect(pdfLink().href).toContain('1fQHxyMC1WmspA0LpxFtkqrmwq_Znhx_U');

    await click(document.querySelector('.language-toggle button[lang="es"]'));
    expect(pdfLink()).toHaveTextContent('Descargar versión en PDF');
    expect(pdfLink().href).toContain('181qATgO0OVG_i1cyMpwyDdbqqLWr2_c9');
  });

  it('starts in the saved language', async () => {
    window.localStorage.setItem('language', 'es');
    await renderApp();
    expect(navLabels()[0]).toBe('Sobre mí');
  });

  it('starts in Spanish for Spanish-speaking browsers', async () => {
    jest.spyOn(navigator, 'languages', 'get').mockReturnValue(['es-VE', 'en']);
    await renderApp();
    expect(navLabels()[0]).toBe('Sobre mí');
  });

  it('toggles dark mode and remembers the choice', async () => {
    await renderApp();
    const html = document.documentElement;
    expect(html).toHaveAttribute('data-theme', 'light');

    const toggle = document.querySelector('.theme-toggle');
    expect(toggle).toHaveAttribute('aria-label', 'Switch to dark theme');

    await click(toggle);
    expect(html).toHaveAttribute('data-theme', 'dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');
    expect(toggle).toHaveAttribute('aria-label', 'Switch to light theme');

    await click(toggle);
    expect(html).toHaveAttribute('data-theme', 'light');
    expect(window.localStorage.getItem('theme')).toBe('light');
  });

  it('follows the system preference when nothing is saved', async () => {
    jest.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));
    await renderApp();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
