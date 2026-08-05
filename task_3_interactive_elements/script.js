const detailsButtons = document.querySelectorAll(".js-details-button");

let openCard = null;

detailsButtons.forEach((button) => {
    const card = button.closest(".services-card");
    const details = card.querySelector(".services-details");

    button.addEventListener("click", () => {
        const sameCardClicked = openCard === card;

        if (openCard !== null && !sameCardClicked) {
            const previousDetails =
                openCard.querySelector(".services-details");

            const previousButton =
                openCard.querySelector(".js-details-button");

            previousDetails.classList.remove("is-open");
            previousButton.textContent = "Read more";
            previousButton.setAttribute("aria-expanded", "false");
        }

        if (sameCardClicked) {
            details.classList.remove("is-open");
            button.textContent = "Read more";
            button.setAttribute("aria-expanded", "false");
            openCard = null;
        } else {
            details.classList.add("is-open");
            button.textContent = "Read less";
            button.setAttribute("aria-expanded", "true");
            openCard = card;
        }
    });
});