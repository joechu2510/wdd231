import { getLearnedWordIds, clearLearnedWords } from "./storage.mjs";
import { openModal, bindModalDismissEvents } from "./modal.mjs";

const TOTAL_WORDS = 20;
const statusEl = document.querySelector("#progress-status");
const fillEl = document.querySelector("#progress-bar-fill");
const trackEl = document.querySelector("#progress-bar-track");
const resetBtn = document.querySelector("#reset-progress-btn");
const toneBtn = document.querySelector("[data-modal-topic='tones']");
const infoDialog = document.querySelector("#info-dialog");
const closeInfoBtn = document.querySelector("#close-info-dialog");

function updateProgressUI(learnedIds) {
    const count = learnedIds.length;
    const percentage = Math.min(100, Math.round((count / TOTAL_WORDS) * 100));

    if (statusEl) {
        statusEl.textContent = `Status: ${count} / ${TOTAL_WORDS} words learned`;
    }

    if (fillEl) {
        fillEl.style.width = `${percentage}%`;
    }

    if (trackEl) {
        trackEl.setAttribute("aria-valuenow", String(count));
    }
}

if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        const emptyList = clearLearnedWords();
        updateProgressUI(emptyList);
    });
}

if (toneBtn && infoDialog) {
    bindModalDismissEvents(infoDialog, closeInfoBtn);
    toneBtn.addEventListener("click", () => {
        openModal(infoDialog);
    });
}

updateProgressUI(getLearnedWordIds());