const roles = [
    "Frontend Developer",
    "Full Stack Developer",
    "Web Developer",
    "Python Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const changingText = document.getElementById("changing-text");

function typeEffect() {

    let currentRole = roles[roleIndex];

    if (!isDeleting) {
        changingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        changingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});


const revealElements = document.querySelectorAll(
    ".about-box, .skill-card, .project-item, .contact-right, .contact-left"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



const form = document.querySelector("form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = form.querySelectorAll('input')[0].value;
    const email = form.querySelectorAll('input')[1].value;
    const subject = form.querySelectorAll('input')[2].value;
    const message = form.querySelector("textarea").value;

    // EMPTY VALIDATION
    if (
        name.trim() === "" ||
        email.trim() === "" ||
        subject.trim() === "" ||
        message.trim() === ""
    ) {
        alert("Please fill all fields!");
        return;
    }

    // YOUR WHATSAPP NUMBER
    const phoneNumber = "918401860753";

    // MESSAGE
    const whatsappMessage =
`Hello Abdull,

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;

    // WHATSAPP LINK
    const whatsappURL =
`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // OPEN WHATSAPP
    window.open(whatsappURL, "_blank");

    // RESET FORM
    form.reset();
});


const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = "0.3s ease";
    });
});
