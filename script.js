let mode = "";
let score1 = 0;
let score2 = 0;

let player1Choice = "";
let player2Choice = "";

let currentPlayer = 1;

const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};

function setMode(selectedMode) {
  mode = selectedMode;

  score1 = 0;
  score2 = 0;

  currentPlayer = 1;

  document.getElementById("game-area").classList.remove("hidden");

  document.querySelector(".mode-buttons").classList.add("hidden");
  document.getElementById("mode-heading").style.display = "none";

  document.getElementById("mode-title").textContent =
    mode === "computer" ? "🤖 Computer Mode" : "👥 Friend Mode";

  document.getElementById("player1-name").textContent =
    mode === "computer" ? "You" : "Player 1";

  document.getElementById("player2-name").textContent =
    mode === "computer" ? "Computer" : "Player 2";

  updateScore();

  nextRound();
}

function selectMove(choice) {
  if (mode === "computer") {
    player1Choice = choice;

    const options = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * 3);

    player2Choice = options[randomIndex];

    showResult();
  } else {
    if (currentPlayer === 1) {
      player1Choice = choice;

      document.getElementById("choices").classList.add("hidden");

      document.getElementById("pass-screen").classList.remove("hidden");

      document.getElementById("pass-message").textContent =
        "Player 1 has locked their choice. Pass the device to Player 2.";

      document.getElementById("status").textContent =
        "Player 1's choice is hidden!";
    } else {
      player2Choice = choice;

      showResult();
    }
  }
}

function nextPlayer() {
  currentPlayer = 2;

  document.getElementById("pass-screen").classList.add("hidden");

  document.getElementById("choices").classList.remove("hidden");

  document.getElementById("status").textContent = "Player 2, choose your move!";
}

function showResult() {
  document.getElementById("choices").classList.add("hidden");
  document.getElementById("pass-screen").classList.add("hidden");

  document.getElementById("result-screen").classList.remove("hidden");

  document.getElementById("move1").textContent =
    `${mode === "computer" ? "You" : "Player 1"}: ${emojis[player1Choice]} ${player1Choice}`;

  document.getElementById("move2").textContent =
    `${mode === "computer" ? "Computer" : "Player 2"}: ${emojis[player2Choice]} ${player2Choice}`;

  let result = "";

  if (player1Choice === player2Choice) {
    result = "It's a Draw! 🤝";
  } else if (
    (player1Choice === "rock" && player2Choice === "scissors") ||
    (player1Choice === "paper" && player2Choice === "rock") ||
    (player1Choice === "scissors" && player2Choice === "paper")
  ) {
    result = mode === "computer" ? "You Win! 🎉" : "Player 1 Wins! 🎉";

    score1++;
  } else {
    result = mode === "computer" ? "Computer Wins! 🤖" : "Player 2 Wins! 🎉";

    score2++;
  }

  document.getElementById("result").textContent = result;

  document.getElementById("status").textContent = "Round Completed!";

  updateScore();
}

function updateScore() {
  document.getElementById("score1").textContent = score1;

  document.getElementById("score2").textContent = score2;
}

function nextRound() {
  player1Choice = "";
  player2Choice = "";

  currentPlayer = 1;

  document.getElementById("result-screen").classList.add("hidden");

  document.getElementById("pass-screen").classList.add("hidden");

  document.getElementById("choices").classList.remove("hidden");

  document.getElementById("status").textContent =
    mode === "computer" ? "Choose Your Move!" : "Player 1, choose your move!";
}

function resetGame() {
  score1 = 0;
  score2 = 0;

  updateScore();

  nextRound();
}
function goHome() {
  score1 = 0;
  score2 = 0;

  player1Choice = "";
  player2Choice = "";

  currentPlayer = 1;
  mode = "";

  document.getElementById("game-area").classList.add("hidden");

  document.querySelector(".mode-buttons").classList.remove("hidden");

  document.getElementById("choices").classList.remove("hidden");

  document.getElementById("pass-screen").classList.add("hidden");

  document.getElementById("result-screen").classList.add("hidden");

  document.getElementById("mode-heading").classList.remove("hidden");
  document.getElementById("mode-heading").style.display = "block";

  updateScore();
}