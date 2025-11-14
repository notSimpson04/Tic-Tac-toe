// === Select DOM elements ===
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const resetBtn = document.getElementById("resetBtn");

// === Game variables ===
let options = ["", "", "", "", "", "", "", "", ""]; // Tracks player moves
let currentPlayer = "X"; // Starting player
let running = true; // Game state (true = active)

// === Winning combinations (indices of cells that form a win) ===
const winConditions = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal
  [2, 4, 6], // Opposite diagonal
];

// === Initialize the game ===
function startGame() {
  // Add click listeners to all cells
  cells.forEach((cell) => cell.addEventListener("click", cellClicked));
  // Add listener to the reset button
  resetBtn.addEventListener("click", resetGame);
  // Display initial player turn
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// === Handle cell click ===
function cellClicked() {
  const index = this.getAttribute("data-index");

  // Prevent overwriting an occupied cell or continuing after game end
  if (options[index] !== "" || !running) return;

  updateCell(this, index);
  checkWinner();
}

// === Update cell content and color ===
function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.style.color = currentPlayer === "X" ? "#ffeb3b" : "#00e676";
}

// === Switch players ===
function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// === Check if there's a winner or draw ===
function checkWinner() {
  let roundWon = false;

  // Loop through each win condition
  for (let i = 0; i < winConditions.length; i++) {
    const [a, b, c] = winConditions[i];
    // Skip if any cell in this combo is empty
    if (options[a] === "" || options[b] === "" || options[c] === "") continue;
    // If all three match, current player wins
    if (options[a] === options[b] && options[b] === options[c]) {
      roundWon = true;
      highlightCells([a, b, c]);
      break;
    }
  }

  // Handle outcomes
  if (roundWon) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    running = false;
  } else if (!options.includes("")) {
    statusText.textContent = "It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

// === Highlight winning cells ===
function highlightCells(indices) {
  indices.forEach((i) => {
    cells[i].style.background = "rgba(255,255,255,0.6)";
    cells[i].style.color = "#000";
  });
}

// === Reset game to initial state ===
function resetGame() {
  currentPlayer = "X";
  options = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;

  // Clear board visuals
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.style.background = "rgba(255,255,255,0.2)";
    cell.style.color = "#fff";
  });
}

// === Start the game ===
startGame();
