const board = document.getElementById("game-board");
const restartBtn = document.getElementById("restart");
const winMessage = document.getElementById("win-message");

const emojis = ['🍎', '🍌', '🍓', '🍇', '🍉', '🍊', '🥝', '🍍'];
let cardValues = [...emojis, ...emojis]; // duplicate for pairs

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedCount = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCard(value) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.value = value;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">${value}</div>
      <div class="card-back">❓</div>
    </div>
  `;

  card.addEventListener("click", () => {
    if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

    card.classList.add("flip");

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;
      lockBoard = true;

      if (firstCard.dataset.value === secondCard.dataset.value) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedCount += 2;
        resetTurn();

        if (matchedCount === cardValues.length) {
          winMessage.classList.remove("hidden");
        }
      } else {
        setTimeout(() => {
          firstCard.classList.remove("flip");
          secondCard.classList.remove("flip");
          resetTurn();
        }, 1000);
      }
    }
  });

  return card;
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function setupGame() {
  board.innerHTML = "";
  winMessage.classList.add("hidden");
  matchedCount = 0;
  cardValues = shuffle(cardValues);
  cardValues.forEach(value => board.appendChild(createCard(value)));
}

restartBtn.addEventListener("click", setupGame);

setupGame(); // Initial call
