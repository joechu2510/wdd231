const currentYear = document.querySelector("#currentyear");
const today = new Date();

if (currentYear) {
    currentYear.innerHTML = today.getFullYear();
}

const lastModified = document.querySelector("#last-modified-date");

if (lastModified) {
    lastModified.innerHTML = document.lastModified;
}