// AUTOMATIC YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SCROLL REVEAL ANIMATION

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.15
    }
);

reveals.forEach((element) => {
    observer.observe(element);
});


// CUSTOM MOUSE CURSOR

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

const finePointer = window.matchMedia(
    "(pointer: fine)"
);

if (finePointer.matches) {
    document.addEventListener("mousemove", (event) => {
        document.body.classList.add("cursor-ready");

        dot.style.left = event.clientX + "px";
        dot.style.top = event.clientY + "px";

        ring.animate(
            {
                left: event.clientX + "px",
                top: event.clientY + "px"
            },
            {
                duration: 400,
                fill: "forwards"
            }
        );
    });

    document.querySelectorAll(
        "a, button, .skill-card, .project-card"
    ).forEach((element) => {
        element.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-hover");
        });
    });

    document.addEventListener("mousedown", () => {
        document.body.classList.add("cursor-click");
    });

    document.addEventListener("mouseup", () => {
        document.body.classList.remove("cursor-click");
    });

    document.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-ready");
    });
}


// ACTIVE NAVIGATION

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});