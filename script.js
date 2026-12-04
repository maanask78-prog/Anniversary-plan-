
/* =========================================
   LOVE & CARE
   11TH ANNIVERSARY WEBSITE
========================================= */

const HOST_PASSWORD = "Loveisextreme";
const MOVIE_PASSWORD = "LOVE BURST";

const cluePasswords = [
  "4827", "9061", "3158", "7429",
  "1684", "5930", "8271", "4603",
  "2195", "6742", "9381", "2516",
  "8054", "3972"
];

const defaultLocations = [
  "Near the place where shoes are kept.",
  "Look where the family keeps its books.",
  "Check near the dining table.",
  "Look close to the place where we relax.",
  "Find the next clue near a mirror.",
  "Check the place where cups are kept.",
  "Look near the television area.",
  "Find the next clue near a family photo.",
  "Check near the place where bags are kept.",
  "Look where we keep stationery.",
  "Find the next clue near a bedroom door.",
  "Check near the place where snacks are kept.",
  "Look near the place where we gather together.",
  "Your final surprise is ready. Return to the tablet!"
];

const captions = [
  "Every little moment became a beautiful memory. ❤️",
  "Three hearts. One beautiful family.",
  "Surrounded by love, every single day.",
  "Our family. Our happiness. Our forever.",
  "The best memories are made together.",
  "Eleven years of love and countless memories.",
  "And our story continues..."
];

const $ = id => document.getElementById(id);

function show(element) {
  if (element) element.classList.remove("hidden");
}

function hide(element) {
  if (element) element.classList.add("hidden");
}

function setMessage(id, message) {
  const element = $(id);
  if (element) element.textContent = message;
}

/* =========================================
   WELCOME
========================================= */

$("startExperience")?.addEventListener("click", () => {
  $("journey")?.scrollIntoView({ behavior: "smooth" });
});

/* =========================================
   TREASURE HUNT STORAGE
========================================= */

let locations = JSON.parse(
  localStorage.getItem("lc_locations") || "null"
) || [...defaultLocations];

let accepted = JSON.parse(
  localStorage.getItem("lc_accepted") || "[]"
);

let revealed = JSON.parse(
  localStorage.getItem("lc_revealed") || "[]"
);

let selectedClue = null;

function saveClueProgress() {
  localStorage.setItem("lc_accepted", JSON.stringify(accepted));
  localStorage.setItem("lc_revealed", JSON.stringify(revealed));
  localStorage.setItem("lc_locations", JSON.stringify(locations));
}

function renderClues() {
  const grid = $("clueGrid");
  if (!grid) return;

  grid.innerHTML = "";

  for (let i = 0; i < 14; i++) {
    const button = document.createElement("button");
    button.textContent = `Clue ${i + 1}`;
    button.type = "button";

    if (revealed.includes(i)) {
      button.textContent = `✓ Clue ${i + 1}`;
    }

    button.addEventListener("click", () => openClue(i));
    grid.appendChild(button);
  }
}

function openClue(index) {
  selectedClue = index;

  hide($("locationPanel"));

  if (revealed.includes(index)) {
    if (index === 13) {
      show($("movieGate"));
      $("movieGate").scrollIntoView({ behavior: "smooth" });
    } else {
      setMessage("locationMessage", locations[index]);
      show($("locationPanel"));
      $("locationPanel").scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  $("passwordTitle").textContent = `Enter Password for Clue ${index + 1}`;
  $("cluePassword").value = "";
  setMessage("passwordMessage", "");

  show($("passwordPanel"));
  $("passwordPanel").scrollIntoView({ behavior: "smooth" });
}

$("cluePasswordForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (selectedClue === null) return;

  const entered = $("cluePassword").value.trim();

  if (entered === cluePasswords[selectedClue]) {
    if (!accepted.includes(selectedClue)) {
      accepted.push(selectedClue);
    }

    saveClueProgress();

    setMessage(
      "passwordMessage",
      "Correct password! Close this panel and tap the same clue number again."
    );
  } else {
    setMessage("passwordMessage", "Pls try again");
  }
});

$("closePassword")?.addEventListener("click", () => {
  hide($("passwordPanel"));
});

$("backToClues")?.addEventListener("click", () => {
  hide($("locationPanel"));
  $("treasure")?.scrollIntoView({ behavior: "smooth" });
});

/* =========================================
   MOVIE PASSWORD
========================================= */

$("moviePasswordForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const entered = $("moviePassword").value.trim();

  if (entered.toUpperCase() === MOVIE_PASSWORD) {
    hide($("movieGate"));
    show($("movieSection"));

    $("movieSection").scrollIntoView({ behavior: "smooth" });
  } else {
    setMessage("movieMessage", "Pls try again!");
  }
});

/* =========================================
   HOST LOGIN
========================================= */

$("openHostSetup")?.addEventListener("click", () => {
  show($("hostLogin"));
});

$("closeHostLogin")?.addEventListener("click", () => {
  hide($("hostLogin"));
});

$("hostLoginForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if ($("hostPassword").value === HOST_PASSWORD) {
    hide($("hostLogin"));
    show($("hostPanel"));
    renderHostSettings();
  } else {
    setMessage("hostLoginMessage", "Incorrect host password.");
  }
});

$("closeHostPanel")?.addEventListener("click", () => {
  hide($("hostPanel"));
});

function renderHostSettings() {
  const container = $("hostClueSettings");
  if (!container) return;

  container.innerHTML = "";

  locations.forEach((location, index) => {
    const label = document.createElement("label");
    label.textContent = `Clue ${index + 1} hiding place`;

    const input = document.createElement("input");
    input.type = "text";
    input.value = location;
    input.dataset.index = index;

    container.append(label, input);
  });
}

$("saveLocations")?.addEventListener("click", () => {
  document.querySelectorAll("#hostClueSettings input").forEach(input => {
    locations[Number(input.dataset.index)] = input.value.trim();
  });

  saveClueProgress();
  alert("Hiding places saved!");
});

/* =========================================
   CERTIFICATE GENERATOR
========================================= */

document.querySelectorAll(".generateCertificate").forEach(button => {
  button.addEventListener("click", () => {
    const award = button.dataset.award;
    const result = button.parentElement.querySelector(".certificateResult");

    if (!result) return;

    result.innerHTML = `
      <div class="certificate">
        <div class="certificate-border">
          <p class="certificate-top">LOVE & CARE PRESENTS</p>
          <div class="certificate-icon">🏆</div>
          <h2>CERTIFICATE OF APPRECIATION</h2>
          <p>This certificate is proudly presented with love for</p>
          <h1>${escapeHTML(award)}</h1>
          <p>
            In celebration of 11 beautiful years of
            love, teamwork, happiness and togetherness.
          </p>
          <h3>HAPPY 11TH ANNIVERSARY!</h3>
          <p class="certificate-footer">With love, from your family ❤️</p>
        </div>
      </div>
      <button type="button" class="printCertificate">🖨️ Print Certificate</button>
    `;

    result.querySelector(".printCertificate")
      .addEventListener("click", () => {
        const certificate = result.querySelector(".certificate");

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
          alert("Please allow pop-ups to print the certificate.");
          return;
        }

        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>${escapeHTML(award)}</title>
            <style>
              body {
                font-family: Georgia, serif;
                text-align: center;
                padding: 25px;
                color: #39213f;
              }
              .certificate {
                border: 12px double #b78a48;
                padding: 35px;
                min-height: 430px;
              }
              h1 { color: #9862a3; font-size: 34px; }
              h2 { color: #9a713d; }
              .certificate-icon { font-size: 55px; }
              @media print {
                body { padding: 0; }
              }
            </style>
          </head>
          <body>
            ${certificate.outerHTML}
          </body>
          </html>
        `);

        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
      });
  });
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* =========================================
   FAMILY PHOTO UPLOAD
========================================= */

let photos = [];
let currentPhoto = 0;
let movieTimer = null;
let moviePlaying = false;

const photoUpload = $("photoUpload");

photoUpload?.addEventListener("change", event => {
  photos.forEach(photo => URL.revokeObjectURL(photo.url));

  photos = Array.from(event.target.files)
    .filter(file => file.type.startsWith("image/"))
    .map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));

  currentPhoto = 0;

  renderPhotoOrder();
  renderPhoto();

  setMessage(
    "uploadStatus",
    `${photos.length} photos added. Arrange them from youngest to oldest below.`
  );
});

function renderPhotoOrder() {
  const container = $("photoOrder");
  if (!container) return;

  container.innerHTML = "";

  photos.forEach((photo, index) => {
    const row = document.createElement("div");
    row.className = "photo-order-row";

    const image = document.createElement("img");
    image.src = photo.url;
    image.alt = `Family photo ${index + 1}`;
    image.style.width = "65px";
    image.style.height = "65px";
    image.style.objectFit = "cover";
    image.style.borderRadius = "8px";

    const label = document.createElement("span");
    label.textContent = `Photo ${index + 1}`;

    const up = document.createElement("button");
    up.textContent = "↑";
    up.disabled = index === 0;
    up.type = "button";

    const down = document.createElement("button");
    down.textContent = "↓";
    down.disabled = index === photos.length - 1;
    down.type = "button";

    up.addEventListener("click", () => movePhoto(index, -1));
    down.addEventListener("click", () => movePhoto(index, 1));

    row.append(image, label, up, down);
    container.appendChild(row);
  });
}

function movePhoto(index, direction) {
  const next = index + direction;

  if (next < 0 || next >= photos.length) return;

  [photos[index], photos[next]] = [photos[next], photos[index]];

  currentPhoto = Math.min(currentPhoto, photos.length - 1);

  renderPhotoOrder();
  renderPhoto();
}

function renderPhoto() {
  const stage = $("photoStage");

  if (!stage) return;

  if (!photos.length) {
    stage.textContent = "Your family memories will appear here ❤️";
    setMessage("photoCaption", "");
    setMessage("photoCounter", "");
    return;
  }

  const photo = photos[currentPhoto];

  const image = document.createElement("img");
  image.src = photo.url;
  image.alt = "Family memory";

  stage.replaceChildren(image);

  const caption = captions[currentPhoto % captions.length];

  setMessage("photoCaption", caption);
  setMessage(
    "photoCounter",
    `Photo ${currentPhoto + 1} of ${photos.length}`
  );
}

$("nextPhoto")?.addEventListener("click", () => {
  if (!photos.length) return;

  currentPhoto = (currentPhoto + 1) % photos.length;
  renderPhoto();
});

$("previousPhoto")?.addEventListener("click", () => {
  if (!photos.length) return;

  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  renderPhoto();
});

/* =========================================
   AUDIO UPLOAD
========================================= */

const audioUpload = $("audioUpload");
const movieAudio = $("movieAudio");

audioUpload?.addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file || !file.type.startsWith("audio/")) {
    setMessage("audioStatus", "Please select a valid audio file.");
    return;
  }

  if (movieAudio.dataset.objectUrl) {
    URL.revokeObjectURL(movieAudio.dataset.objectUrl);
  }

  const url = URL.createObjectURL(file);
  movieAudio.src = url;
  movieAudio.dataset.objectUrl = url;

  setMessage("audioStatus", `Audio selected: ${file.name}`);
});

/* =========================================
   MOVIE PLAYER
========================================= */

function stopMovieTimer() {
  if (movieTimer) {
    clearInterval(movieTimer);
    movieTimer = null;
  }
}

function endMovie() {
  stopMovieTimer();
  moviePlaying = false;

  movieAudio.pause();
  movieAudio.currentTime = 0;

  hide($("movieOpening"));
  show($("movieEnding"));

  setMessage("photoCaption", "");
  setMessage("photoCounter", "The end ❤️");

  $("movieEnding")?.scrollIntoView({ behavior: "smooth" });

  setTimeout(() => {
    show($("lastGift"));
    $("lastGift")?.scrollIntoView({ behavior: "smooth" });
  }, 3500);
}

function playMovie() {
  if (!photos.length) {
    alert("Please upload your family photos first.");
    return;
  }

  if (!movieAudio.src) {
    alert("Please select your Janam Janam audio file first.");
    return;
  }

  if (moviePlaying) return;

  if (currentPhoto >= photos.length - 1) {
    currentPhoto = 0;
  }

  moviePlaying = true;

  hide($("movieOpening"));
  hide($("movieEnding"));
  hide($("lastGift"));

  renderPhoto();

  movieAudio.play().catch(() => {
    alert("Tap Play Movie again to allow the audio to start.");
    moviePlaying = false;
  });

  if (!moviePlaying) return;

  movieTimer = setInterval(() => {
    if (currentPhoto < photos.length - 1) {
      currentPhoto++;
      renderPhoto();
    } else {
      endMovie();
    }
  }, 4500);
}

$("playMovie")?.addEventListener("click", playMovie);

$("pauseMovie")?.addEventListener("click", () => {
  stopMovieTimer();
  moviePlaying = false;
  movieAudio.pause();
});

function showManualPhoto() {
  if (moviePlaying) {
    stopMovieTimer();
    moviePlaying = false;
    movieAudio.pause();
  }

  hide($("movieEnding"));
  hide($("lastGift"));
  renderPhoto();
}

$("nextPhoto")?.addEventListener("click", showManualPhoto);
$("previousPhoto")?.addEventListener("click", showManualPhoto);

/* =========================================
   INITIAL SETUP
========================================= */

renderClues();
renderPhoto();

