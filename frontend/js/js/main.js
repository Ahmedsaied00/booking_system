// Select Elements
const searchForm = document.querySelector(".search-form");
const flightCards = document.querySelectorAll(".flight-card");

searchForm.addEventListener("submit", function (e) {
    e.preventDefault(); // منع الريلود

    let fromValue = searchForm.children[0].value.toLowerCase();
    let toValue = searchForm.children[1].value.toLowerCase();

    let found = false;

    flightCards.forEach(card => {
        let route = card.querySelector("h3").textContent.toLowerCase();

        if (route.includes(fromValue) && route.includes(toValue)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    if (!found) {
        alert("No flights found for this route");
    }
});
const airlineFilter = document.getElementById("airline-filter");
const sortSelect = document.getElementById("sort-price");

// --- Filter by airline ---
airlineFilter.addEventListener("change", () => {
    const selected = airlineFilter.value.toLowerCase();

    flightCards.forEach(card => {
        let airline = card.querySelector("p").textContent.toLowerCase();

        if (selected === "" || airline.includes(selected)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// --- Sort by price ---
sortSelect.addEventListener("change", () => {
    let cardsArray = Array.from(flightCards);
    let container = document.querySelector(".flight-list");

    cardsArray.sort((a, b) => {
        let priceA = parseInt(a.querySelector("p").textContent.match(/\d+/));
        let priceB = parseInt(b.querySelector("p").textContent.match(/\d+/));

        return sortSelect.value === "asc"
            ? priceA - priceB
            : priceB - priceA;
    });

    cardsArray.forEach(card => container.appendChild(card));
});
