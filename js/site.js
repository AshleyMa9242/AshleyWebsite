// Shared by index.html and project.html. Each part below only runs if its element is on the page.

// ===== Top bar: "Mon 23 Nov · Oakville · 8°C" =====
// Temperature from Open-Meteo (free, no API key). Only Oakville's coordinates are sent.

const weatherBox = document.querySelector(".weather");
// Oakville time, so the date always matches the weather; re-rendered every minute to roll over at midnight.
const dateFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "America/Toronto" });
let weatherNow = ""; // e.g. "8°C", empty until (or unless) the request succeeds

const renderWeather = () => {
    const date = dateFormat.format(new Date()).replace(",", "");
    // The lead part (date · city) is hidden on phones, leaving just "8°C".
    const lead = document.createElement("span");
    lead.className = "weather-lead";
    lead.textContent = weatherNow ? `${date} · Oakville · ` : date;
    const now = document.createElement("span");
    now.textContent = weatherNow;
    weatherBox.replaceChildren(lead, now);
};

if (weatherBox) {
    renderWeather();
    setInterval(renderWeather, 60000);
    fetch("https://api.open-meteo.com/v1/forecast?latitude=43.4675&longitude=-79.6877&current=temperature_2m")
        .then((response) => response.ok ? response.json() : Promise.reject(response.status))
        .then(({ current }) => {
            weatherNow = `${Math.round(current.temperature_2m)}°C`;
            renderWeather();
        })
        .catch(() => {}); // no weather is fine; the date still shows
}

// ===== Left nav: accent colour on the link whose section is in view =====
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const navObserver = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    navLinks.forEach((link) => link.getAttribute("href") === "#" + target.id
        ? link.setAttribute("aria-current", "true")
        : link.removeAttribute("aria-current"));
}), { rootMargin: "-40% 0px -55% 0px" });
navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) navObserver.observe(section);
});

// ===== Homepage sidebar: date, Oakville clock (every second) and temperature =====
const homeDate = document.querySelector("[data-date]");
if (homeDate) {
    const homeTime = document.querySelector("[data-time]");
    const homeWeather = document.querySelector("[data-weather]");
    const longDate = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "America/Toronto" });
    const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "America/Toronto" });
    const tick = () => {
        const now = new Date();
        homeDate.textContent = longDate.format(now);
        homeTime.textContent = "Oakville, " + clock.format(now);
    };
    tick();
    setInterval(tick, 1000);
    fetch("https://api.open-meteo.com/v1/forecast?latitude=43.4675&longitude=-79.6877&current=temperature_2m")
        .then((response) => response.ok ? response.json() : Promise.reject(response.status))
        .then(({ current }) => { homeWeather.textContent = `${Math.round(current.temperature_2m)}°C`; })
        .catch(() => {}); // no weather is fine
}

// ===== Hero: "Good morning/afternoon/evening" + design → code → ship every 3s, synced to the clock =====
const swapWord = document.querySelector("[data-swap-word]");
if (swapWord) {
    const daypart = document.querySelector("[data-daypart]");
    const words = ["design", "code", "ship"];
    const updateHero = () => {
        const now = Date.now();
        swapWord.textContent = words[Math.floor(now / 3000) % words.length];
        const hour = new Date(now).getHours(); // visitor's local time
        daypart.textContent = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
        setTimeout(updateHero, 3000 - (now % 3000)); // wake up exactly when the next 3s slot starts
    };
    updateHero();
}

// ===== Sidebar role cards: stack at the bottom of the scroll area =====
// Each card is sticky to the bottom. --peek: how far above the bottom it waits (last card 0, next 10px, the rest 20px).
// --depth: how far back in the stack it is (0 = front, full width; 1 and 2 are 10px and 20px narrower on each side).
const roleArea = document.querySelector(".role-cards");
if (roleArea) {
    const roleCards = [...roleArea.children];
    const peeks = roleCards.map((card, i) => Math.min(roleCards.length - 1 - i, 2));
    roleCards.forEach((card, i) => card.style.setProperty("--peek", peeks[i]));

    const updateStack = () => {
        const visibleBottom = roleArea.scrollTop + roleArea.clientHeight;
        let naturalTop = 0;
        let front = -1; // first card that is waiting in the stack
        roleCards.forEach((card, i) => {
            const naturalBottom = naturalTop + card.offsetHeight; // where it would sit without sticking
            naturalTop = naturalBottom + 6; // 6px gap
            const stacked = naturalBottom > visibleBottom - peeks[i] * 10 + 0.5;
            if (stacked && front === -1) front = i;
            card.style.setProperty("--depth", stacked ? peeks[front] - peeks[i] : 0);
        });
    };
    updateStack();
    roleArea.addEventListener("scroll", updateStack);
    window.addEventListener("load", updateStack); // again once fonts and logos have loaded
}

// ===== Posters: click a poster (or its Index row) to open it in the popup =====
const posterDialog = document.querySelector(".poster-dialog");
if (posterDialog) {
    const bigPoster = posterDialog.querySelector("img");
    document.querySelectorAll("[data-poster]").forEach((button) => {
        button.addEventListener("click", () => {
            bigPoster.src = button.dataset.poster;
            bigPoster.alt = button.dataset.alt || button.querySelector("img").alt;
            posterDialog.showModal();
        });
    });
}

// ===== Mint cursor dot: follows the mouse, grows over links and buttons (mouse only) =====
const cursorDot = document.querySelector(".cursor-dot");
if (cursorDot && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (event) => {
        cursorDot.style.setProperty("--x", event.clientX + "px");
        cursorDot.style.setProperty("--y", event.clientY + "px");
        cursorDot.classList.add("is-visible");
        cursorDot.classList.toggle("is-big", Boolean(event.target.closest("a, button")));
    });
    document.documentElement.addEventListener("pointerleave", () => cursorDot.classList.remove("is-visible"));
}
