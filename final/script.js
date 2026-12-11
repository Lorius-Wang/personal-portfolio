document.addEventListener("DOMContentLoaded", function () {

    /*  Gallery Category Filter */

    const filterButtons =
        document.querySelectorAll(".filter-button");

    const galleryCards =
        document.querySelectorAll(".gallery-card");

    function filterGallery(category) {

        galleryCards.forEach(function (card) {

            const matchesCategory =
                category === "all" ||
                card.dataset.category === category;

            card.hidden = !matchesCategory;
        });

        filterButtons.forEach(function (button) {

            const isActive =
                button.dataset.filter === category;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", isActive);
        });
    }

    /* Filter Button Click Events */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const category = button.dataset.filter;

            filterGallery(category);

            if (category === "all") {

                history.replaceState(null, "", location.pathname);

            } else {

                history.replaceState(null, "", "#" + category);

            }
        });
    });


    /* Filter Based on Homepage Links */

    function checkCategory() {

        const category = window.location.hash.substring(1);

        const validCategories = [
            "artworks",
            "handicrafts",
            "photography"
        ];

        if (validCategories.includes(category)) {

            filterGallery(category);

        } else {

            filterGallery("all");
        }
    }

    if (filterButtons.length > 0) {

        checkCategory();

        window.addEventListener("hashchange", checkCategory);
    }

    /* Image Lightbox Elements */

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightbox-image");

    const lightboxCaption =
        document.getElementById("lightbox-caption");

    const lightboxDescription =
        document.getElementById("lightbox-description");

    const lightboxCounter =
        document.getElementById("lightbox-counter");

    const galleryImages =
        document.querySelectorAll(".gallery-image");

    const closeButton =
        document.querySelector(".lightbox-close");

    const prevButton =
        document.querySelector(".lightbox-prev");

    const nextButton =
        document.querySelector(".lightbox-next");

    /*  Gallery State */

    let visibleCards = [];

    let currentIndex = 0;

    if (lightbox) {

        /* Display Current Image */

        function showImage(index) {

            const totalImages = visibleCards.length;

            if (totalImages === 0) {
                return;
            }

            if (index < 0) {
                currentIndex = totalImages - 1;
            }

            else if (index >= totalImages) {
                currentIndex = 0;
            }

            else {
                currentIndex = index;
            }

            // Find the selected artwork.

            const card = visibleCards[currentIndex];

            const image = card.querySelector("img");

            const title = card.querySelector("h2");

            const description =
                card.querySelector(
                    ".gallery-caption p:not(.eyebrow)"
                );

            // Update image and artwork information.

            lightboxImage.src = image.src;

            lightboxImage.alt = image.alt;

            lightboxCaption.textContent =
                title.textContent.trim();

            lightboxDescription.textContent =
                description.textContent.trim();

            lightboxCounter.textContent =
                (currentIndex + 1) + " / " + totalImages;

            // Disable navigation

            prevButton.disabled = totalImages <= 1;

            nextButton.disabled = totalImages <= 1;

            // Restart the image fade animation.

            lightboxImage.classList.remove("image-fade");

            void lightboxImage.offsetWidth;

            lightboxImage.classList.add("image-fade");
        }

        /* Open Image Lightbox */

        galleryImages.forEach(function (imageButton) {

            imageButton.addEventListener("click", function () {

                const selectedCard =
                    imageButton.closest(".gallery-card");

                visibleCards =
                    Array.from(galleryCards).filter(
                        function (card) {

                            return !card.hidden;
                        }
                    );

                // Find the position of the selected image.

                currentIndex =
                    visibleCards.indexOf(selectedCard);

                if (currentIndex === -1) {
                    return;
                }

                // Open the lightbox.

                lightbox.showModal();

                document.body.classList.add("lightbox-open");

                showImage(currentIndex);
            });
        });

        /* Previous Image */

        prevButton.addEventListener("click", function () {

            showImage(currentIndex - 1);
        });

        /* Next Image */

        nextButton.addEventListener("click", function () {

            showImage(currentIndex + 1);
        });

        /* Close Button */

        closeButton.addEventListener("click", function () {

            lightbox.close();
        });

        /* Keyboard Navigation */

        document.addEventListener("keydown", function (event) {

            if (!lightbox.open) {
                return;
            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                showImage(currentIndex - 1);

            }

            else if (event.key === "ArrowRight") {

                event.preventDefault();

                showImage(currentIndex + 1);
            }
        });

        /* Close by Clicking Outside */

        lightbox.addEventListener("click", function (event) {

            const bounds =
                lightbox.getBoundingClientRect();

            const clickedOutside =
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom;

            if (clickedOutside) {

                lightbox.close();
            }
        });

        /* Restore Page Scrolling */

        lightbox.addEventListener("close", function () {

            document.body.classList.remove("lightbox-open");
        });
    }
});