const LEARNED_WORDS_KEY = "mandarinHubLearnedWords";

export function getLearnedWordIds() {
    try {
        const raw = localStorage.getItem(LEARNED_WORDS_KEY);
        if (!raw) {
            return [];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function saveLearnedWordIds(ids) {
    localStorage.setItem(LEARNED_WORDS_KEY, JSON.stringify(ids));
}

export function toggleLearnedWord(wordId) {
    const current = getLearnedWordIds();
    const exists = current.includes(wordId);
    const updated = exists
        ? current.filter((id) => id !== wordId)
        : [...current, wordId];
    saveLearnedWordIds(updated);
    return updated;
}

export function clearLearnedWords() {
    localStorage.removeItem(LEARNED_WORDS_KEY);
    return [];
}