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

// Task 4: Project inquiry form validation

const inquiryForm = document.querySelector(".form");

const fullNameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const serviceSelect = document.querySelector("#service");
const descriptionInput = document.querySelector("#description");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const serviceError = document.querySelector("#service-error");
const descriptionError = document.querySelector("#description-error");

const formStatus = document.querySelector(".form-status");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/*
Shows an error message and marks the related
form control as invalid for accessibility.
*/
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
}


/*
Removes an existing error message and marks
the form control as valid.
*/
function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.setAttribute("aria-invalid", "false");
}


/*
Removes the overall form status message.
*/
function clearFormStatus() {
    formStatus.textContent = "";
    formStatus.classList.remove("is-success", "is-error");
}


inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isFormValid = true;

    clearFormStatus();

    clearError(fullNameInput, nameError);
    clearError(emailInput, emailError);
    clearError(serviceSelect, serviceError);
    clearError(descriptionInput, descriptionError);

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const service = serviceSelect.value;
    const description = descriptionInput.value.trim();


    // Full-name validation

    if (fullName === "") {
        showError(
            fullNameInput,
            nameError,
            "Please enter your full name."
        );

        isFormValid = false;
    } else if (fullName.length < 2) {
        showError(
            fullNameInput,
            nameError,
            "Your name must contain at least 2 characters."
        );

        isFormValid = false;
    }


    // Email validation

    if (email === "") {
        showError(
            emailInput,
            emailError,
            "Please enter your email address."
        );

        isFormValid = false;
    } else if (!emailPattern.test(email)) {
        showError(
            emailInput,
            emailError,
            "Please enter a valid email address."
        );

        isFormValid = false;
    }


    // Service validation

    if (service === "") {
        showError(
            serviceSelect,
            serviceError,
            "Please select a required service."
        );

        isFormValid = false;
    }


    // Project-description validation

    if (description === "") {
        showError(
            descriptionInput,
            descriptionError,
            "Please enter your project description."
        );

        isFormValid = false;
    } else if (description.length < 20) {
        showError(
            descriptionInput,
            descriptionError,
            "Please provide at least 20 characters."
        );

        isFormValid = false;
    }


    // Stop here when any field is invalid

    if (!isFormValid) {
        formStatus.textContent =
            "Please correct the highlighted fields.";

        formStatus.classList.add("is-error");

        const firstInvalidField =
            inquiryForm.querySelector('[aria-invalid="true"]');

        if (firstInvalidField) {
            firstInvalidField.focus();
        }

        return;
    }


    // All fields are valid

    formStatus.textContent =
        "Your project inquiry has been validated successfully.";

    formStatus.classList.add("is-success");

    inquiryForm.reset();

    fullNameInput.setAttribute("aria-invalid", "false");
    emailInput.setAttribute("aria-invalid", "false");
    serviceSelect.setAttribute("aria-invalid", "false");
    descriptionInput.setAttribute("aria-invalid", "false");
});