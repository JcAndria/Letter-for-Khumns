const envelopeScreen = document.getElementById("envelope-screen");
const letterScreen = document.getElementById("letter-screen");
const letterCard = document.getElementById("letter-card");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const title = document.getElementById("letter-title");
const cat = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalMessage = document.getElementById("final-message");
const heartsLayer = document.getElementById("hearts-layer");

envelopeScreen.addEventListener("click", () => {
  envelopeScreen.hidden = true;
  letterScreen.hidden = false;
  requestAnimationFrame(() => letterCard.classList.add("open"));
  burstHearts(9);
});

// The playful "No" button moves on both pointer and touch devices.
// It stays inside the card so it remains usable on small screens.
let noMoves = 0;
function dodgeNoButton() {
  if (noMoves >= 5) return;
  noMoves++;
  const row = buttons.getBoundingClientRect();
  const btn = noButton.getBoundingClientRect();
  const maxX = Math.max(0, (row.width - btn.width) / 2 - 5);
  const maxY = 18;
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;
  noButton.style.transform = `translate(${x}px, ${y}px)`;
  if (noMoves === 5) {
    noButton.setAttribute("aria-label", "No (you can still tap me)");
  }
}
noButton.addEventListener("pointerenter", dodgeNoButton);
noButton.addEventListener("touchstart", (event) => {
  if (noMoves < 5) {
    event.preventDefault();
    dodgeNoButton();
  }
}, { passive: false });

yesButton.addEventListener("click", () => {
  title.textContent = "Yippeeee!";
  cat.src = "https://jcandria.github.io/For-Khumns/cat_dance.gif";
  cat.alt = "A happy dancing cat";
  letterCard.classList.add("is-final");
  buttons.hidden = true;
  finalMessage.hidden = false;
  burstHearts(24);
});

function burstHearts(count) {
  const symbols = ["♡", "♥", "✦"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * .9}s`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    heartsLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
}
