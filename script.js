
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".main-nav");

// Dark mode
const savedTheme = localStorage.getItem("niharika-theme");

if (savedTheme === "dark") {
    root.classList.add("dark");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    root.classList.toggle("dark");

    const darkMode = root.classList.contains("dark");

    themeToggle.textContent = darkMode ? "☀" : "☾";

    localStorage.setItem(
        "niharika-theme",
        darkMode ? "dark" : "light"
    );
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after navigation
nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Current year
document.getElementById("year").textContent =
    new Date().getFullYear();
