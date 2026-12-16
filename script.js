/* =========================================================
   THE WIZARDING ACADEMY - VANILLA JAVASCRIPT
   Written cleanly with simple functions, arrays, objects,
   loops, if-else statements, and DOM manipulation.
   ========================================================= */

// Wait until the HTML document finishes loading
document.addEventListener("DOMContentLoaded", function () {
  initParticles();
  initBackgroundVoice();
  initNavbar();
  initModalSystem();
  initSortingCeremony();
  initHouseCards();
  initClassrooms();
  initWandFinder();
  initLibrary();
  initThoughtTree();
  initElderwoodChatbot();
  initHouseCup();
  initExtraFeatures();
});

/* =========================================================
   1. AMBIENT GOLDEN PARTICLES
   ========================================================= */
function initParticles() {
  const container = document.getElementById("global-particles");
  const particleCount = 26;

  for (let i = 0; i < particleCount; i++) {
    const dot = document.createElement("span");
    dot.className = "magic-particle";

    const size = Math.random() * 5 + 3;
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.animationDuration = (Math.random() * 12 + 10) + "s";
    dot.style.animationDelay = (Math.random() * 10) + "s";

    container.appendChild(dot);
  }
}

/* =========================================================
   1B. BACKGROUND ACADEMY VOICE AUDIO
   ========================================================= */
function initBackgroundVoice() {
  const audio = document.getElementById("academy-audio");
  const toggleBtn = document.getElementById("voice-toggle-btn");
  const labelEl = document.getElementById("voice-toggle-label");

  if (!audio || !toggleBtn || !labelEl) return;

  audio.volume = 0.75;
  let userPaused = false;

  function updateVoiceUI(isPlaying) {
    toggleBtn.setAttribute("aria-pressed", String(isPlaying));
    if (isPlaying) {
      toggleBtn.classList.add("playing");
      labelEl.textContent = "Academy Voice: On";
    } else {
      toggleBtn.classList.remove("playing");
      labelEl.textContent = "Play Academy Voice";
    }
  }

  function tryPlayVoice() {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          updateVoiceUI(true);
        })
        .catch(function () {
          // Browser blocked autoplay until first user click
          updateVoiceUI(false);
        });
    }
  }

  // Toggle voice playback when the button is clicked
  toggleBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    if (audio.paused) {
      userPaused = false;
      tryPlayVoice();
    } else {
      userPaused = true;
      audio.pause();
      updateVoiceUI(false);
    }
  });

  // Start background voice on first user interaction if autoplay was blocked
  document.addEventListener("click", function startOnFirstClick() {
    if (audio.paused && !userPaused) {
      tryPlayVoice();
    }
  }, { once: true });

  // Attempt automatic playback on page load
  tryPlayVoice();
}

/* =========================================================
   2. NAVIGATION BAR (SCROLL + MOBILE MENU)
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Add dark background when scrolling down
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Toggle mobile navigation drawer
  hamburgerBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      navMenu.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  }
}

/* =========================================================
   3. SHARED PARCHMENT MODAL HELPERS
   ========================================================= */
let openInfoModal = function () {};
let closeAllPopups = function () {};

function initModalSystem() {
  const infoModal = document.getElementById("info-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeInfoBtn = document.getElementById("close-info-modal");

  openInfoModal = function (kicker, title, htmlContent) {
    closeAllPopups();
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    infoModal.classList.remove("hidden");
  };

  function hideInfoModal() {
    infoModal.classList.add("hidden");
  }

  closeInfoBtn.addEventListener("click", hideInfoModal);

  infoModal.addEventListener("click", function (event) {
    if (event.target === infoModal) {
      hideInfoModal();
    }
  });

  closeAllPopups = function () {
    infoModal.classList.add("hidden");
    document.getElementById("note-creator-modal").classList.add("hidden");
    document.getElementById("note-viewer-modal").classList.add("hidden");
  };
}

/* =========================================================
   4. SORTING HAT CEREMONY (4 QUESTIONS)
   ========================================================= */
function initSortingCeremony() {
  const sortingQuestions = [
    {
      question: "1. A mysterious locked chest hums in the corridor. What do you do?",
      options: [
        { text: "Open it bravely to face whatever adventure waits inside.", house: "gryffindor" },
        { text: "Study the runes carved on the lid to unlock its secret.", house: "ravenclaw" },
        { text: "Check who owns it and how its power could be used wisely.", house: "slytherin" },
        { text: "Call your friends so no one faces the unknown alone.", house: "hufflepuff" }
      ]
    },
    {
      question: "2. Which magical subject excites you most on your first day?",
      options: [
        { text: "Defence Against Dark Arts and bold dueling spells.", house: "gryffindor" },
        { text: "Ancient Runes and hidden library prophecies.", house: "ravenclaw" },
        { text: "Potions mastery and strategic alchemy.", house: "slytherin" },
        { text: "Herbology and caring for enchanted creatures.", house: "hufflepuff" }
      ]
    },
    {
      question: "3. What quality do you admire most in a fellow wizard?",
      options: [
        { text: "Fearless courage in dark moments.", house: "gryffindor" },
        { text: "Sharp curiosity and original thinking.", house: "ravenclaw" },
        { text: "Determined ambition and quiet confidence.", house: "slytherin" },
        { text: "Steadfast loyalty and genuine kindness.", house: "hufflepuff" }
      ]
    },
    {
      question: "4. Choose an enchanted heirloom for your academy trunk:",
      options: [
        { text: "A crimson lantern that glows brightest in danger.", house: "gryffindor" },
        { text: "A silver quill that remembers every story.", house: "ravenclaw" },
        { text: "An emerald ring passed down through great leaders.", house: "slytherin" },
        { text: "A warm golden compass that guides lost friends home.", house: "hufflepuff" }
      ]
    }
  ];

  const houseInfo = {
    gryffindor: {
      name: "GRYFFINDOR",
      symbol: "🦁",
      qualities: "Courage • Bravery • Determination",
      desc: "The Sorting Hat shouts Gryffindor! You possess a daring spirit and stand firm for what is right."
    },
    slytherin: {
      name: "SLYTHERIN",
      symbol: "🐍",
      qualities: "Ambition • Cleverness • Determination",
      desc: "The Sorting Hat declares Slytherin! Resourceful and visionary, you know how to turn goals into reality."
    },
    ravenclaw: {
      name: "RAVENCLAW",
      symbol: "🦅",
      qualities: "Wisdom • Intelligence • Creativity",
      desc: "The Sorting Hat announces Ravenclaw! Your curious mind and love of knowledge shine like starlight."
    },
    hufflepuff: {
      name: "HUFFLEPUFF",
      symbol: "🦡",
      qualities: "Loyalty • Kindness • Hard Work",
      desc: "The Sorting Hat calls out Hufflepuff! Steadfast, warm-hearted, and dedicated, you lift everyone around you."
    }
  };

  const introBox = document.getElementById("sorting-intro");
  const quizBox = document.getElementById("sorting-quiz");
  const resultBox = document.getElementById("sorting-result");
  const startBtn = document.getElementById("start-sorting-btn");
  const exploreSortedBtn = document.getElementById("explore-sorted-house-btn");

  const progressEl = document.getElementById("sorting-progress");
  const questionEl = document.getElementById("sorting-question");
  const optionsEl = document.getElementById("sorting-options");

  let currentIndex = 0;
  let scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
  let sortedHouse = "gryffindor";

  function showSortingQuestion() {
    const item = sortingQuestions[currentIndex];
    progressEl.textContent = "Question " + (currentIndex + 1) + " of " + sortingQuestions.length;
    questionEl.textContent = item.question;
    optionsEl.innerHTML = "";

    for (let i = 0; i < item.options.length; i++) {
      const option = item.options[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = option.text;

      btn.addEventListener("click", function () {
        scores[option.house] = scores[option.house] + 1;
        currentIndex = currentIndex + 1;

        if (currentIndex < sortingQuestions.length) {
          showSortingQuestion();
        } else {
          revealSortedHouse();
        }
      });

      optionsEl.appendChild(btn);
    }
  }

  function revealSortedHouse() {
    let bestHouse = "gryffindor";
    let highestScore = scores.gryffindor;

    const houseNames = ["slytherin", "ravenclaw", "hufflepuff"];
    for (let i = 0; i < houseNames.length; i++) {
      const name = houseNames[i];
      if (scores[name] > highestScore) {
        highestScore = scores[name];
        bestHouse = name;
      }
    }

    const chosen = houseInfo[bestHouse];
    sortedHouse = bestHouse;
    document.getElementById("sorting-badge").textContent = chosen.symbol;
    document.getElementById("sorting-house-name").textContent = chosen.name;
    document.getElementById("sorting-qualities").textContent = chosen.qualities;
    document.getElementById("sorting-desc").textContent = chosen.desc;
    exploreSortedBtn.textContent = "EXPLORE " + chosen.name;

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
  }

  startBtn.addEventListener("click", function () {
    currentIndex = 0;
    scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
    introBox.classList.add("hidden");
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    showSortingQuestion();
  });

  exploreSortedBtn.addEventListener("click", function () {
    openHouseDetails(sortedHouse);
  });
}

/* =========================================================
   5. THE FOUR MAGICAL HOUSES (POPUP DETAILS)
   ========================================================= */
let openHouseDetails = function () {};

function initHouseCards() {
  const houseDetails = {
    gryffindor: {
      title: "House Gryffindor 🦁",
      colors: "Burgundy & Antique Gold",
      founder: "Godric Gryffindor",
      commonRoom: "The High Crimson Tower overlooking the academy grounds.",
      story: "Gryffindor celebrates bold hearts, chivalry, and wizards who dare to protect others even when the odds feel overwhelming."
    },
    slytherin: {
      title: "House Slytherin 🐍",
      colors: "Emerald Green & Silver",
      founder: "Salazar Slytherin",
      commonRoom: "The Candlelit Lake Chambers beneath the shimmering water.",
      story: "Slytherin values strategic brilliance, fierce ambition, and resourcefulness—home to planners and determined leaders."
    },
    ravenclaw: {
      title: "House Ravenclaw 🦅",
      colors: "Midnight Navy Blue & Bronze",
      founder: "Rowena Ravenclaw",
      commonRoom: "The Starlight Observatory Tower unlocked by answering a riddle.",
      story: "Ravenclaw honours wisdom, wit, and creative discovery, nurturing scholars, inventors, and daydreamers."
    },
    hufflepuff: {
      title: "House Hufflepuff 🦡",
      colors: "Mustard Yellow & Charcoal Black",
      founder: "Helga Hufflepuff",
      commonRoom: "The Earthy Hearth Hall beside the warm academy kitchens.",
      story: "Hufflepuff cherishes loyalty, patience, kindness, and honest effort—proving true magic thrives in unity."
    }
  };

  openHouseDetails = function (houseKey) {
    const data = houseDetails[houseKey];
    if (!data) return;

    const html =
      "<p><strong>House Colours:</strong> " + data.colors + "</p>" +
      "<p><strong>Founder:</strong> " + data.founder + "</p>" +
      "<p><strong>Common Room:</strong> " + data.commonRoom + "</p>" +
      "<p style='margin-top:0.8rem;'>" + data.story + "</p>";

    openInfoModal("Noble Academy House", data.title, html);
  };

  const buttons = document.querySelectorAll(".open-house-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      const key = this.getAttribute("data-house");
      openHouseDetails(key);
    });
  }
}

/* =========================================================
   6. MAGICAL CLASSROOMS (4 INTERACTIVE ACTIVITIES)
   ========================================================= */
function initClassrooms() {
  initPotionsClass();
  initDadaQuiz();
  initHerbologyClass();
  initCharmsClass();
}

// 6A. Potions Class (Select 3 ingredients -> Brew random potion)
function initPotionsClass() {
  const ingredientButtons = document.querySelectorAll(".ingredient-btn");
  const selectedText = document.getElementById("selected-ingredients-text");
  const brewBtn = document.getElementById("brew-potion-btn");
  const resultBox = document.getElementById("potion-result");

  const potionOutcomes = [
    "Elixir of Starlight: Grants crystal-clear focus for late-night spell study!",
    "Draught of Golden Courage: Fills the drinker with calm bravery before exams.",
    "Emerald Mist Tonic: Lets you hear whispers from enchanted forest trees.",
    "Velvet Dream Potion: Sparks vivid, creative ideas while you rest.",
    "Phoenix Ember Brew: Warms the heart and restores lost magical energy!"
  ];

  let selectedIngredients = [];

  for (let i = 0; i < ingredientButtons.length; i++) {
    ingredientButtons[i].addEventListener("click", function () {
      const name = this.getAttribute("data-ingredient");
      const existingIndex = selectedIngredients.indexOf(name);

      if (existingIndex !== -1) {
        selectedIngredients.splice(existingIndex, 1);
        this.classList.remove("selected");
      } else if (selectedIngredients.length < 3) {
        selectedIngredients.push(name);
        this.classList.add("selected");
      } else {
        resultBox.textContent = "Your cauldron already holds 3 ingredients! Unselect one to swap.";
      }

      selectedText.textContent = "Selected: " + selectedIngredients.length + " / 3";
    });
  }

  brewBtn.addEventListener("click", function () {
    if (selectedIngredients.length < 3) {
      resultBox.textContent = "Please select 3 magical ingredients before brewing!";
      return;
    }

    const randomIndex = Math.floor(Math.random() * potionOutcomes.length);
    const brewed = potionOutcomes[randomIndex];
    resultBox.innerHTML =
      "<strong>Brewed with " + selectedIngredients.join(" + ") + ":</strong><br>" + brewed;
  });
}

// 6B. Defence Against Dark Arts (3-option quiz with feedback & score)
function initDadaQuiz() {
  const dadaQuestions = [
    {
      q: "Which charm creates a silver shield to repel dark spells?",
      options: ["Expecto Patronum", "Alohomora", "Lumos"],
      answer: 0
    },
    {
      q: "What creature guards the academy's shadowed outskirts and fears bright light?",
      options: ["Golden Owl", "Shadow Wraith", "Moon Calf"],
      answer: 1
    },
    {
      q: "Which defensive spell disarms an opponent in a formal duel?",
      options: ["Wingardium Leviosa", "Expelliarmus", "Nox"],
      answer: 1
    }
  ];

  const questionEl = document.getElementById("dada-question");
  const optionsEl = document.getElementById("dada-options");
  const feedbackEl = document.getElementById("dada-feedback");
  const scoreEl = document.getElementById("dada-score");
  const nextBtn = document.getElementById("dada-next-btn");

  let qIndex = 0;
  let score = 0;
  let answered = false;

  function renderDadaQuestion() {
    answered = false;
    nextBtn.classList.add("hidden");
    feedbackEl.textContent = "";

    const current = dadaQuestions[qIndex];
    questionEl.textContent = (qIndex + 1) + ". " + current.q;
    optionsEl.innerHTML = "";

    for (let i = 0; i < current.options.length; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dada-option-btn";
      btn.textContent = current.options[i];

      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;

        const allBtns = optionsEl.querySelectorAll(".dada-option-btn");
        for (let j = 0; j < allBtns.length; j++) {
          allBtns[j].disabled = true;
        }

        if (i === current.answer) {
          score = score + 1;
          btn.classList.add("correct");
          feedbackEl.textContent = "Correct! Excellent defensive instinct.";
        } else {
          btn.classList.add("wrong");
          allBtns[current.answer].classList.add("correct");
          feedbackEl.textContent = "Not quite—keep practising your defensive theory!";
        }

        scoreEl.textContent = "Score: " + score + " / " + dadaQuestions.length;
        nextBtn.textContent = qIndex < dadaQuestions.length - 1 ? "Next Question" : "Restart Quiz";
        nextBtn.classList.remove("hidden");
      });

      optionsEl.appendChild(btn);
    }
  }

  nextBtn.addEventListener("click", function () {
    if (qIndex < dadaQuestions.length - 1) {
      qIndex = qIndex + 1;
    } else {
      qIndex = 0;
      score = 0;
      scoreEl.textContent = "Score: 0 / " + dadaQuestions.length;
    }
    renderDadaQuestion();
  });

  renderDadaQuestion();
}

// 6C. Herbology (Click plant -> popup with properties)
function initHerbologyClass() {
  const plantsData = {
    mandrake: {
      name: "Whispering Mandrake 🌱",
      properties: "Roots hum softly when watered under moonlight. Used to brew restorative tonics that revive petrified spirits."
    },
    gillyweed: {
      name: "Luminous Gillyweed 🌿",
      properties: "Glows emerald beneath dark water and grants temporary underwater breathing for lake expeditions."
    },
    snare: {
      name: "Shadow Vine 🍃",
      properties: "Curls away from warm light. Teaches young botanists how calming Lumos charms soothe restless plants."
    },
    moonbloom: {
      name: "Silver Moonbloom 🌼",
      properties: "Opens its petals only at midnight, releasing stardust pollen prized by potion masters."
    }
  };

  const plantCards = document.querySelectorAll(".plant-card");
  for (let i = 0; i < plantCards.length; i++) {
    plantCards[i].addEventListener("click", function () {
      const key = this.getAttribute("data-plant");
      const plant = plantsData[key];
      openInfoModal("Herbology Greenhouse", plant.name, "<p>" + plant.properties + "</p>");
    });
  }
}

// 6D. Charms Class (Select spell + Practise Spell animation)
function initCharmsClass() {
  const charmsData = {
    lumos: {
      title: "Lumos",
      desc: "Creates a warm beam of light from the tip of the caster's wand to banish darkness."
    },
    leviosa: {
      title: "Wingardium Leviosa",
      desc: "Makes objects rise and float gracefully in the air with a gentle swish and flick."
    },
    alohomora: {
      title: "Alohomora",
      desc: "Unlocks sealed doors, chests, and hidden chambers with a click of golden sparks."
    },
    protego: {
      title: "Protego",
      desc: "Summons an invisible shield of shimmering magic to deflect incoming hexes."
    }
  };

  const chips = document.querySelectorAll(".charm-chip");
  const charmNameEl = document.getElementById("charm-name");
  const charmDescEl = document.getElementById("charm-desc");
  const practiseBtn = document.getElementById("practise-spell-btn");
  const sparkOrb = document.getElementById("charm-spark-orb");

  for (let i = 0; i < chips.length; i++) {
    chips[i].addEventListener("click", function () {
      for (let j = 0; j < chips.length; j++) {
        chips[j].classList.remove("active");
      }
      this.classList.add("active");

      const key = this.getAttribute("data-charm");
      charmNameEl.textContent = charmsData[key].title;
      charmDescEl.textContent = charmsData[key].desc;
    });
  }

  practiseBtn.addEventListener("click", function () {
    sparkOrb.classList.remove("casting");
    // Force browser reflow so the animation replays on every click
    void sparkOrb.offsetWidth;
    sparkOrb.classList.add("casting");
  });
}

/* =========================================================
   7. DISCOVER YOUR WAND (3 QUESTIONS + IF-ELSE LOGIC)
   ========================================================= */
function initWandFinder() {
  const wandQuestions = [
    {
      q: "1. Which time of day makes your spirit feel strongest?",
      options: [
        { text: "Golden Dawn", trait: "brave" },
        { text: "Starry Midnight", trait: "wise" },
        { text: "Emerald Twilight", trait: "ambitious" }
      ]
    },
    {
      q: "2. What guides your biggest decisions?",
      options: [
        { text: "My heart and instinct", trait: "brave" },
        { text: "Careful thought and curiosity", trait: "wise" },
        { text: "Clear vision and determination", trait: "ambitious" }
      ]
    },
    {
      q: "3. Which magical element calls to you?",
      options: [
        { text: "Warm Firelight", trait: "brave" },
        { text: "Crisp Mountain Air", trait: "wise" },
        { text: "Deep Forest Shadows", trait: "ambitious" }
      ]
    }
  ];

  const intro = document.getElementById("wand-intro");
  const quiz = document.getElementById("wand-quiz");
  const result = document.getElementById("wand-result");
  const findBtn = document.getElementById("find-wand-btn");
  const retakeBtn = document.getElementById("retake-wand-btn");

  const progressEl = document.getElementById("wand-progress");
  const questionEl = document.getElementById("wand-question");
  const optionsEl = document.getElementById("wand-options");

  let step = 0;
  let traits = { brave: 0, wise: 0, ambitious: 0 };

  function renderWandQuestion() {
    const item = wandQuestions[step];
    progressEl.textContent = "Step " + (step + 1) + " of " + wandQuestions.length;
    questionEl.textContent = item.q;
    optionsEl.innerHTML = "";

    for (let i = 0; i < item.options.length; i++) {
      const opt = item.options[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = opt.text;

      btn.addEventListener("click", function () {
        traits[opt.trait] = traits[opt.trait] + 1;
        step = step + 1;

        if (step < wandQuestions.length) {
          renderWandQuestion();
        } else {
          showWandResult();
        }
      });

      optionsEl.appendChild(btn);
    }
  }

  function showWandResult() {
    let wandData;

    // Simple if-else conditions to determine the wand
    if (traits.brave >= traits.wise && traits.brave >= traits.ambitious) {
      wandData = {
        title: "The Crimson Phoenix Wand",
        wood: "Holly & Warm Oak",
        core: "Phoenix Tail Feather",
        length: "11.5 inches, pleasantly supple",
        ability: "Amplifies protective charms and daring dueling spells.",
        personality: "Crafted for a courageous soul who acts with heart and never abandons friends in need."
      };
    } else if (traits.wise >= traits.brave && traits.wise >= traits.ambitious) {
      wandData = {
        title: "The Starlight Elder Wand",
        wood: "Silver Willow",
        core: "Unicorn Hair",
        length: "12.25 inches, finely balanced",
        ability: "Enhances precision, memory charms, and intricate enchantment weaving.",
        personality: "Chosen for a thoughtful, creative mind that discovers magic in books, stars, and quiet questions."
      };
    } else {
      wandData = {
        title: "The Midnight Dragon Wand",
        wood: "Dark Ebony",
        core: "Dragon Heartstring",
        length: "13 inches, unyielding",
        ability: "Delivers powerful potion catalysis and commanding transfiguration.",
        personality: "Bound to an ambitious and resilient wizard destined to leave a lasting mark on the academy."
      };
    }

    document.getElementById("wand-title").textContent = wandData.title;
    document.getElementById("wand-wood").textContent = wandData.wood;
    document.getElementById("wand-core").textContent = wandData.core;
    document.getElementById("wand-length").textContent = wandData.length;
    document.getElementById("wand-ability").textContent = wandData.ability;
    document.getElementById("wand-personality").textContent = wandData.personality;

    quiz.classList.add("hidden");
    result.classList.remove("hidden");
  }

  findBtn.addEventListener("click", function () {
    step = 0;
    traits = { brave: 0, wise: 0, ambitious: 0 };
    intro.classList.add("hidden");
    result.classList.add("hidden");
    quiz.classList.remove("hidden");
    renderWandQuestion();
  });

  retakeBtn.addEventListener("click", function () {
    step = 0;
    traits = { brave: 0, wise: 0, ambitious: 0 };
    result.classList.add("hidden");
    quiz.classList.remove("hidden");
    renderWandQuestion();
  });
}

/* =========================================================
   8. THE FORBIDDEN LIBRARY (5 BOOKS + LIVE SEARCH)
   ========================================================= */
function initLibrary() {
  const books = [
    {
      title: "The Ancient Book of Spells",
      category: "Charms & Incantations",
      description: "A leather-bound grimoire detailing forgotten light, shield, and levitation charms practiced by the academy's earliest scholars."
    },
    {
      title: "Secrets of Magical Creatures",
      category: "Magical Zoology",
      description: "Illustrated field notes on phoenixes, moon calves, silver owls, and gentle forest guardians hidden beyond the academy gates."
    },
    {
      title: "The Art of Potions",
      category: "Alchemy & Brews",
      description: "Step-by-step cauldron wisdom explaining how moonlit herbs, phoenix feathers, and patience transform simple ingredients into wonder."
    },
    {
      title: "The History of Wizardry",
      category: "Academy Chronicles",
      description: "Chronicles the founding of the four noble houses, the raising of the midnight castle, and centuries of House Cup rivalries."
    },
    {
      title: "The Book of Hidden Prophecies",
      category: "Divination",
      description: "Whispers of star alignments, crystal visions, and riddles written in silver ink that shift subtly with the seasons."
    }
  ];

  const searchInput = document.getElementById("library-search");
  const booksGrid = document.getElementById("books-grid");
  const emptyText = document.getElementById("library-empty");

  function renderBooks(filterText) {
    const query = filterText.toLowerCase().trim();
    booksGrid.innerHTML = "";
    let matchCount = 0;

    for (let i = 0; i < books.length; i++) {
      const book = books[i];
      const matchesTitle = book.title.toLowerCase().includes(query);
      const matchesCat = book.category.toLowerCase().includes(query);
      const matchesDesc = book.description.toLowerCase().includes(query);

      if (matchesTitle || matchesCat || matchesDesc) {
        matchCount = matchCount + 1;

        const card = document.createElement("article");
        card.className = "book-card";
        card.innerHTML =
          "<span class='book-category'>" + book.category + "</span>" +
          "<h3>" + book.title + "</h3>" +
          "<span class='book-hint'>Click to open parchment &rarr;</span>";

        card.addEventListener("click", function () {
          openInfoModal(
            "Forbidden Library Tome",
            book.title,
            "<p><strong>Section:</strong> " + book.category + "</p><p style='margin-top:0.75rem;'>" + book.description + "</p>"
          );
        });

        booksGrid.appendChild(card);
      }
    }

    if (matchCount === 0) {
      emptyText.classList.remove("hidden");
    } else {
      emptyText.classList.add("hidden");
    }
  }

  searchInput.addEventListener("input", function () {
    renderBooks(this.value);
  });

  renderBooks("");
}

/* =========================================================
   9. THE MAGICAL TREE OF THOUGHTS - STICKY NOTES SYSTEM
   ========================================================= */
function initThoughtTree() {
  const STORAGE_KEY = "wizarding_academy_tree_notes_v1";

  const starterNotes = [
    {
      emoji: "✨",
      mood: "DREAMS",
      text: "One day I will master Starlight Charms and travel across the enchanted skies.",
      date: "Ancient Archive"
    },
    {
      emoji: "💭",
      mood: "THOUGHTFUL",
      text: "Even small sparks of courage can light up the darkest forest path.",
      date: "Ancient Archive"
    },
    {
      emoji: "😊",
      mood: "HAPPY",
      text: "Grateful for late-night library study sessions with great friends!",
      date: "Ancient Archive"
    }
  ];

  // Predefined branch coordinates around the tree so notes look natural
  const notePositions = [
    { left: "8%", top: "14%" },
    { left: "73%", top: "12%" },
    { left: "14%", top: "48%" },
    { left: "70%", top: "45%" },
    { left: "36%", top: "8%" },
    { left: "54%", top: "18%" },
    { left: "24%", top: "24%" },
    { left: "62%", top: "30%" }
  ];

  const notesBoard = document.getElementById("tree-notes-board");
  const leavesLayer = document.getElementById("tree-glowing-leaves");
  const notesCountEl = document.getElementById("notes-count");

  const writeNoteBtn = document.getElementById("write-note-btn");
  const creatorModal = document.getElementById("note-creator-modal");
  const closeCreatorBtn = document.getElementById("close-note-creator");
  const noteInput = document.getElementById("note-text-input");
  const emojiButtons = document.querySelectorAll(".emoji-btn");
  const pinNoteBtn = document.getElementById("pin-note-btn");

  const viewerModal = document.getElementById("note-viewer-modal");
  const closeViewerBtn = document.getElementById("close-note-viewer");

  let selectedEmoji = "😊";
  let selectedMood = "HAPPY";

  // Load saved notes from localStorage or use starter notes
  let notesList = loadNotes();

  function loadNotes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      // Fall back safely if localStorage is unavailable
    }
    return starterNotes.slice();
  }

  function saveNotes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notesList));
    } catch (error) {
      // Ignore storage quota errors gracefully
    }
  }

  function renderTreeNotes() {
    notesBoard.innerHTML = "";
    leavesLayer.innerHTML = "";
    notesCountEl.textContent = String(notesList.length);

    for (let i = 0; i < notesList.length; i++) {
      const note = notesList[i];

      // Create a sticky note using document.createElement()
      const noteEl = document.createElement("button");
      noteEl.type = "button";
      noteEl.className = "tree-sticky-note";

      const pos = notePositions[i % notePositions.length];
      const extraOffset = Math.floor(i / notePositions.length) * 18;
      const rotation = ((i % 5) - 2) * 3;

      noteEl.style.left = pos.left;
      noteEl.style.top = "calc(" + pos.top + " + " + extraOffset + "px)";
      noteEl.style.transform = "rotate(" + rotation + "deg)";

      const headDiv = document.createElement("div");
      headDiv.className = "note-emoji-head";
      headDiv.innerHTML = "<span>" + note.emoji + "</span><small>" + note.mood + "</small>";

      const bodyP = document.createElement("p");
      bodyP.className = "note-preview-text";
      bodyP.textContent = note.text;

      noteEl.appendChild(headDiv);
      noteEl.appendChild(bodyP);

      noteEl.addEventListener("click", function () {
        openNoteViewer(note);
      });

      notesBoard.appendChild(noteEl);

      // Add a glowing magical leaf on the tree canopy for every shared thought
      const leaf = document.createElement("span");
      leaf.className = "glowing-leaf";
      leaf.style.left = (25 + ((i * 13) % 50)) + "%";
      leaf.style.top = (14 + ((i * 11) % 34)) + "%";
      leavesLayer.appendChild(leaf);
    }
  }

  function openNoteViewer(note) {
    closeAllPopups();
    // Keep chatbot and note popup from overlapping on screen
    document.getElementById("elderwood-chat").classList.add("hidden");

    document.getElementById("viewer-emoji").textContent = note.emoji;
    document.getElementById("viewer-mood-title").textContent = note.mood;
    document.getElementById("viewer-message").textContent = note.text;
    document.getElementById("viewer-date").textContent = "Pinned: " + note.date;
    viewerModal.classList.remove("hidden");
  }

  // Open note creator popup (and close chat if open so screen stays clear)
  writeNoteBtn.addEventListener("click", function () {
    closeAllPopups();
    document.getElementById("elderwood-chat").classList.add("hidden");
    creatorModal.classList.remove("hidden");
    noteInput.focus();
  });

  closeCreatorBtn.addEventListener("click", function () {
    creatorModal.classList.add("hidden");
  });

  closeViewerBtn.addEventListener("click", function () {
    viewerModal.classList.add("hidden");
  });

  creatorModal.addEventListener("click", function (event) {
    if (event.target === creatorModal) {
      creatorModal.classList.add("hidden");
    }
  });

  viewerModal.addEventListener("click", function (event) {
    if (event.target === viewerModal) {
      viewerModal.classList.add("hidden");
    }
  });

  // Select mood emoji
  for (let i = 0; i < emojiButtons.length; i++) {
    emojiButtons[i].addEventListener("click", function () {
      for (let j = 0; j < emojiButtons.length; j++) {
        emojiButtons[j].classList.remove("active");
      }
      this.classList.add("active");
      selectedEmoji = this.getAttribute("data-emoji");
      selectedMood = this.getAttribute("data-mood");
    });
  }

  // Pin new note to tree
  pinNoteBtn.addEventListener("click", function () {
    const text = noteInput.value.trim();
    if (text === "") {
      noteInput.placeholder = "Please write a thought before pinning!";
      noteInput.focus();
      return;
    }

    const newNote = {
      emoji: selectedEmoji,
      mood: selectedMood,
      text: text,
      date: new Date().toLocaleDateString()
    };

    notesList.push(newNote);
    saveNotes();
    renderTreeNotes();

    noteInput.value = "";
    creatorModal.classList.add("hidden");
  });

  renderTreeNotes();
}

/* =========================================================
   10. ELDERWOOD - THE MAGICAL TREE CHATBOT COMPANION
   Predefined keyword-based responses using simple JS arrays
   and if-else conditions (works 100% offline).
   ========================================================= */
function initElderwoodChatbot() {
  const orbBtn = document.getElementById("elderwood-orb-btn");
  const chatWindow = document.getElementById("elderwood-chat");
  const closeChatBtn = document.getElementById("close-chat-btn");
  const clearChatBtn = document.getElementById("clear-chat-btn");
  const messagesBox = document.getElementById("chat-messages");
  const typingIndicator = document.getElementById("chat-typing");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  const welcomeMessage =
    "Greetings, young wizard! I am Elderwood, the keeper of thoughts and dreams. What is growing in your mind today?";

  // Predefined keyword response rules stored in a simple array
  const keywordRules = [
    {
      keywords: ["sad", "unhappy", "depressed", "lonely", "down"],
      reply: "Even the darkest nights give way to sunrise, young wizard. Remember, you are stronger than you think."
    },
    {
      keywords: ["future", "career", "exam", "college", "study"],
      reply: "The tallest trees were once tiny seeds. Be patient with your journey. Your magic is still growing."
    },
    {
      keywords: ["dream", "wish", "hope", "goal"],
      reply: "Dreams are the seeds of magic. Never be afraid to imagine something extraordinary."
    },
    {
      keywords: ["happy", "excited", "great", "awesome", "joy"],
      reply: "Ah! I can feel the sunshine in your words. Keep that magical energy alive!"
    },
    {
      keywords: ["love", "friend", "family", "kind"],
      reply: "Love and friendship are among the strongest forms of magic. Treasure the people who make your world brighter."
    },
    {
      keywords: ["fear", "scared", "nervous", "afraid", "worried"],
      reply: "Courage does not mean having no fear. It means taking a step forward even when you feel afraid."
    },
    {
      keywords: ["hello", "hi", "hey", "greetings"],
      reply: "Welcome back, young wizard! What brings you to my enchanted branches today?"
    },
    {
      keywords: ["help", "advice", "stuck", "confused"],
      reply: "Sometimes the answer you seek is hidden in the smallest steps. Take a breath, trust yourself and begin."
    }
  ];

  const fallbackReply =
    "Interesting thoughts, young wizard. The forest is listening. Keep exploring, keep dreaming and never stop believing in your magic.";

  function appendChatBubble(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble " + sender;
    bubble.textContent = text;
    messagesBox.appendChild(bubble);

    // Automatically scroll to the newest message
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function getElderwoodReply(userMessage) {
    const lowerText = userMessage.toLowerCase();

    for (let i = 0; i < keywordRules.length; i++) {
      const rule = keywordRules[i];
      for (let j = 0; j < rule.keywords.length; j++) {
        if (lowerText.includes(rule.keywords[j])) {
          return rule.reply;
        }
      }
    }

    return fallbackReply;
  }

  function resetChatWithWelcome() {
    messagesBox.innerHTML = "";
    appendChatBubble(welcomeMessage, "bot");
  }

  orbBtn.addEventListener("click", function () {
    // Close sticky note popups so both do not cover the screen together
    closeAllPopups();
    chatWindow.classList.remove("hidden");
    chatInput.focus();
  });

  closeChatBtn.addEventListener("click", function () {
    chatWindow.classList.add("hidden");
  });

  clearChatBtn.addEventListener("click", function () {
    resetChatWithWelcome();
  });

  chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (message === "") return;

    appendChatBubble(message, "user");
    chatInput.value = "";

    // Show typing indicator briefly before Elderwood replies
    typingIndicator.classList.remove("hidden");
    messagesBox.scrollTop = messagesBox.scrollHeight;

    setTimeout(function () {
      typingIndicator.classList.add("hidden");
      const reply = getElderwoodReply(message);
      appendChatBubble(reply, "bot");
    }, 600);
  });

  resetChatWithWelcome();
}

/* =========================================================
   11. THE HOUSE CUP LEADERBOARD
   ========================================================= */
function initHouseCup() {
  const houseStandings = [
    { key: "gryffindor", name: "Gryffindor", points: 320, color: "#9E3B50" },
    { key: "ravenclaw", name: "Ravenclaw", points: 310, color: "#3B69B8" },
    { key: "slytherin", name: "Slytherin", points: 295, color: "#287E62" },
    { key: "hufflepuff", name: "Hufflepuff", points: 280, color: "#D9A738" }
  ];

  const leaderboardEl = document.getElementById("cup-leaderboard");
  const leaderNameEl = document.getElementById("cup-leader-name");
  const houseSelect = document.getElementById("cup-house-select");
  const challengeBtn = document.getElementById("cup-challenge-btn");
  const challengeMsg = document.getElementById("cup-challenge-msg");

  const challengeReasons = [
    "Brilliant Potions mastery!",
    "Swift broomstick agility!",
    "Solved an ancient library riddle!",
    "Kind teamwork in Herbology!"
  ];

  function renderLeaderboard() {
    // Find highest score to scale progress bars & highlight leader
    let maxPoints = 0;
    let leadingHouse = houseStandings[0];

    for (let i = 0; i < houseStandings.length; i++) {
      if (houseStandings[i].points > maxPoints) {
        maxPoints = houseStandings[i].points;
        leadingHouse = houseStandings[i];
      }
    }

    leaderNameEl.textContent = leadingHouse.name + " (" + leadingHouse.points + " pts)";
    leaderboardEl.innerHTML = "";

    // Sort a copy descending for clean leaderboard ranking
    const sorted = houseStandings.slice().sort(function (a, b) {
      return b.points - a.points;
    });

    for (let i = 0; i < sorted.length; i++) {
      const house = sorted[i];
      const percent = Math.round((house.points / (maxPoints + 50)) * 100);
      const isLeader = house.key === leadingHouse.key;

      const row = document.createElement("div");
      row.className = isLeader ? "cup-row leader" : "cup-row";
      row.innerHTML =
        "<div class='cup-row-top'>" +
          "<span class='cup-house-title'>" + (i + 1) + ". " + house.name + (isLeader ? " 👑" : "") + "</span>" +
          "<span class='cup-points'>" + house.points + " pts</span>" +
        "</div>" +
        "<div class='cup-bar-track'>" +
          "<div class='cup-bar-fill' style='width:" + percent + "%; background:" + house.color + ";'></div>" +
        "</div>";

      leaderboardEl.appendChild(row);
    }
  }

  challengeBtn.addEventListener("click", function () {
    const chosenKey = houseSelect.value;
    for (let i = 0; i < houseStandings.length; i++) {
      if (houseStandings[i].key === chosenKey) {
        houseStandings[i].points = houseStandings[i].points + 25;
        const reason = challengeReasons[Math.floor(Math.random() * challengeReasons.length)];
        challengeMsg.textContent = "+25 points awarded to " + houseStandings[i].name + " — " + reason;
      }
    }
    renderLeaderboard();
  });

  renderLeaderboard();
}

/* =========================================================
   12. EXTRA MAGICAL FEATURES (PART 12)
   ========================================================= */
function initExtraFeatures() {
  initOwlPost();
  initDailyProphecy();
  initSpellChallenge();
  initMagicalMap();
  initSecretDoor();
  initPatronusQuiz();
  initBroomstickFlight();
}

// 12.1 Owl Post
function initOwlPost() {
  const recipientInput = document.getElementById("owl-recipient");
  const messageInput = document.getElementById("owl-message");
  const sendBtn = document.getElementById("send-owl-btn");

  sendBtn.addEventListener("click", function () {
    const recipient = recipientInput.value.trim() || "Fellow Wizard";
    const msg = messageInput.value.trim();

    if (msg === "") {
      openInfoModal("Owl Post Notice", "Empty Parchment", "<p>Write a short magical note before sending your owl!</p>");
      return;
    }

    const html =
      "<p><strong>Dispatched by Academy Owl 🦉</strong></p>" +
      "<p><strong>To:</strong> " + escapeHtml(recipient) + "</p>" +
      "<blockquote style='margin-top:0.8rem; padding:0.85rem; background:rgba(112,45,60,0.1); border-left:3px solid #702D3C; font-style:italic;'>" +
      escapeHtml(msg) +
      "</blockquote>";

    openInfoModal("Wax-Sealed Owl Post", "Letter Delivered!", html);
    recipientInput.value = "";
    messageInput.value = "";
  });
}

// 12.2 Daily Prophecy
function initDailyProphecy() {
  const prophecies = [
    "\"A glowing opportunity will cross your path before the next full moon.\"",
    "\"An unexpected friend in the library holds the clue to your next triumph.\"",
    "\"Trust your curiosity today—one brave question will unlock new magic.\"",
    "\"Silver starlight favours bold projects begun with passion and patience.\"",
    "\"A hidden talent within you is ready to shine brighter than ever.\""
  ];

  const output = document.getElementById("prophecy-output");
  const btn = document.getElementById("prophecy-btn");

  btn.addEventListener("click", function () {
    const pick = prophecies[Math.floor(Math.random() * prophecies.length)];
    output.textContent = pick;
  });
}

// 12.3 Spell Challenge
function initSpellChallenge() {
  const challengeItems = [
    { spell: "Lumos", meaning: "Illuminates the wand tip", choices: ["Illuminates the wand tip", "Freezes moving water", "Mends broken glass"] },
    { spell: "Alohomora", meaning: "Unlocks sealed doors", choices: ["Summons rain clouds", "Unlocks sealed doors", "Turns ink invisible"] },
    { spell: "Protego", meaning: "Creates a protective shield", choices: ["Levitates heavy stone", "Creates a protective shield", "Calls an owl"] },
    { spell: "Nox", meaning: "Extinguishes wand light", choices: ["Extinguishes wand light", "Opens secret maps", "Brewed potion booster"] }
  ];

  const promptEl = document.getElementById("spell-challenge-prompt");
  const optionsEl = document.getElementById("spell-challenge-options");
  const scoreEl = document.getElementById("spell-challenge-score");

  let index = 0;
  let matches = 0;

  function renderSpellRound() {
    const item = challengeItems[index];
    promptEl.textContent = "Match Spell: " + item.spell;
    optionsEl.innerHTML = "";

    for (let i = 0; i < item.choices.length; i++) {
      const choiceText = item.choices[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dada-option-btn";
      btn.textContent = choiceText;

      btn.addEventListener("click", function () {
        if (choiceText === item.meaning) {
          matches = matches + 1;
        }
        scoreEl.textContent = "Matches: " + matches;
        index = (index + 1) % challengeItems.length;
        renderSpellRound();
      });

      optionsEl.appendChild(btn);
    }
  }

  renderSpellRound();
}

// 12.4 Marauder-Style Magical Map
function initMagicalMap() {
  const mapLocations = {
    library: "The Forbidden Library: Warm lamps flicker beside floating grimoires and whispered riddles.",
    classrooms: "Academy Classrooms: Cauldron steam rises beneath the Charms and Herbology towers.",
    courtyard: "The Grand Courtyard: Students gather between stone arches while messenger owls swoop overhead.",
    forest: "The Enchanted Forest: Home to Elderwood, the luminous Tree of Thoughts, and glowing fireflies."
  };

  const spots = document.querySelectorAll(".map-hotspot");
  const mapDesc = document.getElementById("map-description");

  for (let i = 0; i < spots.length; i++) {
    spots[i].addEventListener("click", function () {
      const loc = this.getAttribute("data-location");
      mapDesc.textContent = mapLocations[loc];
    });
  }
}

// 12.6 Secret Door Easter Egg
function initSecretDoor() {
  const hintBtn = document.getElementById("secret-hint-btn");
  const hintText = document.getElementById("secret-hint-text");
  const secretDoorBtn = document.getElementById("secret-door-btn");

  hintBtn.addEventListener("click", function () {
    hintText.textContent = "Clue: Look near the footer copyright bar for a faintly glowing golden star rune (★).";
  });

  secretDoorBtn.addEventListener("click", function () {
    openInfoModal(
      "Secret Chamber Discovered ✨",
      "The Founders' Hidden Vault",
      "<p>Congratulations, keen-eyed explorer! You found the secret golden rune.</p>" +
      "<p style='margin-top:0.7rem;'><strong>Secret Blessing:</strong> \"True magic belongs to those who stay curious enough to look beneath the surface.\"</p>"
    );
  });
}

// 12.7 Patronus Quiz
function initPatronusQuiz() {
  const area = document.getElementById("patronus-quiz-area");
  const startBtn = document.getElementById("start-patronus-btn");

  const patronusQuestions = [
    { q: "1. Where do you feel most at peace?", opts: ["Open starlit mountains", "Quiet moonlit lakes", "Ancient mossy forests"] },
    { q: "2. How do you protect those you care about?", opts: ["Stand tall at the front", "Guide them with quiet wisdom", "Stay steadfast by their side"] },
    { q: "3. Pick a silver memory:", opts: ["Running swiftly under open skies", "Soaring high above the clouds", "Warm laughter by a fire"] }
  ];

  const patronusResults = [
    { animal: "Silver Stag 🦌", desc: "Noble, protective, and fearless—your Patronus charges boldly against any shadow." },
    { animal: "Snowy Owl 🦉", desc: "Wise, observant, and graceful—your Patronus brings clarity and calm to dark nights." },
    { animal: "Enchanted Fox 🦊", desc: "Clever, agile, and warm-hearted—your Patronus outsmarts trouble with sparkling wit." }
  ];

  let pStep = 0;
  let scoreSum = 0;

  function showPatronusQuestion() {
    const item = patronusQuestions[pStep];
    area.innerHTML = "<p class='challenge-prompt'>" + item.q + "</p>";

    const list = document.createElement("div");
    list.className = "challenge-options";

    for (let i = 0; i < item.opts.length; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dada-option-btn";
      btn.textContent = item.opts[i];

      btn.addEventListener("click", function () {
        scoreSum = scoreSum + i;
        pStep = pStep + 1;
        if (pStep < patronusQuestions.length) {
          showPatronusQuestion();
        } else {
          const result = patronusResults[scoreSum % patronusResults.length];
          area.innerHTML =
            "<div class='activity-output'><strong>" + result.animal + "</strong><br>" + result.desc + "</div>" +
            "<button type='button' class='btn btn-small btn-outline-gold' style='margin-top:0.65rem;' id='retry-patronus-btn'>Try Again</button>";

          document.getElementById("retry-patronus-btn").addEventListener("click", startPatronus);
        }
      });

      list.appendChild(btn);
    }

    area.appendChild(list);
  }

  function startPatronus() {
    pStep = 0;
    scoreSum = 0;
    showPatronusQuestion();
  }

  startBtn.addEventListener("click", startPatronus);
}

// 12.8 Flying Broomstick
function initBroomstickFlight() {
  const takeFlightBtn = document.getElementById("take-flight-btn");
  const broom = document.getElementById("flying-broom");

  takeFlightBtn.addEventListener("click", function () {
    broom.classList.remove("fly-active");
    void broom.offsetWidth;
    broom.classList.add("fly-active");
  });
}

/* Simple HTML-escape helper so user-entered Owl Post text stays safe */
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
