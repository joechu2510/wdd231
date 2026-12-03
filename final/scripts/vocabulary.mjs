import { getLearnedWordIds, toggleLearnedWord } from "./storage.mjs";
import { openModal, bindModalDismissEvents } from "./modal.mjs";

const DATA_URL = "data/vocabulary.json";
const gridEl = document.querySelector("#vocab-grid");
const filterButtons = document.querySelectorAll(".vocab-filter-chip");
const vocabDialog = document.querySelector("#vocab-dialog");
const closeVocabBtn = document.querySelector("#close-vocab-dialog");

let allVocabulary = [];
let activeCategory = "All";

async function fetchVocabulary() {
    if (!gridEl) {
        return;
    }

    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        allVocabulary = Array.isArray(data) ? data : [];
        renderVocabulary();
    } catch (error) {
        gridEl.innerHTML = `<p class="panel-card">Unable to load vocabulary list right now. Please try again later (${error.message}).</p>`;
    }
}

function getFilteredVocabulary(learnedIds) {
    if (activeCategory === "All") {
        return allVocabulary;
    }
    if (activeCategory === "Learned") {
        return allVocabulary.filter((item) => learnedIds.includes(item.id));
    }
    return allVocabulary.filter((item) => item.category === activeCategory);
}

function openWordModal(item) {
    if (!vocabDialog) {
        return;
    }

    const hanziEl = vocabDialog.querySelector("#dialog-hanzi");
    const pinyinEl = vocabDialog.querySelector("#dialog-pinyin");
    const meaningEl = vocabDialog.querySelector("#dialog-meaning");
    const tonesEl = vocabDialog.querySelector("#dialog-tones");
    const exampleEl = vocabDialog.querySelector("#dialog-example");
    const noteEl = vocabDialog.querySelector("#dialog-note");

    if (hanziEl) hanziEl.textContent = item.hanzi;
    if (pinyinEl) pinyinEl.textContent = item.pinyin;
    if (meaningEl) meaningEl.textContent = item.meaning;
    if (tonesEl) tonesEl.textContent = `Tones: ${item.tones} · Category: ${item.category}`;
    if (exampleEl) exampleEl.textContent = `Example: ${item.example}`;
    if (noteEl) noteEl.textContent = `Study Tip: ${item.note}`;

    openModal(vocabDialog);
}

function renderVocabulary() {
    if (!gridEl) {
        return;
    }

    const learnedIds = getLearnedWordIds();
    const filteredItems = getFilteredVocabulary(learnedIds);

    if (filteredItems.length === 0) {
        gridEl.innerHTML = `<p class="panel-card">No vocabulary items match this filter yet.</p>`;
        return;
    }

    gridEl.innerHTML = filteredItems
        .map((item) => {
            const isLearned = learnedIds.includes(item.id);
            const learnedLabel = isLearned ? "Learned ✓" : "Mark Learned";
            const learnedClass = isLearned ? "hub-action-primary" : "hub-action-secondary";

            return `
                <article class="vocab-card" data-id="${item.id}">
                    <div>
                        <div class="vocab-top">
                            <div>
                                <p class="hanzi" lang="zh-Hans">${item.hanzi}</p>
                                <p class="pinyin">${item.pinyin}</p>
                            </div>
                            <span class="vocab-badge">${item.category}</span>
                        </div>
                        <p class="vocab-meaning">${item.meaning}</p>
                        <p class="vocab-tones">Tones: ${item.tones}</p>
                    </div>
                    <div class="vocab-actions">
                        <button type="button" class="hub-action-secondary detail-btn" data-id="${item.id}">Details</button>
                        <button type="button" class="${learnedClass} learn-btn" data-id="${item.id}" aria-pressed="${isLearned}">${learnedLabel}</button>
                    </div>
                </article>
            `;
        })
        .join("");
}

function handleGridClick(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
        return;
    }

    const detailBtn = target.closest(".detail-btn");
    if (detailBtn) {
        const id = detailBtn.getAttribute("data-id");
        const selectedItem = allVocabulary.find((item) => item.id === id);
        if (selectedItem) {
            openWordModal(selectedItem);
        }
        return;
    }

    const learnBtn = target.closest(".learn-btn");
    if (learnBtn) {
        const id = learnBtn.getAttribute("data-id");
        if (id) {
            toggleLearnedWord(id);
            renderVocabulary();
        }
    }
}

function handleFilterClick(event) {
    const btn = event.currentTarget;
    if (!(btn instanceof HTMLElement)) {
        return;
    }

    const selectedCategory = btn.getAttribute("data-category");
    if (!selectedCategory) {
        return;
    }

    activeCategory = selectedCategory;

    filterButtons.forEach((button) => {
        const isSelected = button === btn;
        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    renderVocabulary();
}

filterButtons.forEach((button) => {
    button.addEventListener("click", handleFilterClick);
});

if (gridEl) {
    gridEl.addEventListener("click", handleGridClick);
}

if (vocabDialog) {
    bindModalDismissEvents(vocabDialog, closeVocabBtn);
}

fetchVocabulary();