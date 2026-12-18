// ===== Project data =====
// Each key is the ?id= in the address, e.g. project.html?id=sheridan-ride
// hero:      the image(s) at the very top: one image fills the box; several sit side by side on a sand panel
// category:  optional small mono label above the title
// intro:     the one-line value statement under the title
// facts:     optional [label, value] pairs shown as the info columns
// prototype: optional link shown as "Clickable prototype ↗"
// images:    optional gallery under the intro
// content:   the sections, written as HTML. Each <section class="case-section"> becomes a sidebar link and gets a
//            numbered label; its name comes from data-label="…" or, failing that, its <h2>. An id="…" on the section is kept.

const image = (src, alt, width, height) => ({ src, alt, width, height });

const projects = {
    "sheridan-ride": {
        title: "Sheridan Ride",
        intro: "A student-only carpool platform that matches Sheridan students by route, time, and destination, not only by the same starting point.",
        hero: [
            image("assets/images/sheridan-ride/home-cover.png", "Sheridan Ride app screens: home, find a ride, and post a ride", 1600, 800)
        ],
        facts: [
            ["My contribution", "UX/UI Design Lead · Product management"],
            ["Timeline", "Fall 2026 · In progress"],
            ["Team", "4 people (PM, front-end, back-end, and me)"],
            ["Skills", "Figma, Notion"]
        ],
        prototype: "https://sheridan-ride-finder.lovable.app/",
        images: [],
        content: `
            <section class="case-section" id="overview" data-label="Overview">
                <!-- content here -->
            </section>
            <section class="case-section" id="problem" data-label="Problem">
                <!-- content here -->
            </section>
            <section class="case-section" id="solution" data-label="Solution">
                <!-- content here -->
            </section>
            <section class="case-section" id="design-process" data-label="Design process">
                <!-- content here -->
            </section>
            <section class="case-section" id="final-design" data-label="Final design">
                <!-- content here -->
            </section>
            <section class="case-section" id="ai" data-label="How I worked with AI">
                <!-- content here -->
            </section>
            <section class="case-section" id="reflection" data-label="Reflection">
                <!-- content here -->
            </section>`
    },

    "case-study-workspace": {
        title: "Case Study Workspace",
        category: "Web application concept",
        intro: "A web app for design students to save process screenshots while they work, then turn that material into a portfolio case study.",
        status: "In progress · This idea is still being shaped. More details coming soon.",
        images: [],
        content: `
            <section class="case-section">
                <h2>The problem</h2>
                <p>Students need to show their design process, but they often don’t save it while they work.</p>
            </section>

            <section class="case-section">
                <h2>How it works</h2>
            </section>

            <section class="case-section">
                <h2>Why it is different</h2>
            </section>`
    },

    roopy: {
        title: "roopy",
        category: "Graphic design & social media",
        intro: "Brand visuals and social content developed across fragrance campaigns, editorial layouts, Skin Tea Break, and a weekend playlist series.",
        hero: [
            image("assets/images/portfolio/roopy-mbti.jpg", "roopy MBTI fragrance poster series", 900, 1200),
            image("assets/images/portfolio/roopy-skin-tea-hand-cream.jpg", "Skin Tea Break poster with four hand creams on a table", 900, 1200),
            image("assets/images/portfolio/roopy-fragrance.jpg", "roopy fragrance campaign poster", 900, 1200)
        ],
        images: [],
        content: `
            <section class="case-section">
                <h2>Brand content</h2>
                <p>Created brand visuals and planned content for Xiaohongshu, WeChat, and Weibo. Developed creative graphics and videos based on product features and brand style to strengthen the brand image. In April, gained 1,000+ followers. Likes increased by 65%, saves by 93%, comments by 321%, shares by 211%, and product conversion by 33%.</p>
                <div class="case-gallery">
                    <!-- Hidden: Xiaohongshu profile image. To show it again, delete this comment opener and the matching closer after the img.
                    <img src="assets/images/portfolio/roopy-profile.jpg" width="625" height="1200" alt="roopy Xiaohongshu brand profile and posts" loading="lazy" decoding="async">
                    -->
                </div>
            </section>

            <section class="case-section">
                <h2>Skin Tea Break</h2>
                <!-- Hidden for now:
                <p>Developed the “Skin Tea Break” content series by highlighting product features and matching the brand style. Created high-quality graphics and videos with a French countryside aesthetic to strengthen the brand image and add value to the products.</p>
                -->
                <div class="case-gallery">
                    <img src="assets/images/portfolio/roopy-skin-tea-plate.jpg" width="900" height="1200" alt="Skin Tea Break cover with an empty plate and cutlery on pink linen" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-skin-tea-hand-cream.jpg" width="900" height="1200" alt="Skin Tea Break poster with four hand creams on a table" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-hand-cream.jpg" width="900" height="1200" alt="roopy hand cream composition in warm afternoon light" loading="lazy" decoding="async">
                </div>
                <div class="case-gallery">
                    <video src="assets/videos/roopy-skin-tea-invitation.mp4" poster="assets/images/portfolio/roopy-skin-tea-invitation-poster.jpg" width="720" height="1280" autoplay muted loop playsinline aria-label="Skin Tea Break invitation video with a dessert plate"></video>
                    <video src="assets/videos/roopy-skin-tea-launch.mp4" poster="assets/images/portfolio/roopy-skin-tea-launch-poster.jpg" width="720" height="1280" autoplay muted loop playsinline aria-label="Skin Tea Break launch video with hand creams in a glass bowl"></video>
                </div>
            </section>

            <section class="case-section">
                <h2>WeChat editorial layouts</h2>
                <div class="case-gallery">
                    <img src="assets/images/portfolio/roopy-editorial-polish.jpg" width="828" height="1472" alt="roopy Runse editorial layout with green woodland imagery" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-editorial-listen.jpg" width="828" height="1472" alt="roopy Runse editorial layout about listening to green" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-editorial-women-intro.jpg" width="828" height="1472" alt="roopy editorial introduction about seeing women's hands" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-editorial-women-story.jpg" width="828" height="1472" alt="roopy editorial layout featuring Virginia Woolf" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-editorial-women-product.jpg" width="828" height="1472" alt="roopy hand cream editorial product layout" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-editorial-women-ingredients.jpg" width="828" height="1472" alt="roopy hand cream ingredient editorial layout" loading="lazy" decoding="async">
                </div>
            </section>

            <section class="case-section">
                <h2>Fragrance campaign</h2>
                <div class="case-gallery">
                    <img src="assets/images/portfolio/roopy-mbti.jpg" width="900" height="1200" alt="roopy MBTI infographic pairing personality letters with products" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-fragrance.jpg" width="900" height="1200" alt="roopy fragrance campaign with green foliage and Chinese typography" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-fragrance-details.jpg" width="900" height="1200" alt="roopy fragrance campaign participation details on a green background" loading="lazy" decoding="async">
                </div>
            </section>

            <section class="case-section">
                <h2>Social posts</h2>
                <div class="case-gallery">
                    <img src="assets/images/portfolio/roopy-lupine.jpg" width="900" height="1200" alt="roopy social post with lupine flowers and a Chinese quotation" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/roopy-playlist.jpg" width="900" height="1200" alt="roopy weekend playlist artwork with a green landscape" loading="lazy" decoding="async">
                </div>
            </section>`
    },

    "endpaper-talks": {
        title: "Endpaper Talks",
        category: "Event identity",
        intro: "Online and offline visual design for an art book club, including event posters and promotional materials.",
        hero: [
            image("assets/images/portfolio/endpaper-talks.jpg", "Black and white Endpaper Talks art book event poster", 498, 1200),
            image("assets/images/portfolio/x-art-bookshop.jpg", "X-Art Bookshop poster with illustrated hands and books", 499, 1200),
            image("assets/images/portfolio/parallel-institute.jpg", "Parallel Institute poster with illustrated hands", 494, 1200)
        ],
        images: [],
        content: `
            <section class="case-section">
                <h2>Project</h2>
                <p>The visual system supported an art book club across online promotion and physical event materials.</p>
            </section>

            <section class="case-section">
                <h2>Exhibition photographs</h2>
                <div class="case-gallery">
                    <img src="assets/images/portfolio/endpaper-exhibition-1.jpg" width="1200" height="1600" alt="Endpaper Talks exhibition installation" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-exhibition-2.jpg" width="1200" height="1600" alt="Endpaper Talks exhibition display" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-exhibition-3.jpg" width="1600" height="1283" alt="Endpaper Talks event space" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-exhibition-4.jpg" width="1200" height="1600" alt="Endpaper Talks printed materials at the exhibition" loading="lazy" decoding="async">
                </div>
            </section>

            <section class="case-section">
                <h2>Editorial and social content</h2>
                <div class="case-gallery">
                    <img src="assets/images/portfolio/endpaper-social-schedule.jpg" width="828" height="1472" alt="Endpaper Talks schedule for four art book publishing events" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-social-oliver.jpg" width="828" height="1472" alt="Endpaper Talks feature about Oliver Wood and Beam Editions" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-social-chang.jpg" width="828" height="1472" alt="Endpaper Talks feature about Chang Yuchen" loading="lazy" decoding="async">
                    <img src="assets/images/portfolio/endpaper-social-week-four.jpg" width="828" height="1472" alt="Endpaper Talks week four event schedule" loading="lazy" decoding="async">
                </div>
            </section>`
    },

    // ----- Poster & graphic studies: images only, no case study text -----

    "standing-bar": {
        title: "Standing Bar",
        category: "Poster study",
        intro: "Photography and expressive typography.",
        images: [
            image("assets/images/portfolio/standing-bar.jpg", "Standing Bar poster with monochrome street photography and orange lettering", 800, 1200)
        ],
        content: ""
    },

    araki: {
        title: "Nobuyoshi Araki",
        category: "Poster study",
        intro: "A photography-led exhibition poster exploration.",
        images: [
            image("assets/images/portfolio/araki.jpg", "Araki exhibition poster with monochrome photography", 857, 1200)
        ],
        content: ""
    },

    hokusai: {
        title: "Hokusai",
        category: "Poster study",
        intro: "An exploration of image arrangement and editorial typography.",
        images: [
            image("assets/images/portfolio/hokusai.jpg", "Hokusai exhibition poster with Japanese prints and blue typography", 857, 1200)
        ],
        content: ""
    },

    "failure-cat": {
        title: "Song of the Failure Cat",
        category: "Poster series",
        intro: "Collage and bilingual typographic experiments.",
        images: [
            image("assets/images/portfolio/failure-cat-1.jpg", "Failure Cat collage poster", 720, 1200),
            image("assets/images/portfolio/failure-cat-2.jpg", "Song of the Failure Cat bilingual typographic poster", 720, 1200)
        ],
        content: ""
    },

    christmas: {
        title: "Christmas graphics",
        category: "Poster series",
        intro: "Seasonal typography and graphic compositions.",
        images: [
            image("assets/images/portfolio/christmas-series.jpg", "Christmas graphic compositions in red, green, and cream", 900, 1200),
            image("assets/images/portfolio/christmas-poster.jpg", "Christmas tree poster in cream and green", 800, 1200),
            image("assets/images/portfolio/christmas-green-poster.jpg", "Green Christmas tree poster with red and cream typography", 900, 1200)
        ],
        content: ""
    },

    "disco-ball": {
        title: "Disco Ball",
        category: "Poster study",
        intro: "A monochrome image with bright graphic accents.",
        images: [
            image("assets/images/portfolio/disco-ball.jpg", "Disco Ball poster with monochrome imagery and yellow accents", 867, 1200)
        ],
        content: ""
    },

    candy: {
        title: "Candy",
        category: "Poster study",
        intro: "Bilingual lyrics, collage, and image-making.",
        images: [
            image("assets/images/portfolio/candy.jpg", "Candy poster with a yellow banana illustration and bilingual lyrics", 1200, 1200)
        ],
        content: ""
    },

    "drink-packaging": {
        title: "Drink Packaging",
        category: "Packaging design",
        intro: "A four-piece packaging design study.",
        images: [
            image("assets/images/portfolio/packaging-0206-02.jpg", "Orange solid milk tea drink packaging design", 859, 1200),
            image("assets/images/portfolio/packaging-0206-03.jpg", "Blue matcha soy drink packaging design", 859, 1200),
            image("assets/images/portfolio/packaging-0210-04.jpg", "Pink black tea milk drink packaging design", 859, 1200),
            image("assets/images/portfolio/packaging-0210-05.jpg", "Green matcha milk drink packaging design", 859, 1200)
        ],
        content: ""
    },

    "cat-climbing-frame": {
        title: "Cat Climbing Frame",
        category: "Graphic study",
        intro: "A graphic design study for a cat climbing frame.",
        images: [
            image("assets/images/portfolio/cat-climbing-frame.jpg", "Purple cat climbing frame graphic design", 900, 1200),
            image("assets/images/portfolio/cat-climbing-frame-series.jpg", "Cat climbing frame graphic series presentation", 471, 1200),
            image("assets/images/portfolio/cat-climbing-frame-pattern.jpg", "Dot-pattern cat climbing frame poster", 800, 1200)
        ],
        content: ""
    }
};

console.assert(Object.keys(projects).length === 13, "Every portfolio project needs a detail route.");


// ===== Build the page for the project in the address =====
// One template (project.html) for every published case study. Any other id goes back to the homepage.
// To publish another project: add its id here, give it a hero above, and make its homepage card a link again.

const PUBLISHED = ["sheridan-ride", "roopy", "endpaper-talks"];

const projectId = new URLSearchParams(window.location.search).get("id");
const project = PUBLISHED.includes(projectId) ? projects[projectId] : null;
if (!project) location.replace("index.html");

const container = document.querySelector("#project-content");
const FLOWER = `<svg class="nav-flower" viewBox="-25 -25 50 50" aria-hidden="true"><circle class="c0"/><circle class="c1"/><circle class="c2"/><circle class="c3"/><circle class="c4"/><circle class="ctr"/></svg>`;
const imageTag = ({ src, alt, width, height }, extra = "") =>
    `<img src="${src}" alt="${alt}" width="${width}" height="${height}" ${extra} decoding="async">`;

if (project) {
    document.title = `${project.title} — Ashley Ma`;

    // Hero: one image fills the box; several sit side by side on a sand panel (like the homepage card).
    const hero = project.hero.length === 1
        ? imageTag(project.hero[0], 'class="cs-hero" fetchpriority="high"')
        : `<div class="cs-hero cs-hero--set">${project.hero.map((item) => imageTag(item, 'fetchpriority="high"')).join("")}</div>`;

    const category = project.category ? `<p class="cs-eyebrow">${project.category}</p>` : "";
    const facts = project.facts
        ? `<dl class="cs-info">${project.facts.map(([term, detail]) => `<div><dt>${term}</dt><dd>${detail}</dd></div>`).join("")}</dl>`
        : "";
    const prototype = project.prototype
        ? `<a class="cs-prototype" href="${project.prototype}" target="_blank" rel="noopener">Clickable prototype ↗</a>`
        : "";

    // Gallery under the intro: the first image loads first; the rest load as you scroll.
    const gallery = project.images.length
        ? `<div class="case-gallery ${project.images.length === 1 ? "gallery-one" : ""}">${project.images.map((item, index) => imageTag(item, index ? 'loading="lazy"' : "")).join("")}</div>`
        : "";

    container.innerHTML = `
        ${hero}
        <header class="cs-intro">
            ${category}
            <h1 class="cs-title">${project.title}</h1>
            <p class="cs-lede">${project.intro}</p>
            ${facts}
            ${prototype}
        </header>
        ${gallery}
        ${project.content}`;

    // ===== Sidebar + numbered section labels =====
    // Sections come from the content; if none is called "Overview", the intro is the Overview item.
    const items = [...container.querySelectorAll(".case-section")].map((section) => ({
        element: section,
        label: section.dataset.label || section.querySelector("h2").textContent
    }));
    if (!items.some(({ label }) => label === "Overview")) {
        items.unshift({ element: container.querySelector(".cs-intro"), label: "Overview", intro: true });
    }

    const nav = document.querySelector(".site-nav");
    const links = items.map(({ element, label, intro }, index) => {
        element.id ||= intro ? "overview" : label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        element.tabIndex = -1;
        if (!intro) {
            element.classList.add("cs-section");
            const eyebrow = document.createElement("p");
            eyebrow.className = "cs-eyebrow";
            eyebrow.textContent = `${String(index + 1).padStart(2, "0")} · ${label}`;
            element.prepend(eyebrow);
        }
        const link = document.createElement("a");
        link.href = `#${element.id}`;
        link.innerHTML = FLOWER;
        const text = document.createElement("span");
        text.className = "nav-text";
        text.textContent = label;
        link.append(text);
        return nav.appendChild(link);
    });
    links[0].setAttribute("aria-current", "true");

    // shortcut: IntersectionObserver only (works in every browser); native scroll-target-group is Chrome-only today.
    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        links.forEach((link) => link.hash === `#${target.id}`
            ? link.setAttribute("aria-current", "true")
            : link.removeAttribute("aria-current"));
    }), { rootMargin: "-30% 0px -60% 0px" });
    items.forEach(({ element }) => observer.observe(element));
}


// ===== "← Work" link =====
// Returns to the previous page when it was on this site; otherwise the link goes to the work list.

document.querySelector(".site-nav-back").addEventListener("click", (event) => {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
        event.preventDefault();
        history.back();
    }
});


// ===== Reduced motion =====
// GIF-style videos (autoplay, no controls) respect the "reduce motion" setting: stop them and give the viewer controls instead.

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach((video) => {
        video.removeAttribute("autoplay");
        video.pause();
        video.controls = true;
    });
}
