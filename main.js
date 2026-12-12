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
// =====================================
// PERSISTENT COLOR PALETTE
// =====================================

const paletteTrigger =
  document.getElementById('palette-trigger');

const paletteMenu =
  document.getElementById('palette-menu');

const paletteLabel =
  document.getElementById('active-palette-name');

const paletteOptions =
  document.querySelectorAll('[data-palette-choice]');

const paletteColors = {
  violet: {
    name: 'Violet & Mist',
    colors: [
      '#9252F5',
      '#F3EEF9',
      '#171426',
      '#ED655B',
      '#F0B544'
    ]
  },

  inkberry: {
    name: 'Inkberry & Peach',
    colors: [
      '#211B31',
      '#F6B5A4',
      '#FFF6EC',
      '#DF5D4F',
      '#267C82'
    ]
  }
};

// Apply palette and save preference
function applyAcademicPalette(name) {

  if (!paletteColors[name]) {
    name = 'violet';
  }

  const palette = paletteColors[name];

  document.body.dataset.palette = name;

  if (paletteLabel) {
    paletteLabel.textContent = palette.name;
  }

  const swatches = document.querySelectorAll(
    '#active-swatches i'
  );

  swatches.forEach((dot, index) => {
    if (palette.colors[index]) {
      dot.style.background = palette.colors[index];
    }
  });

  paletteOptions.forEach(option => {

    const selected =
      option.dataset.paletteChoice === name;

    option.setAttribute(
      'aria-pressed',
      String(selected)
    );

    const check =
      option.querySelector('.palette-check');

    if (check) {
      check.textContent = selected ? '✓' : '';
    }
  });

  try {
    localStorage.setItem(
      'academic-palette',
      name
    );
  } catch (error) {
    console.warn('Unable to save palette preference.');
  }
}

// Restore previous user's palette
let savedPalette = 'violet';

try {
  const storedPalette =
    localStorage.getItem('academic-palette');

  if (paletteColors[storedPalette]) {
    savedPalette = storedPalette;
  }
} catch (error) {
  console.warn('Unable to load palette preference.');
}

// Apply saved palette immediately
applyAcademicPalette(savedPalette);

// Open and close palette menu
if (paletteTrigger && paletteMenu) {

  paletteTrigger.addEventListener('click', () => {

    paletteMenu.hidden = !paletteMenu.hidden;

    paletteTrigger.setAttribute(
      'aria-expanded',
      String(!paletteMenu.hidden)
    );
  });

  // Choose palette
  paletteOptions.forEach(option => {

    option.addEventListener('click', () => {

      applyAcademicPalette(
        option.dataset.paletteChoice
      );

      paletteMenu.hidden = true;

      paletteTrigger.setAttribute(
        'aria-expanded',
        'false'
      );
    });
  });

  // Close when clicking outside
  document.addEventListener('click', event => {

    if (!event.target.closest('.palette-picker')) {

      paletteMenu.hidden = true;

      paletteTrigger.setAttribute(
        'aria-expanded',
        'false'
      );
    }
  });

  // Close with Escape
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
