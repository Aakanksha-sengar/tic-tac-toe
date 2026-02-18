const board = document.getElementById("board");
const winnerText = document.getElementById("winner");
let currentPlayer = "X";
let cells = Array(9).fill(null);

function createBoard() {
  board.innerHTML = "";
  cells = Array(9).fill(null);
  currentPlayer = "X";
  winnerText.textContent = "";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick, { once: true });
    board.appendChild(cell);
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!cells[index]) {
    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    if (checkWin(currentPlayer)) {
      winnerText.textContent = `${currentPlayer} Wins! 🎉`;
      disableBoard();
    } else if (cells.every(cell => cell)) {
      winnerText.textContent = "It's a Draw!";
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
    }
  }
}

function checkWin(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // cols
    [0,4,8], [2,4,6]           // diagonals
  ];
  return winPatterns.some(pattern =>
    pattern.every(index => cells[index] === player)
  );
}

function disableBoard() {
  const allCells = document.querySelectorAll(".cell");
  allCells.forEach(cell => {
    cell.replaceWith(cell.cloneNode(true)); // removes event listeners
  });
}

function resetGame() {
  createBoard();
}

// Initialize game
createBoard();
