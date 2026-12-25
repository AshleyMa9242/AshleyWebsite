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
    // The weather service sends the sky as a number. This turns the number into a word.
    const skyWord = (code) => {
        if (code <= 1) return "Clear";
        if (code <= 3) return "Cloudy";
        if (code <= 48) return "Fog";
        if (code <= 67) return "Rain";
        if (code <= 77) return "Snow";
        if (code <= 82) return "Rain";
        if (code <= 86) return "Snow";
        return "Storm";
    };
    const tick = () => {
        const now = new Date();
        homeDate.textContent = longDate.format(now);
        homeTime.textContent = "Oakville, " + clock.format(now);
    };
    tick();
    setInterval(tick, 1000);
    fetch("https://api.open-meteo.com/v1/forecast?latitude=43.4675&longitude=-79.6877&current=temperature_2m,weather_code")
        .then((response) => response.ok ? response.json() : Promise.reject(response.status))
        .then(({ current }) => { homeWeather.textContent = `${Math.round(current.temperature_2m)}°C · ${skyWord(current.weather_code)}`; })
        .catch(() => {}); // no weather is fine
}

// ===== Hero: "Good morning/afternoon/evening" =====
const daypart = document.querySelector("[data-daypart]");
if (daypart) {
    const hour = new Date().getHours(); // visitor's local time
    daypart.textContent = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
}

// ===== Hero: design → code → ship → the whole sentence, stay a while, start again =====
// This only adds and removes class names. The smooth movement itself is in style.css (.swap-words, .word-window).
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wordWindow = document.querySelector(".word-window");
if (wordWindow) {
    const [bigRow, sentence] = wordWindow.children;
    const [design, code, ship] = document.querySelectorAll(".swap-words span");
    const wait = (ms) => new Promise((done) => setTimeout(done, ms)); // 1000 = 1 second
    const swap = (oldOne, newOne) => {
        oldOne.classList.replace("is-on", "is-out"); // rolls up and away
        newOne.classList.add("is-on"); // rolls in from below
    };

    // Read this from top to bottom, like a script
    const play = async () => {
        while (true) {
            await wait(1000);
            sentence.classList.remove("is-out"); // back to waiting below
            swap(design, code);
            await wait(1000);
            swap(code, ship);
            await wait(1000);
            swap(bigRow, sentence);

            // While the sentence is in view, put the big word back to "design" (nobody sees this)
            await wait(1000);
            bigRow.classList.remove("is-out");
            design.classList.remove("is-out");
            code.classList.remove("is-out");
            swap(ship, design);

            await wait(4000); // the sentence stays
            ship.classList.remove("is-out");
            swap(sentence, bigRow);
        }
    };

    if (lessMotion) {
        swap(bigRow, sentence); // no movement: only show the whole sentence
    } else {
        play();
    }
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
    // Click the grey area to close. The sheet covers the whole popup, so a click that lands on the dialog itself is outside it.
    posterDialog.addEventListener("click", (event) => {
        if (event.target === posterDialog) posterDialog.close();
    });
}

// ===== Resume: "Download" becomes "Downloaded" after a click =====
const resumeLink = document.querySelector(".resume-link");
if (resumeLink) {
    resumeLink.addEventListener("click", () => {
        resumeLink.querySelector(".caption").textContent = "Downloaded";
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

// ===== Polaroid booth: open the app in a popup =====
const boothDialog = document.querySelector(".booth-dialog");
if (boothDialog) {
    const booth = boothDialog.querySelector("iframe");
    // Phone = a narrow screen, or a touch screen that is not tall (a phone on its side)
    const phone = matchMedia("(max-width: 767px), (pointer: coarse) and (max-height: 500px)");
    const openBooth = () => {
        boothDialog.classList.toggle("is-phone", phone.matches); // style.css shows the "use a computer" note
        if (!phone.matches) booth.src = "fun/polaroid/index.html"; // load the app only now, so the homepage stays fast
        boothDialog.showModal();
    };
    document.querySelector(".fun-stage").addEventListener("click", openBooth);
    // Closing empties the frame, so the camera turns off
    boothDialog.addEventListener("close", () => {
        booth.src = "about:blank";
    });
    // The link ashleymadesign.com/#booth opens the popup right away, and it can't be closed.
    // For now only: delete this block when the portfolio is ready.
    if (location.hash === "#booth") {
        boothDialog.classList.add("is-locked"); // style.css hides the Close button
        boothDialog.setAttribute("closedby", "none"); // the Esc key does nothing
        boothDialog.addEventListener("cancel", (event) => event.preventDefault()); // same, for older browsers
        openBooth();
    }
}

// ===== Fun space cover: a short demo of the Polaroid booth, again and again =====
// Read play() from top to bottom, like a script. add("...") adds a class name; style.css does the movement.
const cover = document.querySelector(".fun-stage");
if (cover) {
    const newPhoto = cover.querySelector(".cover-photo video");
    const catPlay = cover.querySelector(".cover-play");
    const catPet = cover.querySelector(".cover-pet");
    const wait = (ms) => new Promise((done) => setTimeout(done, ms)); // 1000 = 1 second
    const add = (...names) => cover.classList.add(...names);
    const start = (video) => {
        video.currentTime = 0; // always begin at the still picture
        video.play().catch(() => {}); // not allowed to play (phone saving battery): the picture stays
    };

    const play = async () => {
        while (true) {
            await wait(600);
            add("is-printing"); // the paper comes out of the camera
            await wait(1300);
            add("is-big");
            await wait(500);
            start(newPhoto);
            add("is-alive"); // the picture appears and moves
            await wait(1500);
            add("has-star");
            await wait(800);
            add("has-heart");
            await wait(800);
            add("has-hi");
            await wait(600);
            add("has-date");
            await wait(1200);
            add("is-landed"); // it flies to its place on the line

            await wait(1200);
            start(catPlay); // the photo next to it wakes up
            await wait(700);
            start(catPet); // then the other one
            await wait(3800);
            add("is-gone");
            await wait(700);
            newPhoto.pause();
            [catPlay, catPet].forEach((video) => (video.currentTime = 0)); // back to their still pictures
            cover.className = "fun-stage"; // take all the names away and start again
        }
    };

    if (lessMotion) {
        // no movement: show the finished photo in its place
        add("is-printing", "is-big", "is-alive", "has-star", "has-heart", "has-hi", "has-date", "is-landed");
    } else {
        play();
    }
}
