const icons = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥝', '🍉'];
let cards = [...icons, ...icons];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = null;
let seconds = 0;
let gameStarted = false;

const grid = document.getElementById('gameGrid');
const movesDisplay = document.getElementById('moves');
const timeDisplay = document.getElementById('time');
const restartBtn = document.getElementById('restartBtn');

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[array[j]]] = [array[j], array[i]];
    }
    return array;
}

function createCard(icon, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.icon = icon;
    card.dataset.index = index;
    card.innerHTML = `
        <div class="card-face card-front">${icon}</div>
        <div class="card-face card-back">?</div>
    `;
    card.addEventListener('click', () => flipCard(card));
    return card;
}

function initGame() {
    grid.innerHTML = '';
    cards = shuffle([...icons, ...icons]);
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;
    flippedCards = [];
    clearInterval(timer);
    
    movesDisplay.innerText = moves;
    timeDisplay.innerText = '00:00';
    
    cards.forEach((icon, index) => {
        grid.appendChild(createCard(icon, index));
    });
}

function startTimer() {
    timer = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timeDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function flipCard(card) {
    if (!gameStarted) {
        gameStarted = true;
        startTimer();
    }

    if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            moves++;
            movesDisplay.innerText = moves;
            checkMatch();
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.icon === card2.dataset.icon) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        if (matchedPairs === icons.length) {
            clearInterval(timer);
            setTimeout(() => alert(`Game Over! You won in ${moves} moves!`), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

restartBtn.addEventListener('click', initGame);

// Initial start
initGame();
