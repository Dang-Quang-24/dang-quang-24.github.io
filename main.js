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

      updateThemeButton();
    });
  }
})();
