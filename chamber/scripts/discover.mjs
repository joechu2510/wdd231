import { places } from "../data/discover.mjs";

const VISIT_STORAGE_KEY = "chamberDiscoverLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function displayVisitMessage() {
    const messageEl = document.querySelector("#visit-message");
    const bannerEl = document.querySelector(".visit-banner");
    const closeBtn = document.querySelector("#close-visit-banner");

    if (!messageEl || !bannerEl) {
        return;
    }

    const now = Date.now();
    const rawLastVisit = localStorage.getItem(VISIT_STORAGE_KEY);
    const lastVisit = rawLastVisit ? Number(rawLastVisit) : null;

    if (!lastVisit || Number.isNaN(lastVisit)) {
        messageEl.textContent = "Welcome! Let us know if you have any questions.";
    } else {
        const elapsedMs = Math.max(0, now - lastVisit);
        const daysBetween = Math.floor(elapsedMs / MS_PER_DAY);

        if (elapsedMs < MS_PER_DAY) {
            messageEl.textContent = "Back so soon! Awesome!";
        } else if (daysBetween === 1) {
            messageEl.textContent = "You last visited 1 day ago.";
        } else {
            messageEl.textContent = `You last visited ${daysBetween} days ago.`;
        }
    }

    localStorage.setItem(VISIT_STORAGE_KEY, String(now));

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            bannerEl.hidden = true;
        });
    }
}

function openPlaceModal(place) {
    const dialog = document.querySelector("#place-dialog");
    if (!dialog) {
        return;
    }

    document.querySelector("#dialog-title").textContent = place.name;
    const dialogImg = document.querySelector("#dialog-image");
    dialogImg.src = place.image;
    dialogImg.alt = place.name;
    document.querySelector("#dialog-address").textContent = place.address;
    document.querySelector("#dialog-description").textContent = place.description;
    document.querySelector("#dialog-highlight").textContent = place.highlight || "";

    dialog.showModal();
}

function setupModalEvents() {
    const dialog = document.querySelector("#place-dialog");
    const closeBtn = document.querySelector("#close-dialog");

    if (!dialog || !closeBtn) {
        return;
    }

    closeBtn.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

function createPlaceCard(place) {
    const article = document.createElement("article");
    article.className = "discover-card";
    article.style.gridArea = place.id;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    img.loading = "lazy";

    const caption = document.createElement("figcaption");
    caption.textContent = place.name;

    figure.append(img, caption);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "learn-more-btn";
    button.textContent = "Learn More";
    button.addEventListener("click", () => {
        openPlaceModal(place);
    });

    article.append(heading, figure, address, description, button);
    return article;
}

function renderPlaces(items) {
    const gridEl = document.querySelector("#discover-grid");
    if (!gridEl) {
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((place) => {
        fragment.appendChild(createPlaceCard(place));
    });

    gridEl.innerHTML = "";
    gridEl.appendChild(fragment);
}

displayVisitMessage();
setupModalEvents();
renderPlaces(places);