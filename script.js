// VILLA 369 - EXPLORE CATEGORY FILTER

document.addEventListener('DOMContentLoaded', function () {

    const tabs = document.querySelectorAll('.tabs button');
    const cards = document.querySelectorAll('.cards article');

    function filterCards(category) {

        cards.forEach(function (card) {

            if (category === 'all' ||
                card.dataset.category === category) {

                card.style.display = '';
                card.removeAttribute('hidden');

            } else {

                card.style.display = 'none';
                card.setAttribute('hidden', '');
            }

        });

        tabs.forEach(function (tab) {

            const active = tab.dataset.filter === category;

            tab.classList.toggle('active', active);
            tab.setAttribute('aria-pressed', active);

        });
    }

    tabs.forEach(function (tab) {

        tab.addEventListener('click', function () {
            filterCards(tab.dataset.filter);
        });

    });

    // Show all categories initially
    filterCards('all');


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
