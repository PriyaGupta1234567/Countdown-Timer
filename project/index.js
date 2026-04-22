document.addEventListener("DOMContentLoaded", () => {

    // ===== GLOBAL VARIABLES =====
    let endDate = "";
    let timer = null;
    let lastValues = [0, 0, 0, 0];

    const inputs = document.querySelectorAll(".col input");
    const toggleBtn = document.getElementById("theme-toggle");
    const alarmSound = document.getElementById("alarm-sound");

    // ===== START COUNTDOWN =====
    window.startCountdown = function () {
        const userInput = document.getElementById("user-date").value;

        if (!userInput) {
            alert("Please select date and time");
            return;
        }

        endDate = userInput;
        document.getElementById("end-date").innerText = endDate;

        // clear previous timer
        if (timer !== null) {
            clearInterval(timer);
        }

        clock();
        timer = setInterval(clock, 1000);
    };

    // ===== CLOCK FUNCTION =====
    function clock() {
        const end = new Date(endDate);
        const now = new Date();

        const diff = (end - now) / 1000;

        // TIME OVER
        if (diff <= 0) {
            inputs.forEach(input => input.value = 0);

            // 🔊 Play sound
            if (alarmSound) {
                alarmSound.play();
            }

            clearInterval(timer);
            return;
        }

        // CALCULATE TIME
        const values = [
            Math.floor(diff / 3600 / 24),
            Math.floor((diff / 3600) % 24),
            Math.floor((diff / 60) % 60),
            Math.floor(diff % 60)
        ];

        // ANIMATION ON CHANGE
        inputs.forEach((input, i) => {
            if (values[i] !== lastValues[i]) {
                input.classList.add("flash");
                setTimeout(() => input.classList.remove("flash"), 300);
            }
            input.value = values[i];
        });

        lastValues = values;
    }

    // ===== DARK / LIGHT MODE =====
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");

            toggleBtn.innerText =
                document.body.classList.contains("dark") ? "☀️" : "🌙";
        });
    }

    // ===== RESET FUNCTION =====
    window.resetTimer = function () {
        clearInterval(timer);
        timer = null;

        endDate = "";

        inputs.forEach(input => input.value = 0);

        document.getElementById("end-date").innerText = "Select date & time";

        localStorage.removeItem("countdownDate");
        localStorage.removeItem("eventName");
    };

    // ===== PARTICLES BACKGROUND =====
    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: 80 },
                size: { value: 3 },
                move: { speed: 2 },
                line_linked: { enable: true },
            }
        });
    }

});