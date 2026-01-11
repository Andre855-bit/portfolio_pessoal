let points = 0;
let pointsPerClick = 1;
let startTime = Date.now();
let timerInterval;
let gameFinished = false;



const pointsDisplay = document.getElementById("points");
const ppcDisplay = document.getElementById("ppc");
const clickBtn = document.getElementById("imagem");
const timerDisplay = document.getElementById("timer");

// Clique principal
clickBtn.addEventListener("click", (event) => {
  points += pointsPerClick;
  updateDisplay();
  showFloatingText(event);
});

// Comprar upgrades
function buyUpgrade(amount, cost) {
  if (points >= cost) {
    points -= cost;
    pointsPerClick += amount;
    updateDisplay();
  } 
}

// Atualiza tela
function updateDisplay() {
  pointsDisplay.textContent = points;
  ppcDisplay.textContent = pointsPerClick;

  if (points >= 100000 && !gameFinished) {
    gameFinished = true;
    clearInterval(timerInterval);

    alert(
      `🎉 Parabéns!\n\nVocê alcançou 100.000 pontos em ${timerDisplay.textContent}!`
    );
  }
}

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min) ) + min;
}


function showFloatingText(event) {
  const text = document.createElement("span");
  text.className = "floating-text";
  text.textContent = `+${pointsPerClick}`;

  // posição do clique
  const x = event.clientX;
  const y = event.clientY;

  // posição randorizada em certo alcance
  const a = x + getRndInteger(-70,70);
  const b = y + getRndInteger(-70,70);

  text.style.left = a + "px";
  text.style.top = b + "px";

  document.body.appendChild(text);

  
  setTimeout(() => {
    text.remove();
  }, 1500);
}


// Lidndo com o relógio
function startTimer() {
  timerInterval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const seconds = Math.floor(elapsed / 1000) % 60;
    const minutes = Math.floor(elapsed / 60000);

    timerDisplay.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 1000);
}

startTimer();
