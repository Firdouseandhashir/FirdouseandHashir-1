
/* ==============================
   WEDDING COUNTDOWN
============================== */

// Wedding date: Saturday, 02 January 2027
// Time: 11:00 AM Indian Standard Time

const weddingDate = new Date(
    "2027-01-02T11:00:00+05:30"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement ||
        !minutesElement || !secondsElement) {
        return;
    }

    if (distance <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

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

    daysElement.textContent = days;
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* ==============================
   GOLD FALLING PETALS
============================== */

const petalsContainer = document.getElementById("petals");

const petalSymbols = ["✦", "✧", "❋", "❀"];

function createPetal() {

    if (!petalsContainer) return;

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        petalSymbols[
            Math.floor(Math.random() * petalSymbols.length)
        ];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        Math.random() * 12 + 12 + "px";

    const duration = Math.random() * 5 + 6;

    petal.style.animationDuration = duration + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

// Create petals continuously across the whole website
setInterval(createPetal, 350);
