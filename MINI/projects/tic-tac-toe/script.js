let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let isAiMode = false;

const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');
const pvpBtn = document.getElementById('pvpMode');
const pvcBtn = document.getElementById('pvcMode');

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Mode Selection
pvpBtn.addEventListener('click', () => {
    isAiMode = false;
    pvpBtn.classList.add('active');
    pvcBtn.classList.remove('active');
    handleRestart();
});

pvcBtn.addEventListener('click', () => {
    isAiMode = true;
    pvcBtn.classList.add('active');
    pvpBtn.classList.remove('active');
    handleRestart();
});

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (board[clickedCellIndex] !== "" || !gameActive) return;

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();

    if (isAiMode && gameActive && currentPlayer === "O") {
        setTimeout(makeAiMove, 500);
    }
}

function handleCellPlayed(clickedCell, clickedCellIndex) {
    board[clickedCellIndex] = currentPlayer;
    clickedCell.innerText = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase(), 'taken');
}

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];
        if (a === '' || b === '' || c === '') continue;
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerText = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    let roundDraw = !board.includes("");
    if (roundDraw) {
        statusDisplay.innerText = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
}

function makeAiMove() {
    // Simple AI: Find random empty spot
    let available = [];
    board.forEach((cell, index) => {
        if (cell === "") available.push(index);
    });

    if (available.length > 0) {
        const randomIndex = available[Math.floor(Math.random() * available.length)];
        const cell = document.querySelector(`[data-index="${randomIndex}"]`);
        handleCellPlayed(cell, randomIndex);
        handleResultValidation();
    }
}

function handleRestart() {
    gameActive = true;
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerText = "Player X's Turn";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o', 'taken');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', handleRestart);
