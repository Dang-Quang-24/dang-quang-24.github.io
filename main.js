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
})();
