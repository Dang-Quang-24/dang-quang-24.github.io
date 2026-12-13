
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

 // =================================
// SHOW MORE: PREPRINTS, PUBLICATIONS,
// AND TEACHING
// =================================

function setupExpandableList({
  listElement,
  itemSelector,
  label,
  searchInput = null,
  emptyMessage = null,
  buttonParent = listElement
}) {
  if (!listElement || !buttonParent) return;

  const items = [...listElement.querySelectorAll(itemSelector)];
  if (!items.length) return;

  let expanded = false;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'show-more-toggle';

  button.addEventListener('click', () => {
    expanded = !expanded;
    render();
  });

  buttonParent.appendChild(button);

  function render() {
    const query = searchInput
      ? searchInput.value.trim().toLowerCase()
      : '';

    const matchedItems = items.filter(item => {
      const text = (
        item.textContent + ' ' + (item.dataset.search || '')
      ).toLowerCase();

      return text.includes(query);
    });

    let visibleIndex = 0;

    items.forEach(item => {
      const matched = matchedItems.includes(item);

      if (!matched) {
        item.hidden = true;
        return;
      }

      item.hidden = !expanded && visibleIndex >= 5;
      visibleIndex++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = matchedItems.length !== 0;
    }

    button.hidden = matchedItems.length <= 5;

    button.textContent = expanded
      ? '− Show less'
      : `+ Show all ${matchedItems.length} ${label}`;
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      expanded = false;
      render();
    });
  }

  render();
}

// Preprints
setupExpandableList({
  listElement: document.querySelector('#preprint-list'),
  itemSelector: '.publication-item',
  label: 'preprints',
  searchInput: document.querySelector('#preprint-search'),
  emptyMessage: document.querySelector('#preprint-empty')
});

// Publications
setupExpandableList({
  listElement: document.querySelector('#publication-list'),
  itemSelector: '.publication-item',
  label: 'publications',
  searchInput: document.querySelector('#publication-search'),
  emptyMessage: document.querySelector('#publication-empty')
});

// Lecturer
setupExpandableList({
  listElement: document.querySelector('#lecturer-list'),
  itemSelector: '.timeline-item',
  label: 'lecturer entries'
});

// Teaching Assistant
setupExpandableList({
  listElement: document.querySelector('#assistant-list'),
  itemSelector: '.timeline-item',
  label: 'teaching assistant entries'
});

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
