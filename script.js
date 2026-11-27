// VILLA 369 - Explore Category Filter
document.addEventListener('DOMContentLoaded', () => {

  const tabs = document.querySelectorAll('.tabs button');
  const cards = document.querySelectorAll('.cards article');
  const foodMenu = document.getElementById('food-menu');

  function applyFilter(filter) {

    // Filter category cards
    cards.forEach(card => {
      const show = filter === 'all' ||
                   card.dataset.category === filter;

      card.style.display = show ? '' : 'none';
    });

    // Show Food & Drinks menu only for All and Food
    if (foodMenu) {
      foodMenu.style.display =
        (filter === 'all' || filter === 'food') ? '' : 'none';
    }

    // Update active tab
    tabs.forEach(tab => {
      const active = tab.dataset.filter === filter;

      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
  }

  // Tab click events
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.filter);
    });
  });

  // Initial view
  applyFilter('all');

  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.top-nav');

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

});
