// VILLA 369 - COMPLETE CATEGORY FILTER

document.addEventListener('DOMContentLoaded', function () {

    const tabs = document.querySelectorAll('.tabs button');
    const cards = document.querySelectorAll('.cards article');
    const foodSection = document.querySelector('#food-menu');

    function filterContent(category) {

        // Filter Explore cards
        cards.forEach(function (card) {

            const show = category === 'all' ||
                         card.dataset.category === category;

            card.style.display = show ? '' : 'none';
        });

        // Show Food & Drinks section only for All or Food
        if (foodSection) {
            foodSection.style.display =
                (category === 'all' || category === 'food')
                ? ''
                : 'none';
        }

        // Update active tab
        tabs.forEach(function (tab) {

            const active = tab.dataset.filter === category;

            tab.classList.toggle('active', active);
            tab.setAttribute('aria-pressed', String(active));

        });
    }

    // Tab click events
    tabs.forEach(function (tab) {

        tab.addEventListener('click', function () {
            filterContent(tab.dataset.filter);
        });

    });

    // Initial display
    filterContent('all');


    // Mobile navigation
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.top-nav');

    if (toggle && nav) {

        toggle.addEventListener('click', function () {

            const open = nav.classList.toggle('open');

            toggle.setAttribute('aria-expanded', open);

        });
    }

});
