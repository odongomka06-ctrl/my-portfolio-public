const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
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

// Phase 8.1: Premium Loading Screen Controller
const loadingScreen = document.getElementById("loadingScreen");

const hideLoadingScreen = function () {
    window.setTimeout(function () {
        if (loadingScreen) {
            loadingScreen.classList.add("hidden");
        }
    }, 700);
};

if (document.readyState === "complete") {
    hideLoadingScreen();
} else {
    window.addEventListener("load", hideLoadingScreen, { once: true });
}


// Phase 8.2: Live Clock and Dynamic Greeting

const digitalClock = document.getElementById("digitalClock");
const digitalDate = document.getElementById("digitalDate");
const dynamicGreeting = document.getElementById("dynamicGreeting");

function updateLiveDashboard() {
    const now = new Date();

    const timeOptions = {
        timeZone: "Africa/Kampala",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    };

    const dateOptions = {
        timeZone: "Africa/Kampala",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const kampalaHour = Number(
        new Intl.DateTimeFormat("en-GB", {
            timeZone: "Africa/Kampala",
            hour: "2-digit",
            hourCycle: "h23"
        }).format(now)
    );

    if (digitalClock) {
        digitalClock.textContent =
            new Intl.DateTimeFormat("en-GB", timeOptions).format(now);
    }

    if (digitalDate) {
        digitalDate.textContent =
            new Intl.DateTimeFormat("en-GB", dateOptions).format(now);
    }

    if (dynamicGreeting) {
        let greeting = "GOOD EVENING";

        if (kampalaHour < 12) {
            greeting = "GOOD MORNING";
        } else if (kampalaHour < 17) {
            greeting = "GOOD AFTERNOON";
        }

        dynamicGreeting.textContent = greeting;
    }
}

updateLiveDashboard();
window.setInterval(updateLiveDashboard, 1000);


// Phase 8.3: Interactive Technology Explorer

const technologyData = {
    python: {
        name: "Python",
        category: "PROGRAMMING LANGUAGE",
        description: "Exploring Python programming, logical thinking, problem-solving and automation."
    },
    java: {
        name: "Java",
        category: "OBJECT-ORIENTED PROGRAMMING",
        description: "Learning Java syntax, object-oriented programming principles and application development."
    },
    c: {
        name: "C",
        category: "SYSTEMS PROGRAMMING",
        description: "Studying programming fundamentals, memory concepts and low-level computer operations."
    },
    cpp: {
        name: "C++",
        category: "GENERAL-PURPOSE PROGRAMMING",
        description: "Exploring object-oriented programming, structured development and performance-oriented applications."
    },
    html: {
        name: "HTML5",
        category: "WEB STRUCTURE",
        description: "Building structured web pages using modern HTML elements and semantic markup."
    },
    css: {
        name: "CSS3",
        category: "WEB DESIGN",
        description: "Creating responsive layouts, visual effects, animations and polished user interfaces."
    },
    javascript: {
        name: "JavaScript",
        category: "WEB INTERACTIVITY",
        description: "Developing interactive web features, dynamic content and browser-based functionality."
    },
    git: {
        name: "Git",
        category: "VERSION CONTROL",
        description: "Tracking code changes, managing development history and maintaining project versions."
    },
    github: {
        name: "GitHub",
        category: "CODE HOSTING & COLLABORATION",
        description: "Hosting repositories, managing projects and publishing development work."
    },
    termux: {
        name: "Termux",
        category: "ANDROID DEVELOPMENT ENVIRONMENT",
        description: "Using a Linux-like terminal environment on Android for programming, command-line tools and development."
    }
};

const technologyButtons = document.querySelectorAll(".technology-btn");
const technologyLabel = document.getElementById("technologyLabel");
const technologyName = document.getElementById("technologyName");
const technologyDescription = document.getElementById("technologyDescription");

technologyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedTechnology = technologyData[button.dataset.tech];

        if (!selectedTechnology) return;

        technologyButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        technologyLabel.textContent = selectedTechnology.category;
        technologyName.textContent = selectedTechnology.name;
        technologyDescription.textContent = selectedTechnology.description;
    });

    button.setAttribute(
        "aria-pressed",
        button.classList.contains("active") ? "true" : "false"
    );
});

// Phase 8.4: Persistent Dark and Light Theme Controller

(function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) return;

    let savedTheme = "dark";

    try {
        const storedTheme = localStorage.getItem("portfolio-theme");

        if (storedTheme === "light" || storedTheme === "dark") {
            savedTheme = storedTheme;
        }
    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;

        const isLight = theme === "light";

        themeToggle.textContent = isLight ? "☾" : "☀";
        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );
        themeToggle.setAttribute(
            "title",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );
        themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    applyTheme(savedTheme);

    themeToggle.addEventListener("click", function () {
        const nextTheme =
            root.dataset.theme === "dark" ? "light" : "dark";

        applyTheme(nextTheme);

        try {
            localStorage.setItem("portfolio-theme", nextTheme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    });
})();
