/**
 * @jest-environment jsdom
 */

import '@testing-library/jest-dom';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from '../App';
import { localize } from '../i18n/LanguageContext';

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

    await click(document.querySelector('.language-toggle button[lang="es"]'));

    expect(navLabels()).toEqual([
      'Sobre mí', 'Currículum', 'Proyectos', 'Pósteres', 'Mapas', 'Contacto',
    ]);
    expect(document.documentElement.getAttribute('lang')).toBe('es');
    expect(window.localStorage.getItem('language')).toBe('es');
    expect(document.querySelector('.language-toggle button[lang="es"]'))
      .toHaveAttribute('aria-pressed', 'true');

    // Page content and titles follow the language too.
    await click(document.querySelector('#header .links a[href="/resume"]'));
    expect(document.title).toContain('Currículum |');
    expect(document.querySelector('.education h3')).toHaveTextContent('Educación');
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
