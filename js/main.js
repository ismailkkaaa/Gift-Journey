const content = {
  correctGiftIndex: 2,
  wrongGiftMessages: ["Not this one", "Try again princess", "Almost there ❤️", "Keep looking ✨"],
  story: [
    {
      title: "✨ First Conversation",
      text: "The beginning was simple, but somehow it stayed. One message, one smile, one tiny moment that became special.",
      photo: "",
    },
    {
      title: "Funny Moment",
      text: "That one memory that still makes me laugh whenever I think about it. Some joy does not expire.",
      photo: "",
    },
    {
      title: "Favorite Photo",
      text: "A little frame of time I would keep forever. Replace this with a photo that means something to both of you.",
      photo: "",
    },
    {
      title: "❤️ Best Memory",
      text: "The kind of memory that feels soft in the heart, like it was made to be remembered on difficult days.",
      photo: "",
    },
    {
      title: "Today",
      text: "Today is about you. Your heart, your smile, your presence, and the quiet light you bring into this world.",
      photo: "",
    },
  ],
  letter:
    "Happy birthday, my love. I hope this little surprise feels like a warm hug through the screen. You make ordinary days softer, small moments brighter, and life feel a little more magical. I wanted you to have something that was not rushed, not random, and not just another birthday wish. Something made only for you. Today, I hope you feel deeply loved, gently celebrated, and reminded that your existence matters more than words can fully hold.",
  floatingMemories: [
    { caption: "your smile", photo: "" },
    { caption: "that day", photo: "" },
    { caption: "us", photo: "" },
    { caption: "always", photo: "" },
  ],
  endingLines: [
    "One last thing...",
    "Thank you for existing.",
    "Happy Birthday ❤️",
    "The gift was never this website...",
    "It was the smile I hoped it would bring to you.",
  ],
};

const sections = {
  invitation: document.querySelector("#invitation"),
  memoryHunt: document.querySelector("#memoryHunt"),
  story: document.querySelector("#story"),
  letter: document.querySelector("#letter"),
  surprise: document.querySelector("#surprise"),
  ending: document.querySelector("#ending"),
};

const particleLayer = document.querySelector("#particleLayer");
const openGiftButton = document.querySelector("#openGiftButton");
const giftGrid = document.querySelector("#giftGrid");
const huntMessage = document.querySelector("#huntMessage");
const storyTimeline = document.querySelector("#storyTimeline");
const openLetterButton = document.querySelector("#openLetterButton");
const surpriseButton = document.querySelector("#surpriseButton");
const revealBoxButton = document.querySelector("#revealBoxButton");
const floatingMemories = document.querySelector("#floatingMemories");
const voiceNoteHint = document.querySelector("#voiceNoteHint");
const typedLetter = document.querySelector("#typedLetter");
const paperCard = document.querySelector(".paper-card");
const confettiCanvas = document.querySelector("#confettiCanvas");
const confettiContext = confettiCanvas.getContext("2d");
const endingLine = document.querySelector("#endingLine");
const endingMontage = document.querySelector("#endingMontage");
const endingStars = document.querySelector(".ending-stars");
const backgroundMusic = document.querySelector("#backgroundMusic");

let letterStarted = false;
let endingStarted = false;
let confettiStarted = false;
let confettiPieces = [];
let confettiFrame = null;
let wrongMessageIndex = 0;

function scrollToLevel(level) {
  level.scrollIntoView({ behavior: "smooth", block: "start" });
}

function photoBackground(photo, fallbackIndex) {
  if (photo) {
    return `url("${photo}")`;
  }

  const gradients = [
    "radial-gradient(circle at 30% 25%, rgba(255,255,255,.9) 0 .9rem, transparent 1rem), linear-gradient(145deg, #ffd6ea, #d9b8ff)",
    "radial-gradient(circle at 70% 30%, rgba(255,255,255,.85) 0 1rem, transparent 1.1rem), linear-gradient(145deg, #ffc4df, #b98cff)",
    "radial-gradient(circle at 40% 72%, rgba(255,255,255,.88) 0 .9rem, transparent 1rem), linear-gradient(145deg, #fff1f8, #ff8fbd 52%, #a66cff)",
    "radial-gradient(circle at 64% 38%, rgba(255,255,255,.82) 0 .85rem, transparent .95rem), linear-gradient(145deg, #ffe3f0, #d5b2ff)",
  ];

  return gradients[fallbackIndex % gradients.length];
}

function createAmbientParticles() {
  const symbols = ["❤️", "✦", "♡", "·"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 42; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.textContent = symbols[index % symbols.length];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${10 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * -16}s`;
    particle.style.opacity = `${0.25 + Math.random() * 0.6}`;
    particle.style.fontSize = `${0.55 + Math.random() * 1.05}rem`;
    fragment.appendChild(particle);
  }

  particleLayer.appendChild(fragment);
}

function createMiniGift(index) {
  const button = document.createElement("button");
  button.className = "mini-gift";
  button.type = "button";
  button.setAttribute("aria-label", `Gift box ${index + 1}`);
  button.innerHTML = `
    <span class="gift" aria-hidden="true">
      <span class="gift-lid"></span>
      <span class="gift-body"></span>
      <span class="gift-ribbon-v"></span>
      <span class="gift-ribbon-h"></span>
    </span>
  `;

  button.addEventListener("click", () => {
    if (index === content.correctGiftIndex) {
      button.classList.add("is-correct");
      huntMessage.textContent = "You found it ❤️";
      window.setTimeout(() => scrollToLevel(sections.story), 760);
      return;
    }

    button.classList.remove("is-wrong");
    void button.offsetWidth;
    button.classList.add("is-wrong");
    huntMessage.textContent = content.wrongGiftMessages[wrongMessageIndex % content.wrongGiftMessages.length];
    wrongMessageIndex += 1;
  });

  return button;
}

function renderGiftHunt() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 5; index += 1) {
    fragment.appendChild(createMiniGift(index));
  }

  giftGrid.appendChild(fragment);
}

function renderStory() {
  const fragment = document.createDocumentFragment();

  content.story.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "story-card";
    card.innerHTML = `
      <div class="story-photo" aria-hidden="true"></div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    card.querySelector(".story-photo").style.setProperty("--photo", photoBackground(item.photo, index));
    fragment.appendChild(card);
  });

  storyTimeline.appendChild(fragment);
}

function typeLetter() {
  if (letterStarted) {
    return;
  }

  letterStarted = true;
  paperCard.classList.add("is-visible");
  let index = 0;

  const type = () => {
    typedLetter.textContent = content.letter.slice(0, index);
    index += 1;

    if (index <= content.letter.length) {
      window.setTimeout(type, index % 5 === 0 ? 48 : 30);
    }
  };

  type();
}

function resizeConfetti() {
  const ratio = window.devicePixelRatio || 1;
  confettiCanvas.width = Math.floor(window.innerWidth * ratio);
  confettiCanvas.height = Math.floor(window.innerHeight * ratio);
  confettiCanvas.style.width = `${window.innerWidth}px`;
  confettiCanvas.style.height = `${window.innerHeight}px`;
  confettiContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createConfetti() {
  const colors = ["#ff70ad", "#d9b8ff", "#fffaff", "#9b5de5", "#ffd8ea"];
  confettiPieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * -window.innerHeight,
    size: 4 + Math.random() * 7,
    speed: 0.8 + Math.random() * 2.2,
    drift: -0.6 + Math.random() * 1.2,
    rotation: Math.random() * 360,
    spin: -3 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

function drawConfetti() {
  confettiContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confettiPieces.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += piece.spin;

    if (piece.y > window.innerHeight + 20) {
      piece.y = -20;
      piece.x = Math.random() * window.innerWidth;
    }

    confettiContext.save();
    confettiContext.translate(piece.x, piece.y);
    confettiContext.rotate((piece.rotation * Math.PI) / 180);
    confettiContext.fillStyle = piece.color;
    confettiContext.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
    confettiContext.restore();
  });

  confettiFrame = window.requestAnimationFrame(drawConfetti);
}

function startConfetti() {
  if (confettiStarted) {
    return;
  }

  confettiStarted = true;
  resizeConfetti();
  createConfetti();
  drawConfetti();
}

function createFloatingMemories() {
  floatingMemories.innerHTML = "";
  const positions = [
    { left: "50%", top: "58%", x: "-145%", y: "-165%", rotate: "-8deg" },
    { left: "50%", top: "58%", x: "36%", y: "-190%", rotate: "7deg" },
    { left: "50%", top: "58%", x: "-150%", y: "18%", rotate: "5deg" },
    { left: "50%", top: "58%", x: "42%", y: "8%", rotate: "-6deg" },
  ];

  content.floatingMemories.forEach((memory, index) => {
    const photo = document.createElement("div");
    const position = positions[index % positions.length];
    photo.className = "float-photo";
    photo.style.left = position.left;
    photo.style.top = position.top;
    photo.style.setProperty("--x", position.x);
    photo.style.setProperty("--y", position.y);
    photo.style.setProperty("--rotate", position.rotate);
    photo.style.setProperty("--photo", photoBackground(memory.photo, index));
    photo.innerHTML = `<span>${memory.caption}</span>`;
    floatingMemories.appendChild(photo);

    window.setTimeout(() => photo.classList.add("is-visible"), 220 + index * 260);
  });
}

function buildEndingMontage() {
  const photos = [...content.story.map((item) => item.photo), ...content.floatingMemories.map((item) => item.photo)];
  const fragment = document.createDocumentFragment();

  photos.slice(0, 6).forEach((photo, index) => {
    const frame = document.createElement("span");
    frame.className = "montage-photo";
    frame.style.setProperty("--photo", photoBackground(photo, index));
    fragment.appendChild(frame);
  });

  endingMontage.appendChild(fragment);
}

function buildEndingStars() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 32; index += 1) {
    const star = document.createElement("span");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * -2}s`;
    fragment.appendChild(star);
  }

  endingStars.appendChild(fragment);
}

function startEnding() {
  if (endingStarted) {
    return;
  }

  endingStarted = true;
  const montageFrames = Array.from(document.querySelectorAll(".montage-photo"));
  let montageIndex = 0;
  let lineIndex = 0;

  document.body.classList.add("is-dark");

  if (montageFrames.length) {
    montageFrames[0].classList.add("is-active");
    window.setInterval(() => {
      montageFrames[montageIndex].classList.remove("is-active");
      montageIndex = (montageIndex + 1) % montageFrames.length;
      montageFrames[montageIndex].classList.add("is-active");
    }, 4200);
  }

  const showLine = () => {
    endingLine.classList.remove("is-visible");

    window.setTimeout(() => {
      endingLine.textContent = content.endingLines[lineIndex];
      endingLine.classList.add("is-visible");
      lineIndex += 1;

      if (lineIndex < content.endingLines.length) {
        window.setTimeout(showLine, lineIndex === 1 ? 2200 : 3300);
      }
    }, 850);
  };

  window.setTimeout(showLine, 900);
}

function setupObservers() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.22 }
  );

  document.querySelectorAll(".story-card").forEach((card) => revealObserver.observe(card));

  const levelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        if (entry.target === sections.letter) {
          typeLetter();
        }

        if (entry.target === sections.ending) {
          startEnding();
        }
      });
    },
    { threshold: 0.45 }
  );

  levelObserver.observe(sections.letter);
  levelObserver.observe(sections.ending);
}

function tryStartMusic() {
  if (!backgroundMusic || !backgroundMusic.dataset.src) {
    return;
  }

  if (!backgroundMusic.getAttribute("src")) {
    backgroundMusic.setAttribute("src", backgroundMusic.dataset.src);
  }

  backgroundMusic.volume = 0.28;
  backgroundMusic.play().catch(() => {});
}

openGiftButton.addEventListener("click", () => {
  tryStartMusic();
  scrollToLevel(sections.memoryHunt);
});

openLetterButton.addEventListener("click", () => scrollToLevel(sections.letter));
surpriseButton.addEventListener("click", () => scrollToLevel(sections.surprise));

revealBoxButton.addEventListener("click", () => {
  revealBoxButton.classList.add("is-open");
  voiceNoteHint.textContent = "I hope this feels like a hug.";
  createFloatingMemories();
  startConfetti();
  window.setTimeout(() => scrollToLevel(sections.ending), 6500);
});

window.addEventListener("resize", () => {
  if (!confettiStarted) {
    return;
  }

  window.cancelAnimationFrame(confettiFrame);
  resizeConfetti();
  createConfetti();
  drawConfetti();
});

createAmbientParticles();
renderGiftHunt();
renderStory();
buildEndingMontage();
buildEndingStars();
setupObservers();
