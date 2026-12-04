
/* ==========================================
   LOVE & CARE
   11TH ANNIVERSARY EDITION
   COMPLETE JAVASCRIPT
========================================== */

/* ------------------------------------------
   1. SETTINGS
------------------------------------------ */

const HOST_PASSWORD = "Loveisextreme";
const MOVIE_PASSWORD = "LOVE BURST";

const clueCodes = [
    "4827",
    "9061",
    "3158",
    "7429",
    "1684",
    "5930",
    "8271",
    "4603",
    "2195",
    "6742",
    "9381",
    "2516",
    "8054",
    "3972"
];

const defaultLocations = [
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "Find your next clue at the place chosen by your host.",
    "LOVE BURST"
];

/* ------------------------------------------
   2. APP STATE
------------------------------------------ */

let locations = [...defaultLocations];

let accepted = JSON.parse(
    localStorage.getItem("lc_accepted") || "[]"
);

let unlockedLocations = JSON.parse(
    localStorage.getItem("lc_revealed") || "[]"
);

let selectedClue = null;
let photos = [];
let currentPhoto = 0;
let movieTimer = null;

let audioContext = null;
let musicPlaying = false;
let musicTimer = null;
let musicStep = 0;

/* ------------------------------------------
   3. ELEMENTS
------------------------------------------ */

const clueGrid = document.getElementById("clueGrid");

const passwordPanel = document.getElementById("passwordPanel");
const passwordTitle = document.getElementById("passwordTitle");
const passwordDescription = document.getElementById("passwordDescription");
const cluePassword = document.getElementById("cluePassword");
const passwordMessage = document.getElementById("passwordMessage");

const locationPanel = document.getElementById("locationPanel");
const locationMessage = document.getElementById("locationMessage");

const movieGate = document.getElementById("movieGate");
const movieSection = document.getElementById("movieSection");

const hostLogin = document.getElementById("hostLogin");
const hostPanel = document.getElementById("hostPanel");

const photoStage = document.getElementById("photoStage");
const photoCounter = document.getElementById("photoCounter");

/* ------------------------------------------
   4. SAVE DATA
------------------------------------------ */

function saveProgress() {
    localStorage.setItem(
        "lc_accepted",
        JSON.stringify(accepted)
    );

    localStorage.setItem(
        "lc_revealed",
        JSON.stringify(unlockedLocations)
    );
}

function saveLocations() {
    localStorage.setItem(
        "lc_locations",
        JSON.stringify(locations)
    );
}

/* ------------------------------------------
   5. LOAD SAVED LOCATIONS
------------------------------------------ */

const savedLocations = localStorage.getItem("lc_locations");

if (savedLocations) {
    try {
        const parsed = JSON.parse(savedLocations);

        if (
            Array.isArray(parsed) &&
            parsed.length === 14 &&
            parsed.every(item => typeof item === "string")
        ) {
            locations = parsed;
        }
    } catch (error) {
        console.error("Could not load saved locations.", error);
    }
}

/* ------------------------------------------
   6. CREATE 14 CLUE CARDS
------------------------------------------ */

function createClues() {
    clueGrid.innerHTML = "";

    for (let i = 0; i < 14; i++) {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "clue-card";

        if (accepted.includes(i)) {
            card.classList.add("completed");
        }

        card.innerHTML = `
            <span class="clue-number">${i + 1}</span>
            <span class="clue-label">TAP TO OPEN</span>
        `;

        card.addEventListener("click", () => {
            handleClueClick(i);
        });

        clueGrid.appendChild(card);
    }
}

/* ------------------------------------------
   7. CLUE CLICK SYSTEM
------------------------------------------ */

function hideAllPanels() {
    passwordPanel.classList.add("hidden");
    locationPanel.classList.add("hidden");
    movieGate.classList.add("hidden");
}

function handleClueClick(index) {
    selectedClue = index;

    hideAllPanels();

    if (unlockedLocations.includes(index)) {
        revealLocation(index);
        return;
    }

    if (accepted.includes(index)) {
        showSecondTapMessage(index);
        return;
    }

    showPasswordPanel(index);
}

function showPasswordPanel(index) {
    passwordTitle.textContent =
        `ENTER CLUE ${index + 1} PASSWORD`;

    passwordDescription.textContent =
        "Enter the password written on your physical clue card.";

    cluePassword.value = "";
    passwordMessage.textContent = "";

    passwordPanel.classList.remove("hidden");

    passwordPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    cluePassword.focus();
}

function showSecondTapMessage(index) {
    if (index === 13) {
        movieGate.classList.remove("hidden");

        movieGate.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }

    revealLocation(index);
}

/* ------------------------------------------
   8. CHECK CLUE PASSWORD
------------------------------------------ */

document.getElementById("cluePasswordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (selectedClue === null) return;

        const entered = cluePassword.value.trim();

        if (entered === clueCodes[selectedClue]) {

            if (!accepted.includes(selectedClue)) {
                accepted.push(selectedClue);
            }

            saveProgress();
            createClues();

            passwordMessage.textContent =
                "✓ Correct password! Now tap the same clue number again.";

            passwordMessage.style.color = "#00ffa6";

        } else {

            passwordMessage.textContent =
                "❌ Pls try again!";

            passwordMessage.style.color = "#ff3864";
        }
    });

/* ------------------------------------------
   9. REVEAL HIDING PLACE
------------------------------------------ */

function revealLocation(index) {
    hideAllPanels();

    if (index === 13) {
        movieGate.classList.remove("hidden");

        movieGate.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }

    locationMessage.textContent =
        locations[index] || "Your host has not entered this hiding place yet.";

    locationPanel.classList.remove("hidden");

    unlockedLocations.push(index);

    saveProgress();
    createClues();

    locationPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* ------------------------------------------
   10. CLOSE AND BACK BUTTONS
------------------------------------------ */

document.getElementById("closePassword")
    .addEventListener("click", () => {
        passwordPanel.classList.add("hidden");
        selectedClue = null;
    });

document.getElementById("backToClues")
    .addEventListener("click", () => {
        locationPanel.classList.add("hidden");

        document.getElementById("treasureSection")
            .scrollIntoView({ behavior: "smooth" });
    });

/* ------------------------------------------
   11. MOVIE PASSWORD
------------------------------------------ */

document.getElementById("moviePasswordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const entered = document
            .getElementById("moviePassword")
            .value
            .trim();

        if (entered.toUpperCase() === MOVIE_PASSWORD) {

            movieGate.classList.add("hidden");
            movieSection.classList.remove("hidden");

            movieSection.scrollIntoView({
                behavior: "smooth"
            });

            showPhoto();

        } else {

            document.getElementById("movieMessage").textContent =
                "❌ Wrong password! Please try again.";
        }
    });

/* ------------------------------------------
   12. HOST LOGIN
------------------------------------------ */

document.getElementById("openHostSetup")
    .addEventListener("click", () => {

        hostLogin.classList.remove("hidden");

        hostLogin.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

document.getElementById("closeHostLogin")
    .addEventListener("click", () => {
        hostLogin.classList.add("hidden");
    });

document.getElementById("hostLoginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const entered = document
            .getElementById("hostPassword")
            .value;

        if (entered === HOST_PASSWORD) {

            hostLogin.classList.add("hidden");
            hostPanel.classList.remove("hidden");

            document.getElementById("hostPassword").value = "";

            createHostSettings();

            hostPanel.scrollIntoView({
                behavior: "smooth"
            });

        } else {

            document.getElementById("hostLoginMessage").textContent =
                "❌ Incorrect host password.";
        }
    });

document.getElementById("closeHostPanel")
    .addEventListener("click", () => {
        hostPanel.classList.add("hidden");
    });

/* ------------------------------------------
   13. HOST CLUE SETTINGS
------------------------------------------ */

function createHostSettings() {
    const settings = document.getElementById("hostClueSettings");

    settings.innerHTML = "";

    for (let i = 0; i < 14; i++) {

        const item = document.createElement("div");

        item.className = "host-clue-setting";

        const heading = document.createElement("h4");
        heading.textContent = `CLUE ${i + 1}`;

        const input = document.createElement("input");

        input.type = "text";
        input.id = `location-${i}`;
        input.placeholder = "Enter the hiding place";
        input.value = locations[i];

        item.appendChild(heading);
        item.appendChild(input);

        settings.appendChild(item);
    }
}

/* ------------------------------------------
   14. SAVE HIDING PLACES
------------------------------------------ */

document.getElementById("saveLocations")
    .addEventListener("click", () => {

        for (let i = 0; i < 14; i++) {
            const input = document.getElementById(`location-${i}`);

            if (input) {
                locations[i] = input.value.trim();
            }
        }

        saveLocations();

        alert("💖 Your hiding places have been saved!");
    });

/* ------------------------------------------
   15. UPLOAD PHOTOS
------------------------------------------ */

document.getElementById("photoUpload")
    .addEventListener("change", function() {

        const files = Array.from(this.files || []);

        photos.forEach(photo => {
            URL.revokeObjectURL(photo);
        });

        photos = files
            .filter(file => file.type.startsWith("image/"))
            .map(file => URL.createObjectURL(file));

        currentPhoto = 0;

        document.getElementById("uploadStatus").textContent =
            `${photos.length} photo(s) selected!`;

        showPhoto();
    });

/* ------------------------------------------
   16. DISPLAY PHOTO
------------------------------------------ */

function showPhoto() {
    if (!photos.length) {

        photoStage.innerHTML = `
            <p class="empty-movie">
                Upload your family photos in Host Setup first.
            </p>
        `;

        photoCounter.textContent = "0 / 0";

        return;
    }

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    photoStage.innerHTML = "";

    const img = document.createElement("img");

    img.src = photos[currentPhoto];
    img.alt = `Anniversary memory ${currentPhoto + 1}`;

    photoStage.appendChild(img);

    photoCounter.textContent =
        `${currentPhoto + 1} / ${photos.length}`;
}

/* ------------------------------------------
   17. MOVIE CONTROLS
------------------------------------------ */

function stopMovie() {
    if (movieTimer) {
        clearInterval(movieTimer);
        movieTimer = null;
    }
}

function nextPhoto() {
    if (!photos.length) return;

    currentPhoto++;
    showPhoto();
}

function previousPhoto() {
    if (!photos.length) return;

    currentPhoto--;
    showPhoto();
}

document.getElementById("nextPhoto")
    .addEventListener("click", nextPhoto);

document.getElementById("previousPhoto")
    .addEventListener("click", previousPhoto);

document.getElementById("playMovie")
    .addEventListener("click", () => {

        if (!photos.length) {
            alert("Please upload photos first!");
            return;
        }

        stopMovie();

        showPhoto();

        movieTimer = setInterval(() => {
            nextPhoto();
        }, 4000);
    });

document.getElementById("pauseMovie")
    .addEventListener("click", stopMovie);

document.getElementById("previewMovie")
    .addEventListener("click", () => {

        hostPanel.classList.add("hidden");
        movieSection.classList.remove("hidden");

        movieSection.scrollIntoView({
            behavior: "smooth"
        });

        showPhoto();
    });

/* ------------------------------------------
   18. ORIGINAL LOVE MUSIC
   Generated instrumental melody
------------------------------------------ */

const melody = [
    [261.63, 329.63, 392.00],
    [293.66, 349.23, 440.00],
    [220.00, 261.63, 329.63],
    [196.00, 246.94, 293.66],
    [261.63, 329.63, 392.00],
    [349.23, 440.00, 523.25],
    [293.66, 369.99, 440.00],
    [261.63, 329.63, 392.00]
];

function playNote(frequency, startTime, duration, volume) {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.exponentialRampToValueAtTime(
        volume,
        startTime + 0.12
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.05);
}

function playMusicBar() {
    if (!musicPlaying || !audioContext) return;

    const chord = melody[musicStep % melody.length];

    const now = audioContext.currentTime;

    chord.forEach((frequency, index) => {
        playNote(
            frequency,
            now + index * 0.035,
            2.5,
            0.055
        );
    });

    playNote(
        chord[1] * 2,
        now + 0.7,
        1.5,
        0.025
    );

    musicStep++;

    musicTimer = setTimeout(playMusicBar, 2500);
}

async function toggleMusic() {
    const button = document.getElementById("musicButton");
    const status = document.getElementById("musicStatus");

    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            status.textContent = "Audio is not supported in this browser.";
            return;
        }

        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        await audioContext.resume();
    }

    if (musicPlaying) {

        musicPlaying = false;
        clearTimeout(musicTimer);

        button.textContent = "🎵 PLAY LOVE MUSIC";
        status.textContent = "Music is paused";

    } else {

        musicPlaying = true;

        button.textContent = "⏸ PAUSE LOVE MUSIC";
        status.textContent = "♪ Playing original love music";

        playMusicBar();
    }
}

document.getElementById("musicButton")
    .addEventListener("click", toggleMusic);

/* ------------------------------------------
   19. FLOATING HEARTS
------------------------------------------ */

function createHeart() {
    const container = document.getElementById("floatingHearts");

    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = "♥";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 25) + "px";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 800);

/* ------------------------------------------
   20. START WEBSITE
------------------------------------------ */

createClues();

console.log("💖 LOVE & CARE - 11th Anniversary Edition loaded!");
