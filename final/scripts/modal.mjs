export function openModal(dialogEl) {
    if (!dialogEl || typeof dialogEl.showModal !== "function") {
        return;
    }
    if (!dialogEl.open) {
        dialogEl.showModal();
    }
}

export function closeModal(dialogEl) {
    if (!dialogEl || !dialogEl.open) {
        return;
    }
    dialogEl.close();
}

export function bindModalDismissEvents(dialogEl, closeBtnEl) {
    if (!dialogEl) {
        return;
    }

    if (closeBtnEl) {
        closeBtnEl.addEventListener("click", () => {
            closeModal(dialogEl);
        });
    }

    dialogEl.addEventListener("click", (event) => {
        if (event.target === dialogEl) {
            closeModal(dialogEl);
        }
    });
}