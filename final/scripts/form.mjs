const summaryEl = document.querySelector("#submission-summary");

function renderFormSummary() {
    if (!summaryEl) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const name = params.get("name") || "Student";
    const email = params.get("email") || "Not provided";
    const topic = params.get("topic") || "General Practice";
    const goal = params.get("goal") || "Not specified";
    const notes = params.get("notes") || "No notes entered.";

    summaryEl.innerHTML = `
        <ul>
            <li><strong>Name:</strong> ${name}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Practice Focus:</strong> ${topic}</li>
            <li><strong>Weekly Goal:</strong> ${goal} minutes</li>
            <li><strong>Study Note / Question:</strong> ${notes}</li>
        </ul>
    `;
}

renderFormSummary();