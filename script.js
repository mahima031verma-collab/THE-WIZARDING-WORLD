const houseCards = document.querySelectorAll(".house-card");
const lumosToggle = document.getElementById("lumos-toggle");
const spellButtons = document.querySelectorAll(".spell-btn");
const wandOrb = document.getElementById("wand-orb");
const spellIncantation = document.getElementById("spell-incantation");
const spellEffectText = document.getElementById("spell-effect-text");

const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizResultEl = document.getElementById("quiz-result");

const spells = {
  lumos: {
    name: "Lumos!",
    color: "#fff3b0",
    text: "A beam of warm starlight radiates from your wand, illuminating the shadows.",
    levitate: false,
  },
  expelliarmus: {
    name: "Expelliarmus!",
    color: "#ff5c4d",
    text: "A scarlet jet of sparks erupts across the chamber in a classic dueling disarm.",
    levitate: false,
  },
  expecto: {
    name: "Expecto Patronum!",
    color: "#8be0ff",
    text: "Silver-blue mist swirls upward, forming a luminous shield against the dark.",
    levitate: true,
  },
  leviosa: {
    name: "Wingardium Leviosa!",
    color: "#c8a2ff",
    text: "Swish and flick! The enchanted orb rises effortlessly into mid-air.",
    levitate: true,
  },
  alohomora: {
    name: "Alohomora!",
    color: "#f4c430",
    text: "Ancient brass tumblers click open in a shower of golden sparks.",
    levitate: false,
  },
};

const sortingQuestions = [
  {
    prompt: "1. You discover a locked door in a quiet Hogwarts corridor. What do you do?",
    options: [
      { label: "Open it immediately to see what adventure awaits inside.", house: "gryffindor" },
      { label: "Inspect the lock's mechanism and deduce the riddle behind it.", house: "ravenclaw" },
      { label: "Check if it protects something valuable you can leverage later.", house: "slytherin" },
      { label: "Ask a prefect or friend before entering in case someone needs help.", house: "hufflepuff" },
    ],
  },
  {
    prompt: "2. Which magical artifact would you choose from the Room of Requirement?",
    options: [
      { label: "A cloak woven for daring midnight explorations.", house: "gryffindor" },
      { label: "A centuries-old spellbook filled with forgotten theory.", house: "ravenclaw" },
      { label: "A signet ring that commands respect in any guild.", house: "slytherin" },
      { label: "A bottomless satchel of healing draughts for your companions.", house: "hufflepuff" },
    ],
  },
  {
    prompt: "3. How do you want to be remembered in wizarding history?",
    options: [
      { label: "As the fearless defender who stood up when it mattered most.", house: "gryffindor" },
      { label: "As the brilliant mind who unlocked new realms of magic.", house: "ravenclaw" },
      { label: "As the visionary leader who shaped an entire era.", house: "slytherin" },
      { label: "As the loyal ally everyone could always count on.", house: "hufflepuff" },
    ],
  },
];

const houseDescriptions = {
  gryffindor: {
    title: "Gryffindor!",
    description: "You belong where dwell the brave at heart — daring, nerve, and chivalry set you apart.",
  },
  slytherin: {
    title: "Slytherin!",
    description: "Sharp ambition and resourcefulness guide you — you will make your real friends and achieve greatness.",
  },
  ravenclaw: {
    title: "Ravenclaw!",
    description: "Wit beyond measure is your greatest treasure — curiosity and wisdom light your path.",
  },
  hufflepuff: {
    title: "Hufflepuff!",
    description: "You are just and loyal — steadfast dedication and kindness make you truly unshakeable.",
  },
};

function selectHouse(house) {
  document.body.setAttribute("data-house", house);
  houseCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.house === house);
  });
}

houseCards.forEach((card) => {
  card.addEventListener("click", () => selectHouse(card.dataset.house));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectHouse(card.dataset.house);
    }
  });
});

lumosToggle.addEventListener("click", () => {
  const active = document.body.classList.toggle("lumos-active");
  lumosToggle.setAttribute("aria-pressed", String(active));
  lumosToggle.textContent = active ? "Cast Nox" : "Cast Lumos";
});

let sparkBurst = () => {};

spellButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.spell;
    const spell = spells[key];
    if (!spell) return;

    spellButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    spellIncantation.textContent = spell.name;
    spellEffectText.textContent = spell.text;
    wandOrb.style.background = `radial-gradient(circle, #ffffff 0%, ${spell.color} 45%, transparent 72%)`;
    wandOrb.style.boxShadow = `0 0 44px ${spell.color}`;
    wandOrb.classList.toggle("levitate", spell.levitate);

    sparkBurst(spell.color);
  });
});

let currentQuestion = 0;
let scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };

function renderQuestion() {
  quizResultEl.classList.add("hidden");
  quizQuestionEl.classList.remove("hidden");
  quizOptionsEl.classList.remove("hidden");

  const question = sortingQuestions[currentQuestion];
  quizQuestionEl.textContent = question.prompt;
  quizOptionsEl.innerHTML = "";

  question.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.textContent = option.label;
    btn.addEventListener("click", () => handleAnswer(option.house));
    quizOptionsEl.appendChild(btn);
  });
}

function handleAnswer(house) {
  scores[house] += 1;
  currentQuestion += 1;

  if (currentQuestion < sortingQuestions.length) {
    renderQuestion();
  } else {
    showSortingResult();
  }
}

function showSortingResult() {
  const winningHouse = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const info = houseDescriptions[winningHouse];

  selectHouse(winningHouse);
  sparkBurst("#d4af37");

  quizQuestionEl.classList.add("hidden");
  quizOptionsEl.classList.add("hidden");
  quizResultEl.classList.remove("hidden");
  quizResultEl.innerHTML = `
    <h3>${info.title}</h3>
    <p>${info.description}</p>
    <button type="button" class="btn btn-primary" id="retake-quiz">Sort Again</button>
  `;

  document.getElementById("retake-quiz").addEventListener("click", () => {
    currentQuestion = 0;
    scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
    renderQuestion();
  });
}

function initMagicCanvas() {
  const canvas = document.getElementById("magic-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const stars = Array.from({ length: 75 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.4,
    alpha: Math.random() * 0.7 + 0.2,
    drift: Math.random() * 0.25 + 0.05,
  }));

  const sparks = [];

  sparkBurst = (color) => {
    const cx = width * 0.5;
    const cy = height * 0.45;
    for (let i = 0; i < 36; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1.5;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color,
      });
    }
  };

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.y -= star.drift;
      if (star.y < 0) {
        star.y = height;
        star.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243, 237, 224, ${star.alpha})`;
      ctx.fill();
    }

    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.02;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.5 * s.life, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = s.life;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(animate);
  }

  animate();
}

selectHouse("gryffindor");
renderQuestion();
initMagicCanvas();
