
/* =========================================
   1. SELECT ELEMENTS
========================================= */

const html = document.documentElement;

const themeBtn = document.getElementById("themeBtn");
const languageBtn = document.getElementById("languageBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


/* =========================================
   2. DARK / LIGHT MODE
========================================= */

// Previous theme load
const savedTheme = localStorage.getItem("kafi-theme");

if (savedTheme) {
    html.dataset.theme = savedTheme;
}

// Theme toggle
themeBtn.addEventListener("click", () => {

    const currentTheme = html.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    html.dataset.theme = newTheme;

    localStorage.setItem("kafi-theme", newTheme);

});


/* =========================================
   3. BANGLA / ENGLISH LANGUAGE
========================================= */

let currentLanguage =
    localStorage.getItem("kafi-language") || "en";


function changeLanguage(language) {

    currentLanguage = language;

    html.lang = language;

    const elements = document.querySelectorAll(
        "[data-en][data-bn]"
    );

    elements.forEach(element => {

        element.textContent =
            element.dataset[language];

    });

    languageBtn.textContent =
        language === "en" ? "বাংলা" : "English";

    localStorage.setItem(
        "kafi-language",
        language
    );

}


// Language toggle
languageBtn.addEventListener("click", () => {

    const newLanguage =
        currentLanguage === "en" ? "bn" : "en";

    changeLanguage(newLanguage);

});

// Load saved language
changeLanguage(currentLanguage);


/* =========================================
   4. MOBILE NAVIGATION
========================================= */

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuBtn.setAttribute(
        "aria-expanded",
        isOpen
    );

});


// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Close menu when clicking outside
document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        navLinks.classList.remove("open");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* =========================================
   5. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


/* =========================================
   6. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navigationLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") ===
                    `#${entry.target.id}`
                );

            });

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {

    observer.observe(section);

});


/* =========================================
   7. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const subject = formData.get("subject").trim();

    const message = formData.get("message").trim();


    // Check empty fields
    if (!name || !email || !subject || !message) {

        formNote.textContent =
            "Please fill in all fields.";

        return;

    }


    // Replace with your own email address
    const receiver = "abdullacst11@gmail.com";


    // Prepare email message
    const emailBody = `
Name: ${name}

Email: ${email}

Message:

${message}
`;


    const mailtoLink =
        `mailto:${receiver}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(emailBody)}`;


    // Open email application
    window.location.href = mailtoLink;

});


/* =========================================
   8. CONSOLE MESSAGE
========================================= */

console.log("Kafi Portfolio Loaded Successfully!");

/* =========================================
   9. SKILLS PROGRESS ANIMATION
========================================= */

const skillsSection = document.getElementById("skills");

const skillBars = document.querySelectorAll(
    ".skill-progress-fill"
);

const skillsObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                skillBars.forEach(bar => {

                    const level = bar.dataset.level;

                    bar.style.width = `${level}%`;

                });

                skillsObserver.unobserve(skillsSection);

            }

        });

    },
    {
        threshold: 0.25
    }
);

if (skillsSection) {

    skillsObserver.observe(skillsSection);

}