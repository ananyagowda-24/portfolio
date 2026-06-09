/* =========================
   AOS ANIMATION
========================= */

AOS.init({
    duration: 1000,
    once: true
});


/* =========================
   TYPING EFFECT
========================= */

const typingText =
"MCA Student & Aspiring Software Developer";

let index = 0;

function typeEffect() {

    if (index < typingText.length) {

        document.getElementById("typing").innerHTML +=
            typingText.charAt(index);

        index++;

        setTimeout(typeEffect, 80);
    }
}

window.onload = typeEffect;


/* =========================
   CONTACT FORM
========================= */

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank you for contacting me! I will get back to you soon."
    );

    this.reset();
});


/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
document.getElementById("topBtn");

window.onscroll = function(){

    if (
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
    ) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }
};

topBtn.addEventListener("click", function(){

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".counter");

const speed = 100;

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const count =
        +counter.innerText;

        const increment =
        target / speed;

        if(count < target){

            counter.innerText =
            Math.ceil(count + increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;
        }

    };

    updateCounter();

});


/* =========================
   PARTICLES JS
========================= */

particlesJS("particles-js", {

    particles: {

        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.3,
            width: 1
        },

        move: {
            enable: true,
            speed: 2
        }

    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "repulse"
            },

            onclick: {
                enable: true,
                mode: "push"
            }

        },

        modes: {

            repulse: {
                distance: 100
            },

            push: {
                particles_nb: 4
            }

        }

    },

    retina_detect: true

});


/* =========================
   NAVBAR ACTIVE LINK
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 120;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){
            link.classList.add("active");
        }

    });

});


/* =========================
   FLOATING SKILL EFFECT
========================= */

const skillCards =
document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-10px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0px) scale(1)";

    });

});
/* =========================
   CERTIFICATE IMAGE POPUP
========================= */

function openImage(src){

    document.getElementById("imageModal").style.display = "flex";

    document.getElementById("modalImg").src = src;

}

function closeImage(){

    document.getElementById("imageModal").style.display = "none";

}