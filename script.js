
// ==============================
// WEDDING COUNTDOWN
// ==============================

// Wedding date: 02 January 2027
// Set to 11:00 AM Indian Standard Time.

const weddingDate = new Date("2027-01-02T11:00:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement ||
        !minutesElement || !secondsElement) return;

    if (distance <= 0) {

        daysElement.innerText = "00";
        hoursElement.innerText = "00";
        minutesElement.innerText = "00";
        secondsElement.innerText = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    daysElement.innerText = String(days).padStart(2, "0");
    hoursElement.innerText = String(hours).padStart(2, "0");
    minutesElement.innerText = String(minutes).padStart(2, "0");
    secondsElement.innerText = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);

// ==============================
// GOLDEN FALLING PETALS
// ==============================

const petalsContainer = document.getElementById("petals");

if (petalsContainer) {

    const petalSymbols = ["✦", "❋", "✧", "❀"];

    function createPetal() {

        const petal = document.createElement("span");

        petal.className = "petal";

        petal.innerHTML =
            petalSymbols[
                Math.floor(Math.random() * petalSymbols.length)
            ];

        petal.style.left = Math.random() * 100 + "%";

        petal.style.fontSize =
            (10 + Math.random() * 12) + "px";

        petal.style.animationDuration =
            (7 + Math.random() * 7) + "s";

        petal.style.animationDelay = "0s";

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 15000);
    }

    setInterval(createPetal, 450);

}

/* ==============================
   GOLDEN PETALS ON ALL PAGES
============================== */

const petalsContainer = document.getElementById("petals");

if (petalsContainer) {

    const symbols = ["✦", "❋", "✧", "❀"];

    function createPetal() {

        const petal = document.createElement("span");

        petal.className = "petal";

        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left = Math.random() * 100 + "vw";

        const duration = 8 + Math.random() * 7;

        petal.style.animationDuration = duration + "s";

        petal.style.fontSize =
            (10 + Math.random() * 12) + "px";

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }

    setInterval(createPetal, 450);
}
