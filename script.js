// ТАЙПИНГ ЭФФЕКТ
function typeText(element, text, speed=40) {
    element.textContent = "";
    let i = 0;
    let interval = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, speed);
}

// Запуск тайпинга при загрузке
document.addEventListener("DOMContentLoaded", () => {
    const hero = document.getElementById("heroText");
    typeText(hero, hero.textContent);

    const sections = document.querySelectorAll(".typing-text");

    // Анимация при скролле
    const options = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeText(entry.target, entry.target.dataset.text);
                entry.target.parentElement.classList.add("active");
                obs.unobserve(entry.target); // тайпинг только 1 раз
            }
        });
    }, options);

    sections.forEach(sec => observer.observe(sec));
});
