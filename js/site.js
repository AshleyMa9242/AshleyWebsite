// Shared by index.html and project.html: the top-bar date/weather line and the left-nav highlight.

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
