const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Animated typing effect
const words = [
    "Developer",
    "Student",
    "Programmer",
    "Technology Enthusiast",
    "Software Engineer"
];

const typingText = document.getElementById("typingText");

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, characterIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Interactive Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project[data-category]");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        projectCards.forEach(function (project) {
            const matches =
                selectedFilter === "all" ||
                project.dataset.category === selectedFilter;

            project.hidden = !matches;
        });
    });
});


// Automatic Active Navigation
const pageSections = document.querySelectorAll("main section[id]");
const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            sectionLinks.forEach(function (link) {
                const isActive = link.getAttribute("href") === "#" + entry.target.id;

                link.classList.toggle("active", isActive);

                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }
    });
}, {
    rootMargin: "-20% 0px -65% 0px",
    threshold: 0
});

pageSections.forEach(function (section) {
    sectionObserver.observe(section);
});


// Phase 7: Scroll Reveal Controller
const revealElements = document.querySelectorAll(
    ".section, .about-card, .skill-category, .development-card, .roadmap-item, .project, .contact-card"
);

if ("IntersectionObserver" in window) {
    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });
}

// Phase 7: Back-to-Top Controller
const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", function () {
        backToTopButton.classList.toggle("visible", window.scrollY > 450);
    }, { passive: true });
}
