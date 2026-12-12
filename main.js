
(() => {
  'use strict';

  // Mobile navigation
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Publications search
  const search = document.querySelector('#publication-search');
  const publicationItems = [...document.querySelectorAll('.publication-item')];
  const emptyMessage = document.querySelector('#publication-empty');

  if (search && publicationItems.length) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let shown = 0;

      publicationItems.forEach(item => {
        const text = `${item.textContent} ${item.dataset.search || ''}`.toLowerCase();
        const visible = text.includes(query);
        item.hidden = !visible;
        if (visible) shown++;
      });

      if (emptyMessage) emptyMessage.hidden = shown !== 0;
    });
  }

  // Save and restore preferences safely
  const readSetting = (key, fallback) => {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  };

  const saveSetting = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn(`Could not save ${key}.`, error);
    }
  };

  // =================================
  // LIGHT / DARK MODE
  // =================================

  const themeToggle = document.querySelector('#theme-toggle');

  function applyTheme(value, save = true) {
    const theme = value === 'dark' ? 'dark' : 'light';

    if (theme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }

    if (themeToggle) {
      themeToggle.textContent =
        theme === 'dark' ? '☀ Light' : '☾ Dark';

      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );

      themeToggle.setAttribute(
        'aria-pressed',
        String(theme === 'dark')
      );
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');

    if (metaTheme) {
      metaTheme.content =
        theme === 'dark' ? '#151421' : '#fff6ec';
    }

    if (save) saveSetting('academic-theme', theme);
  }

  applyTheme(readSetting('academic-theme', 'light'), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const darkNow =
        document.body.getAttribute('data-theme') === 'dark';

      applyTheme(darkNow ? 'light' : 'dark');
    });
  }

  // =================================
  // COLOR PALETTE
  // =================================

  const paletteTrigger = document.querySelector('#palette-trigger');
  const paletteMenu = document.querySelector('#palette-menu');
  const paletteLabel = document.querySelector('#active-palette-name');

  const paletteOptions = [
    ...document.querySelectorAll('[data-palette-choice]')
  ];

  const palettes = {
    violet: {
      name: 'Violet & Mist',
      colors: ['#9252F5', '#F3EEF9', '#171426', '#ED655B', '#F0B544']
    },

    inkberry: {
      name: 'Inkberry & Peach',
      colors: ['#211B31', '#F6B5A4', '#FFF6EC', '#DF5D4F', '#267C82']
    }
  };

  function applyPalette(value, save = true) {
    const name = Object.prototype.hasOwnProperty.call(palettes, value)
      ? value
      : 'inkberry';

    const palette = palettes[name];

    document.body.setAttribute('data-palette', name);

    if (paletteLabel) {
      paletteLabel.textContent = palette.name;
    }

    // Update the color circles in the palette button
    if (paletteTrigger) {
      paletteTrigger
        .querySelectorAll('.palette-swatches i')
        .forEach((dot, index) => {
          dot.style.backgroundColor = palette.colors[index];
        });
    }

    // Mark the selected palette
    paletteOptions.forEach(option => {
      const selected = option.dataset.paletteChoice === name;

      option.setAttribute('aria-pressed', String(selected));

      const check = option.querySelector('.palette-check');

      if (check) {
        check.textContent = selected ? '✓' : '';
      }
    });

    if (save) {
      saveSetting('academic-palette', name);
    }
  }

  // Restore previously selected palette
  applyPalette(readSetting('academic-palette', 'inkberry'), false);

  if (paletteTrigger && paletteMenu) {

    // Open / close palette menu
    paletteTrigger.addEventListener('click', event => {
      event.stopPropagation();

      const open = paletteMenu.hidden;
      paletteMenu.hidden = !open;

      paletteTrigger.setAttribute(
        'aria-expanded',
        String(open)
      );
    });

    // Choose a palette
    paletteOptions.forEach(option => {
      option.addEventListener('click', event => {
        event.stopPropagation();

        applyPalette(option.dataset.paletteChoice);

        paletteMenu.hidden = true;
        paletteTrigger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', event => {
      if (!event.target.closest('.palette-picker')) {
        paletteMenu.hidden = true;
        paletteTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Close with Escape
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        paletteMenu.hidden = true;
        paletteTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

})();
