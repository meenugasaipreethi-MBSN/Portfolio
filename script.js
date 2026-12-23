// ===============================
// Typing Effect
// ===============================

const typingElement = document.getElementById("typing");

const titles = [
    "Python Full Stack Developer",
    "AI Application Engineer",
    "Creator @ DualDesk Careers",
    "Google DigiPivot 2026 Scholar"
];

if (typingElement) {
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        typingElement.textContent = titles[0];
    } else {
        function typeEffect() {
            const currentTitle = titles[titleIndex];

            if (!isDeleting) {
                charIndex += 1;
                typingElement.textContent = currentTitle.substring(0, charIndex);
            } else {
                charIndex -= 1;
                typingElement.textContent = currentTitle.substring(0, charIndex);
            }

            let delay = isDeleting ? 38 : 78;

            if (!isDeleting && charIndex === currentTitle.length) {
                isDeleting = true;
                delay = 1800;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                delay = 320;
            }

            window.setTimeout(typeEffect, delay);
        }

        typingElement.textContent = "";
        typeEffect();
    }
}

// ===============================
// Theme Toggle (Dark Default + Persisted)
// ===============================

const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light", isLight);

    if (themeBtn) {
        const icon = themeBtn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-sun", !isLight);
            icon.classList.toggle("fa-moon", isLight);
        }
        themeBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
        themeBtn.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
    }
}

try {
    const savedTheme = localStorage.getItem("msp-theme");
    applyTheme(savedTheme === "light" ? "light" : "dark");
} catch {
    applyTheme("dark");
}

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
        applyTheme(nextTheme);
        try {
            localStorage.setItem("msp-theme", nextTheme);
        } catch {
            // Storage unavailable; theme still applies for this session.
        }
    });
}

// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    if (!navLinks || !menuBtn) return;
    navLinks.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    const icon = menuBtn.querySelector("i");
    if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        const icon = menuBtn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (!navLinks.classList.contains("active")) return;
        if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });
}

// ===============================
// Header Scroll State, Active Nav Link & Scroll-to-Top
// ===============================

const header = document.getElementById("header");
const scrollBtn = document.getElementById("scrollTop");
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navAnchors = Array.from(document.querySelectorAll(".nav-link"));

function updateScrollUI() {
    const scrollY = window.scrollY;

    if (header) {
        header.classList.toggle("scrolled", scrollY > 40);
    }

    if (scrollBtn) {
        scrollBtn.classList.toggle("visible", scrollY > 420);
    }

    if (sections.length && navAnchors.length) {
        const marker = scrollY + 180;
        let currentId = sections[0].id;

        for (const section of sections) {
            if (marker >= section.offsetTop) {
                currentId = section.id;
            }
        }

        navAnchors.forEach((anchor) => {
            const href = anchor.getAttribute("href");
            anchor.classList.toggle("active", href === `#${currentId}`);
        });
    }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===============================
// Subtle Scroll Reveal
// ===============================

const revealItems = Array.from(document.querySelectorAll(".reveal"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealItems.length && "IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove("is-waiting");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -32px 0px"
        }
    );

    revealItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.95) {
            el.classList.add("is-waiting");
            observer.observe(el);
        }
    });
}