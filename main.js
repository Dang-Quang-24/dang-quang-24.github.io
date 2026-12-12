(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const search = document.querySelector('#publication-search');
  const publications = Array.from(document.querySelectorAll('.publication-item'));
  const emptyMessage = document.querySelector('#publication-empty');

  if (search && publications.length) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let visibleCount = 0;

      publications.forEach((item) => {
        const text = `${item.textContent} ${item.dataset.search || ''}`.toLowerCase();
        const visible = text.includes(query);
        item.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
    });
  }
    // ===================================
  // LIGHT / DARK MODE
  // ===================================

  const themeToggle = document.querySelector('#theme-toggle');

  // Load saved theme
  const savedTheme = localStorage.getItem('academic-theme');

  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
  }

  // Update button label
  function updateThemeButton() {
    const isDark =
      document.body.getAttribute('data-theme') === 'dark';

    if (themeToggle) {
      themeToggle.textContent = isDark ? '☀ Light' : '☾ Dark';

      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );

      themeToggle.setAttribute(
        'aria-pressed',
        String(isDark)
      );
    }
  }

  // Toggle theme when clicked
  if (themeToggle) {
    updateThemeButton();

    themeToggle.addEventListener('click', function () {
      const isDark =
        document.body.getAttribute('data-theme') === 'dark';

      if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('academic-theme', 'light');
      } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('academic-theme', 'dark');
      }
    // =================================
// INDEPENDENT COLOR PALETTE
// =================================

const paletteTrigger = document.getElementById('palette-trigger');
const paletteMenu = document.getElementById('palette-menu');
const paletteLabel = document.getElementById('active-palette-name');

const paletteOptions = document.querySelectorAll(
  '[data-palette-choice]'
);

const paletteNames = {
  violet: 'Violet & Mist',
  inkberry: 'Inkberry & Peach'
};

function setAcademicPalette(name) {

  if (!paletteNames[name]) name = 'violet';

  document.body.setAttribute('data-palette', name);

  paletteLabel.textContent = paletteNames[name];

  paletteOptions.forEach(option => {
    const selected =
      option.dataset.paletteChoice === name;

    option.setAttribute(
      'aria-pressed',
      String(selected)
    );

    option.querySelector('.palette-check').textContent =
      selected ? '✓' : '';
  });

  try {
    localStorage.setItem('academic-palette', name);
  } catch (error) {
    console.warn('Palette preference could not be saved.');
  }
}

// Restore saved palette
let savedPalette = 'violet';

try {
  savedPalette =
    localStorage.getItem('academic-palette') || 'violet';
} catch (error) {}

if (paletteTrigger && paletteMenu) {

  setAcademicPalette(savedPalette);

  paletteTrigger.addEventListener('click', () => {
    paletteMenu.hidden = !paletteMenu.hidden;

    paletteTrigger.setAttribute(
      'aria-expanded',
      String(!paletteMenu.hidden)
    );
  });

  paletteOptions.forEach(option => {
    option.addEventListener('click', () => {
      setAcademicPalette(option.dataset.paletteChoice);

      paletteMenu.hidden = true;

      paletteTrigger.setAttribute(
        'aria-expanded',
        'false'
      );
    });
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.palette-picker')) {
      paletteMenu.hidden = true;
      paletteTrigger.setAttribute(
        'aria-expanded',
        'false'
      );
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      paletteMenu.hidden = true;
      paletteTrigger.setAttribute(
        'aria-expanded',
        'false'
      );
    }
  });
}

      updateThemeButton();
    });
  }
})();
