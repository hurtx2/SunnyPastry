document.addEventListener("DOMContentLoaded", () => {
    console.log("SunnyPastry website loaded ☀️");

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            alert("Дякуємо за інтерес до нашої випічки! 🍰");
        });
    });
});