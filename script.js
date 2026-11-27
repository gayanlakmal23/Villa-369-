function filterContent(category) {

    // Filter Explore cards
    cards.forEach(card => {
        const show =
            category === 'all' ||
            card.dataset.category === category;

        card.style.setProperty(
            'display',
            show ? '' : 'none',
            'important'
        );
    });

    // Control the complete Food & Drinks section
    const foodSection = document.querySelector(
        'section.food#food-menu'
    );

    if (foodSection) {
        const showFood =
            category === 'all' || category === 'food';

        foodSection.style.setProperty(
            'display',
            showFood ? 'block' : 'none',
            'important'
        );
    }

    // Update selected tab
    tabs.forEach(tab => {
        const active = tab.dataset.filter === category;

        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
    });
}
