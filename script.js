document.addEventListener("DOMContentLoaded", function () {

    const tabs = document.querySelectorAll(".tabs button");
    const cards = document.querySelectorAll(".cards article");
    const foodSection = document.querySelector("#food-menu");

    function filterContent(category) {

        // Filter Explore cards
        cards.forEach(card => {
            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.style.setProperty(
                "display",
                matches ? "" : "none",
                "important"
            );
        });

        // Hide or show the COMPLETE Food & Drinks section
        if (foodSection) {
            const showFood =
                category === "all" ||
                category === "food";

            foodSection.style.setProperty(
                "display",
                showFood ? "block" : "none",
                "important"
            );
        }

        // Update active tab
        tabs.forEach(tab => {
            const active = tab.dataset.filter === category;

            tab.classList.toggle("active", active);
            tab.setAttribute("aria-pressed", active);
        });
    }

    // Tab click events
    tabs.forEach(tab => {
        tab.addEventListener("click", function () {
            filterContent(this.dataset.filter);
        });
    });

    // Initial view
    filterContent("all");

    // Mobile navigation
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".top-nav");

    toggle?.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
    });

    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            nav.classList.remove("open");
            toggle?.setAttribute("aria-expanded", "false");
        });
    });

});
