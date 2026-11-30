const rockButton = document.querySelector(".js-rock-button");

const paperButton = document.querySelector(".js-paper-button");
const scissorsButton = document.querySelector(".js-scissors-button");

const textDisplay = document.querySelector(".js-text");

const playMove = document.querySelector(".js-play-move");

rockButton.addEventListener("click", () => {
  playGame("rock");
});
paperButton.addEventListener("click", () => {
  playGame("paper");
});

scissorsButton.addEventListener("click", () => {
  playGame("scissors");
});

const score = {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  result = "";
  if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "You lose.";
    } else if (computerMove === "scissors") {
      result = "You win.";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissors") {
      result = "You lose.";
    }
  } else if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You lose.";
    } else if (computerMove === "paper") {
      result = "You win.";
    } else if (computerMove === "scissors") {
      result = "Tie.";
    }
  }

  if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.losses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }

  updateScoreElement();

  textDisplay.innerHTML = `${result}`;
  playMove.innerHTML = `You  <img class="image" src="images/${playerMove}-emoji.png" />.computer  <img class="image" src="images/${computerMove}-emoji.png" />`;
}

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = "";

  if (randomNumber <= 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber <= 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber <= 1) {
    computerMove = "scissors";
  }
  return computerMove;
}
function updateScoreElement() {
  document.querySelector(".js-score").innerHTML =
    `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
}
const resetButton = document.querySelector(".js-reset-button");

resetButton.addEventListener("click", () => {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;

  localStorage.removeItem("score");
  updateScoreElement();
  textDisplay.innerHTML = " Score was reset";
  playMove.innerHTML = "";
});
document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    playGame("rock");
  } else if (event.key === "p") {
    playGame("paper");
  } else if (event.key === "s") {
    playGame("scissors");
  }
});
