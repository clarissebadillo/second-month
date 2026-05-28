document.addEventListener("DOMContentLoaded", () => {
  const PASSWORD_CODES = [49, 50, 50, 55, 50, 48, 50, 53];

  const gate = document.getElementById("gate");
  const loginCard = document.getElementById("loginCard");
  const passwordInput = document.getElementById("passwordInput");
  const unlockButton = document.getElementById("unlockButton");
  const error = document.getElementById("error");

  const dogGame = document.getElementById("dogGame");
  const gameArea = document.getElementById("gameArea");
  const dog = document.getElementById("dog");
  const hearts = document.getElementById("hearts");

  const screen = document.getElementById("screen");
  const controls = document.getElementById("controls");
  const hint = document.getElementById("hint");
  const hintModal = document.getElementById("hintModal");
  const hintYes = document.getElementById("hintYes");
  const hintNo = document.getElementById("hintNo");
  const captchaModal = document.getElementById("captchaModal");
  const captchaGrid = document.getElementById("captchaGrid");
  const captchaStatus = document.getElementById("captchaStatus");
  const startButton = document.getElementById("start");
  const nextButton = document.getElementById("next");
  const restartButton = document.getElementById("restart");

  const dateModal = document.getElementById("dateModal");
  const dateOptions = document.getElementById("dateOptions");
  const dateStatus = document.getElementById("dateStatus");

  const dateChoices = [
    { label: "March 2, 2026", value: "march2" },
    { label: "May 11, 2026", value: "may11" },
    { label: "March 4, 2026", value: "march4" },
  ];

  const cloudModal = document.getElementById("cloudModal");
  const cloudContinue = document.getElementById("cloudContinue");

  const slides = [
    [
      { text: "💻 second_monthsary.exe", cls: "prompt" },
      { text: "access granted: favorite person detected ♡", cls: "muted" },
    ],

    [
      { text: "booting relationship archive...", cls: "prompt" },
      { text: "syncing comfort levels...", cls: "prompt" },
      { text: "checking cuddle levels...", cls: "prompt" },
      { text: "checking attachment status...", cls: "prompt" },
      { text: "attachment status: dangerously attached ❤️", cls: "love" },
    ],

    [
      { text: "> opening archived file...", cls: "prompt" },
      { text: "the first message changed everything.", cls: "love" },
    ],

    [
      { text: "> scanning current relationship status...", cls: "prompt" },
      { text: "still in love with you.", cls: "love" },
      { text: "still soft for you.", cls: "love" },
      { text: "still choosing you everyday ♡", cls: "love" },
    ],

    [
      {
        text: "> opening hidden message...",
        cls: "prompt",
      },
      {
        text: "ito naaaaaa",
        cls: "love",
      },
      {
        text: "first of all, ang soft lang isipin na 2 months na tayo 🥹",
        cls: "love",
      },
    ],

    [
      {
        text: "pero at the same time parang ang bilis lang din 'no, lovey?",
        cls: "love",
      },
    ],

    [
      {
        text: "kasi every time na kasama kita, parang ang bilis lagi ng oras po",
        cls: "love",
      },
      {
        text: "ganon din ba sa'yo, babe? or ako lang yun?",
        cls: "love",
      },
      {
        text: "parang kulang pa yung 24 hours sa isang araw lagi hahaha",
        cls: "love",
      },
    ],

    [
      {
        text: "pero somehow...",
        cls: "love",
      },
      {
        text: "every memory with you still feels special enough to stay in my head poooo",
        cls: "love",
      },
    ],

    [
      {
        text: "it’s honestly scary how naturally you became part of my everyday life",
        cls: "love",
      },
    ],

    [
      {
        text: "like somehow my days started adjusting themselves around you",
        cls: "love",
      },
    ],

    [
      {
        text: "my mornings feel incomplete without you",
        cls: "love",
      },
      {
        text: "my nights feel quieter when you’re not beside me",
        cls: "love",
      },
    ],

    [
      {
        text: "and my condo doesn't even feel like just a place anymore when you're here",
        cls: "love",
      },
    ],

    [
      {
        text: "it feels like little pieces of you stay behind even after you leave",
        cls: "love",
      },
    ],

    [
      {
        text: "your presence somehow stays in the blankets, the pillows, the silence, everything",
        cls: "love",
      },
    ],

    [
      { text: "i love the sleepy mornings with you", cls: "love" },
      { text: "the random food cravings", cls: "love" },
      { text: "the little conversations before sleeping", cls: "love" },
    ],

    [
      {
        text: "i love how even doing absolutely nothing with you still feels comforting",
        cls: "love",
      },
    ],

    [
      {
        text: "like pwede tayong humiga lang the whole day",
        cls: "love",
      },
      {
        text: "and i’d still think it was one of the best days ever",
        cls: "love",
      },
    ],

    [
      {
        text: "you became my comfort person so naturally",
        cls: "love",
      },
    ],

    [
      {
        text: "and i don’t think you realize how much peace you give me",
        cls: "love",
      },
    ],

    [
      { text: "you make hard days feel lighter", cls: "love" },
      { text: "you make quiet moments feel safe", cls: "love" },
    ],

    [
      {
        text: "and somehow you still manage to make my heart nervous sometimes hahaha",
        cls: "love",
      },
    ],

    [
      { text: "> retrieving emotional logs...", cls: "prompt" },
      { text: "favorite person status confirmed ♡", cls: "love" },
    ],

    [
      {
        text: "i still get excited every time i see your notifications",
        cls: "love",
      },
    ],

    [
      {
        text: "i still stare at you sometimes and think",
        cls: "love",
      },
      {
        text: '"wow… ang swerte ko pala talaga" (totoo to)',
        cls: "love",
      },
    ],

    [
      {
        text: "thank you for staying patient with me",
        cls: "love",
      },
      {
        text: "thank you for understanding me",
        cls: "love",
      },
      {
        text: "thank you for loving me gently",
        cls: "love",
      },
    ],

    [
      {
        text: "i know 2 months may sound small to some people",
        cls: "love",
      },
    ],

    [
      {
        text: "pero honestly, you already became such a huge part of my life",
        cls: "love",
      },
    ],

    [
      {
        text: "you became part of my routines",
        cls: "love",
      },
      {
        text: "part of my thoughts",
        cls: "love",
      },
      {
        text: "part of the things i look forward to everyday",
        cls: "love",
      },
    ],

    [
      { text: "achievement unlocked:", cls: "prompt" },
      { text: "found someone worth keeping forever ❤️", cls: "love" },
    ],

    [
      { text: "> future preview initialized...", cls: "prompt" },
      { text: "[██████████] 100%", cls: "love" },
      { text: "more memories pending ♡", cls: "love" },
    ],

    [
      {
        text: "i hope we continue making tiny little memories together",
        cls: "love",
      },
    ],

    [
      {
        text: "more sleepy mornings",
        cls: "love",
      },
      {
        text: "more cuddles",
        cls: "love",
      },
      {
        text: "more random late night talks",
        cls: "love",
      },
      {
        text: "more tiny moments that somehow become my favorite memories",
        cls: "love",
      },
    ],

    [
      {
        text: "and honestly...",
        cls: "love",
      },
      {
        text: "i just really really hope you stay po ♡",
        cls: "love",
      },
    ],

    [
      { text: "final output:", cls: "prompt" },
      { text: "", cls: "" },
      { text: "happy second monthsary my bubbyyyy 🥹", cls: "love" },
      {
        text: "thank you for making life feel softer, happier, and warmer",
        cls: "love",
      },
      {
        text: "thank you for every hug, every laugh, every moment with you",
        cls: "love",
      },
      {
        text: "i love loving you",
        cls: "love",
      },
      {
        text: "and i hope i get to keep doing that for a very very long time ❤️",
        cls: "love",
      },
      { text: "", cls: "" },
      { text: "program finished successfully:", cls: "prompt" },
      { text: "0 errors detected.", cls: "muted" },
      { text: "only love remaining ♡", cls: "love" },
    ],
  ];

  let slideIndex = -1;
  let typing = false;
  let catchCount = 0;
  let wrongPasswordCount = 0;
  let hintState = "none";
  let captchaSolved = false;
  let dateSolved = false;
  const CAPTCHA_TRIGGER_INDEX = 8;
  const DATE_TRIGGER_INDEX = 33;

  function passwordMatches(value) {
    const normalized = value.trim().toLowerCase();
    if (normalized.length !== PASSWORD_CODES.length) return false;

    for (let i = 0; i < PASSWORD_CODES.length; i++) {
      if (normalized.charCodeAt(i) !== PASSWORD_CODES[i]) return false;
    }

    return true;
  }

  function showSparkle(x, y, value = "💗") {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = value;
    s.style.left = x + "px";
    s.style.top = y + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }

  function showHintModal() {
    hintState = "pending";
    hintModal.classList.remove("hidden");
    error.textContent = "still not right... want another clue?";
    loginCard.classList.remove("shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
  }

  function hideHintModal() {
    hintModal.classList.add("hidden");
  }

  function resetCaptchaGrid() {
    const cells = Array.from(captchaGrid.querySelectorAll(".captcha-cell"));
    const correctCell = cells.find((cell) => cell.dataset.correct === "true");
    const shuffled = cells.sort(() => Math.random() - 0.5);

    shuffled.forEach((cell) => captchaGrid.appendChild(cell));
    captchaStatus.textContent = "find skye in the grid to continue";
    cells.forEach((cell) => {
      cell.classList.remove("correct");
      cell.classList.remove("wrong");
      cell.disabled = false;
    });
    if (correctCell) correctCell.dataset.correct = "true";
  }

  function showCaptchaModal() {
    resetCaptchaGrid();
    captchaModal.classList.remove("hidden");
  }

  function hideCaptchaModal() {
    captchaModal.classList.add("hidden");
  }

  function shuffleDateOptions() {
    const shuffled = [...dateChoices];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[i],
      ];
    }

    dateOptions.innerHTML = "";

    shuffled.forEach((choice) => {
      const btn = document.createElement("button");
      btn.className = "date-btn";
      btn.dataset.date = choice.value;
      btn.type = "button";
      btn.textContent = choice.label;
      dateOptions.appendChild(btn);
    });
  }

  function showDateModal() {
    dateSolved = false;
    shuffleDateOptions();
    dateStatus.textContent = "tap the correct date pooo";
    const buttons = dateOptions.querySelectorAll(".date-btn");
    buttons.forEach((btn) => {
      btn.classList.remove("correct", "wrong");
      btn.disabled = false;
    });

    dateModal.classList.remove("hidden");
  }

  function hideDateModal() {
    dateModal.classList.add("hidden");
  }

  function handleDatePick(event) {
    const btn = event.target.closest(".date-btn");
    if (!btn || btn.disabled) return;

    const picked = btn.dataset.date;

    if (picked === "march2") {
      // Correct!
      dateSolved = true;
      btn.classList.add("correct");
      dateOptions.querySelectorAll(".date-btn").forEach((b) => {
        b.disabled = true;
      });
      dateStatus.textContent = "correct! you remembered 🥹❤️";

      setTimeout(() => {
        hideDateModal();
        clearScreen();
        showCloudBonusModal();
      }, 800);
    } else {
      // Wrong
      btn.classList.add("wrong");
      dateStatus.textContent = "nope, mali ka po, try again";
      setTimeout(() => {
        btn.classList.remove("wrong");
        btn.disabled = false;
      }, 600);
    }
  }

  function showCloudBonusModal() {
    cloudModal.classList.remove("hidden");

    cloudContinue.onclick = () => {
      cloudModal.classList.add("hidden");
      showSlide(slideIndex);
    };
  }

  function revealHint() {
    hintState = "revealed";
    hideHintModal();
    hint.textContent = "Extra hint: go back to our oldest messages.";
    error.textContent = "try again po with the new hint!";
    passwordInput.select();
  }

  function declineHint() {
    hintState = "declined";
    hideHintModal();
    error.textContent = "okay, keep trying since ayaw mo ng help hahaha";
    passwordInput.select();
  }

  function unlock() {
    if (passwordMatches(passwordInput.value)) {
      wrongPasswordCount = 0;
      hintState = "none";
      gate.classList.add("hidden");
      dogGame.classList.remove("hidden");
      hint.textContent = "Mission: try to catch toffee.";
      moveDog();
      return;
    }

    if (hintModal && !hintModal.classList.contains("hidden")) {
      return;
    }

    wrongPasswordCount += 1;

    if (wrongPasswordCount === 1) {
      error.textContent = "wrong password babi 🥺";
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      passwordInput.select();
      return;
    }

    if (wrongPasswordCount === 2) {
      error.textContent = "nope, try again pooo";
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      passwordInput.select();
      return;
    }

    if (wrongPasswordCount === 3) {
      error.textContent = "not that one either...";
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      passwordInput.select();
      return;
    }

    if (wrongPasswordCount === 4) {
      showHintModal();
      return;
    }

    if (wrongPasswordCount === 5 && hintState === "declined") {
      error.textContent = "still convinced you don't need help? 😅";
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      passwordInput.select();
      return;
    }

    if (wrongPasswordCount === 5 && hintState === "revealed") {
      error.textContent = "not the one... want another clue?";
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      passwordInput.select();
      return;
    }

    if (wrongPasswordCount === 6 && hintState === "declined") {
      hint.textContent =
        "okay okay, here's a real clue: 8 digits that starts with 12.";
      error.textContent = "please accept help now? 🥺";
      hintState = "pending";
      hintModal.classList.remove("hidden");
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      return;
    }

    if (wrongPasswordCount === 6 && hintState === "revealed") {
      hint.textContent = "last clue: look where our story begins.";
      error.textContent = "this one should help pooo";
      passwordInput.select();
      return;
    }

    error.textContent =
      "keep trying pooo — the right password is when i first pressed 'send'.";
    loginCard.classList.remove("shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
    passwordInput.select();
  }

  function areaSize(areaElement) {
    const rect = areaElement.getBoundingClientRect();
    return {
      width: Math.max(rect.width, 280),
      height: Math.max(rect.height, 280),
    };
  }

  function moveDog() {
    const area = areaSize(gameArea);
    const dogSize = 60;
    const maxX = Math.max(0, area.width - dogSize);
    const maxY = Math.max(0, area.height - dogSize);

    dog.style.left = Math.floor(Math.random() * maxX) + "px";
    dog.style.top = Math.floor(Math.random() * maxY) + "px";
    dog.style.transform = `rotate(${Math.floor(Math.random() * 28) - 14}deg)`;
  }

  function updateHearts() {
    const full = "♥ ".repeat(catchCount);
    const empty = "♡ ".repeat(3 - catchCount);
    hearts.textContent = (full + empty).trim();
  }

  function finishDogGame() {
    dogGame.classList.add("hidden");
    screen.classList.remove("hidden");
    controls.classList.remove("hidden");
    hint.textContent = "Tip: after pressing Start, the Enter key also works.";
  }

  function handleDogTap(event) {
    const point = getPoint(event);
    catchCount++;
    updateHearts();
    showSparkle(point.x, point.y, catchCount >= 3 ? "❤️" : "💗");

    if (catchCount >= 3) {
      const img = document.getElementById("dogImg");
      img.src = "images/toffee-happy.PNG";
      img.style.borderColor = "var(--pink)";
      img.style.filter =
        "brightness(1.2) drop-shadow(0 0 10px rgba(249,168,212,0.6))";
      setTimeout(finishDogGame, 650);
    } else {
      moveDog();
    }
  }

  function getPoint(event) {
    if (event.changedTouches && event.changedTouches.length) {
      return {
        x: event.changedTouches[0].clientX,
        y: event.changedTouches[0].clientY,
      };
    }

    if (event.touches && event.touches.length) {
      return { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }

    return {
      x: event.clientX || window.innerWidth / 2,
      y: event.clientY || window.innerHeight / 2,
    };
  }

  function preventDoubleTapZoom(element) {
    element.addEventListener(
      "touchend",
      (event) => {
        event.preventDefault();
      },
      { passive: false },
    );
  }

  dog.addEventListener("click", handleDogTap);
  dog.addEventListener("touchend", handleDogTap, { passive: true });
  dog.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") handleDogTap(event);
  });
  dog.addEventListener("mouseover", () => {
    if (Math.random() > 0.55 && catchCount < 3) moveDog();
  });

  preventDoubleTapZoom(dog);

  unlockButton.addEventListener("click", unlock);
  unlockButton.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      unlock();
    },
    { passive: false },
  );

  passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  });

  hintYes.addEventListener("click", revealHint);
  hintNo.addEventListener("click", declineHint);
  hintYes.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      revealHint();
    },
    { passive: false },
  );
  hintNo.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      declineHint();
    },
    { passive: false },
  );

  captchaGrid.addEventListener("click", (event) => {
    const cell = event.target.closest(".captcha-cell");
    if (!cell) return;

    if (cell.dataset.correct === "true") {
      captchaSolved = true;
      captchaStatus.textContent = "correct babyyyy 🥹💕 continuing...";
      cell.classList.add("correct");
      captchaGrid.querySelectorAll(".captcha-cell").forEach((button) => {
        button.disabled = true;
      });
      setTimeout(async () => {
        hideCaptchaModal();
        clearScreen();
        await typeLine("> captcha bypassed...", "prompt");
        await sleep(300);
        await typeLine("> continuing to secret message...", "prompt");
        await sleep(400);
        showSlide(slideIndex);
      }, 1800);
    } else {
      captchaStatus.textContent = "that's not our skye po, try again";
      cell.classList.add("wrong");
      cell.disabled = true;
    }
  });

  dateOptions.addEventListener("click", handleDatePick);

  function clearScreen() {
    screen.innerHTML = "";
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function typeLine(text, className = "") {
    const line = document.createElement("div");
    line.className = "line " + className;
    screen.appendChild(line);

    for (let i = 0; i < text.length; i++) {
      line.textContent += text[i];
      await sleep(22);
    }
  }

  function addCursor() {
    const cursorLine = document.createElement("div");
    cursorLine.className = "line muted";
    cursorLine.innerHTML = 'press Enter <span class="cursor"></span>';
    screen.appendChild(cursorLine);
  }

  async function showSlide(index) {
    typing = true;
    nextButton.disabled = true;
    clearScreen();

    const lines = slides[index];

    for (const line of lines) {
      await typeLine(line.text, line.cls);
      await sleep(120);
    }

    if (index < slides.length - 1) {
      addCursor();
      nextButton.textContent = "Enter ↵";
      nextButton.disabled = false;
    } else {
      const endLine = document.createElement("div");
      endLine.className = "line muted";
      endLine.textContent = "the end ♡";
      screen.appendChild(endLine);

      const eggLine = document.createElement("div");
      eggLine.className = "easter-egg-final";
      eggLine.innerHTML =
        "psssst... there is a hidden easter egg somewhere in this file 👀<br>baka alam mo kung saan titingin? hahaha";
      screen.appendChild(eggLine);

      nextButton.disabled = true;
    }

    typing = false;
  }

  function nextSlide() {
    if (typing) return;

    slideIndex++;

    if (slideIndex >= slides.length) {
      slideIndex = slides.length - 1;
      return;
    }

    if (slideIndex === CAPTCHA_TRIGGER_INDEX && !captchaSolved) {
      showCaptchaModal();
      return;
    }

    if (slideIndex === DATE_TRIGGER_INDEX && !dateSolved) {
      showDateModal();
      return;
    }

    showSlide(slideIndex);
  }

  // UTIL
  function clearScreen() {
    screen.innerHTML = "";
  }

  function restart() {
    slideIndex = -1;
    catchCount = 0;

    captchaSolved = false;
    dateSolved = false;

    nextButton.disabled = true;
    nextButton.textContent = "Enter ↵";
    clearScreen();

    dogGame.classList.add("hidden");
    screen.classList.remove("hidden");
    controls.classList.remove("hidden");
    hint.textContent = "Tip: after pressing Start, the Enter key also works.";

    hearts.textContent = "♡ ♡ ♡";
    const img = document.getElementById("dogImg");
    img.src = "cats/toffee.PNG";
    img.style.borderColor = "";
    img.style.filter = "";

    const line = document.createElement("div");
    line.className = "line muted";
    line.textContent = "press Start ↵";
    screen.appendChild(line);
  }

  startButton.addEventListener("click", () => {
    if (slideIndex === -1) nextSlide();
  });

  startButton.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      if (slideIndex === -1) nextSlide();
    },
    { passive: false },
  );

  nextButton.addEventListener("click", nextSlide);
  nextButton.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      nextSlide();
    },
    { passive: false },
  );

  restartButton.addEventListener("click", restart);
  restartButton.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      restart();
    },
    { passive: false },
  );

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    if (!gate.classList.contains("hidden")) {
      unlock();
      return;
    }

    if (screen.classList.contains("hidden")) return;

    if (slideIndex === -1) {
      nextSlide();
    } else if (!nextButton.disabled) {
      nextSlide();
    }
  });
});

console.log(
  "%chi babi hehe if nakita mo 'to, welcome to the hidden dev notes 🥹💕",
  "color:#f9a8d4;font-size:16px;font-weight:bold;font-family:monospace;",
);

console.log(
  "%cwala lang, i just want you to know na i appreciate you so much.",
  "color:#86efac;font-size:14px;font-family:monospace;",
);

console.log(
  "%ctry to find the other hidden message if you can pooo (i know you can hahaha)",
  "color:#93c5fd;font-size:14px;font-family:monospace;",
);

const definitelyNotALoveLetter = `
hi babi ko

if you're reading this,
yes po tinago ko talaga 'to dito hahaha

happy 2nd monthsary, my baby!
you’ve made my condo feel like an actual home
and not just a place i sleep in.
having you around, waking up next to you,
doing the most ordinary things together… 
those are the moments I hold onto.

having you here almost every day has been
one of the best things about these past two months.
you just belong here.
sa condo ko, sa routine ko, sa buhay ko.

the only part i never get used to?
when you have to go home.
parang ang bigat bigat every single time.
miss na agad kita before you even reach the door.

but thank you for always finding your way back.
thank you for taking care of me,
for loving me, for being you.

mahal kita — more than I probably say out loud.
`;
