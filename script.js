
const slides = document.querySelectorAll(".slide");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

// Create navigation dots
slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Display selected slide
function showSlide(index) {

    currentSlide = Math.max(
        0,
        Math.min(index, slides.length - 1)
    );

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
        dots[i].classList.toggle("active", i === currentSlide);
    });

    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    }

});

// Start presentation
showSlide(0);
