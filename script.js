/* =========================================================
   PAWAN.DEV
   CYBERSECURITY PORTFOLIO ENGINE
   ========================================================= */


/* =========================================================
   INITIAL BOOT SCREEN
   ========================================================= */

const bootScreen =
    document.getElementById("bootScreen");

const bootProgress =
    document.getElementById("bootProgress");

const bootPercent =
    document.getElementById("bootPercent");


let bootValue = 0;


const bootInterval = setInterval(() => {

    bootValue += Math.floor(Math.random() * 7) + 3;

    if (bootValue >= 100) {

        bootValue = 100;

        clearInterval(bootInterval);

        setTimeout(() => {

            bootScreen.classList.add("hide");

        }, 500);

    }


    bootProgress.style.width =
        bootValue + "%";


    bootPercent.textContent =
        bootValue + "%";


}, 80);



/* =========================================================
   HERO TYPING EFFECT
   ========================================================= */

const roleText =
    document.getElementById("roleText");


const roles = [

    "CYBER SECURITY STUDENT",

    "VAPT ENTHUSIAST",

    "WEB SECURITY LEARNER",

    "SECURITY-MINDED BUILDER"

];


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeRole() {

    if (!roleText) return;


    const currentRole =
        roles[roleIndex];


    if (!deleting) {

        roleText.textContent =
            currentRole.substring(
                0,
                characterIndex
            );

        characterIndex++;


        if (
            characterIndex >
            currentRole.length
        ) {

            deleting = true;

            setTimeout(
                typeRole,
                1500
            );

            return;

        }

        setTimeout(
            typeRole,
            85
        );


    } else {

        roleText.textContent =
            currentRole.substring(
                0,
                characterIndex
            );

        characterIndex--;


        if (characterIndex < 0) {

            characterIndex = 0;

            deleting = false;

            roleIndex++;

            if (
                roleIndex >= roles.length
            ) {

                roleIndex = 0;

            }

            setTimeout(
                typeRole,
                400
            );

            return;

        }

        setTimeout(
            typeRole,
            45
        );

    }

}


setTimeout(
    typeRole,
    1800
);



/* =========================================================
   SCROLL PROGRESS
   ========================================================= */

const scrollProgress =
    document.getElementById(
        "scrollProgress"
    );


window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            window.scrollY;


        const documentHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        const percentage =
            (scrollTop /
                documentHeight) *
            100;


        scrollProgress.style.width =
            percentage + "%";

    },
    {
        passive: true
    }
);



/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );


const navigation =
    document.getElementById(
        "navigation"
    );


menuToggle.addEventListener(
    "click",
    () => {

        navigation.classList.toggle(
            "open"
        );

    }
);


document
    .querySelectorAll("#navigation a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navigation.classList.remove(
                    "open"
                );

            }
        );

    });



/* =========================================================
   SECTION TYPING ENGINE
   ========================================================= */

function typeHeading(
    element,
    text,
    speed = 75
) {

    return new Promise(resolve => {

        element.textContent = "";

        let index = 0;


        const cursor =
            document.createElement("span");

        cursor.className =
            "heading-cursor";

        cursor.textContent =
            "_";


        element.appendChild(
            cursor
        );


        function write() {

            if (
                index <
                text.length
            ) {

                cursor.before(
                    text[index]
                );

                index++;

                setTimeout(
                    write,
                    speed
                );

            } else {

                resolve();

            }

        }


        write();

    });

}



/* =========================================================
   CONTENT MOVIE-TYPE REVEAL
   ========================================================= */

function animateContent(section) {

    const elements =
        section.querySelectorAll(
            ".typing-content p, " +
            ".skill-card, " +
            ".featured-project, " +
            ".project-card, " +
            ".security-point, " +
            ".security-terminal, " +
            ".security-journey, " +
            ".contact-terminal, " +
            ".stat-card"
        );


    elements.forEach(
        (element, index) => {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(20px)";


            setTimeout(() => {

                element.style.transition =
                    "opacity .55s ease, transform .55s ease";


                element.style.opacity = "1";

                element.style.transform =
                    "translateY(0)";


            }, 1300 + index * 130);

        }
    );

}



/* =========================================================
   SECTION OBSERVER
   ========================================================= */

const sectionObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    !entry.isIntersecting
                ) return;


                const section =
                    entry.target;


                if (
                    section.classList.contains(
                        "active"
                    )
                ) return;


                section.classList.add(
                    "active"
                );


                const heading =
                    section.querySelector(
                        ".typing-heading"
                    );


                if (heading) {

                    const text =
                        heading.dataset.text;


                    setTimeout(
                        () => {

                            typeHeading(
                                heading,
                                text
                            );

                        },
                        1250
                    );

                }


                animateContent(
                    section
                );


            });

        },
        {
            threshold: 0.18
        }
    );


document
    .querySelectorAll(
        ".hacker-section"
    )
    .forEach(section => {

        sectionObserver.observe(
            section
        );

    });



/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        "nav a[data-section]"
    );


const activeSectionObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    !entry.isIntersecting
                ) return;


                navLinks.forEach(
                    link => {

                        link.classList.toggle(
                            "active",
                            link.dataset.section ===
                            entry.target.id
                        );

                    }
                );

            });

        },
        {
            rootMargin:
                "-35% 0px -55% 0px"
        }
    );


sections.forEach(section => {

    activeSectionObserver.observe(
        section
    );

});



/* =========================================================
   TERMINAL HOVER EFFECT
   ========================================================= */

document
    .querySelectorAll(
        ".skill-card, " +
        ".project-card, " +
        ".stat-card, " +
        ".security-point"
    )
    .forEach(card => {

        card.addEventListener(
            "mouseenter",
            () => {

                card.style.boxShadow =
                    "0 0 25px rgba(125,255,157,.07)";

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.boxShadow =
                    "";

            }
        );

    });



/* =========================================================
   MOUSE GLOW
   ========================================================= */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            event.clientX /
            window.innerWidth *
            100;


        const y =
            event.clientY /
            window.innerHeight *
            100;


        document.documentElement.style
            .setProperty(
                "--mouse-x",
                x + "%"
            );


        document.documentElement.style
            .setProperty(
                "--mouse-y",
                y + "%"
            );

    }
);