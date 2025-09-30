// Background Music Controls
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", function() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = "🔇 Pause Music";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🎵 Play Music";
    }
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        darkModeToggle.textContent = "☀️";
    } else {
        darkModeToggle.textContent = "🌙";
    }
});

// Contact Form Message
document.getElementById("barbieForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let formMessage = document.getElementById("formMessage");
    formMessage.textContent = "🎀 Thank you! Your message has been sent. 🎀";
    formMessage.style.color = "#fff";
    formMessage.style.fontSize = "18px";

    // Clear form after submission
    setTimeout(() => {
        formMessage.textContent = "";
        document.getElementById("barbieForm").reset();
    }, 3000);
});