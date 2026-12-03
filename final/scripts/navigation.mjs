const hambutton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");

if (hambutton && navigation) {
    hambutton.addEventListener("click", () => {
        navigation.classList.toggle("show");
        hambutton.classList.toggle("show");
        const isExpanded = navigation.classList.contains("show");
        hambutton.setAttribute("aria-expanded", String(isExpanded));
    });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
    const targetPage = link.getAttribute("href");
    const isCurrent = targetPage === currentPage;

    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
        link.setAttribute("aria-current", "page");
    } else {
        link.removeAttribute("aria-current");
    }
});