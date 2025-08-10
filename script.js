class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'white';
        this.gameActive = true;
        this.scores = { white: 0, black: 0 };
        this.totalGames = 0;
        this.totalDraws = 0;
        this.startingPlayer = 'white';
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('game-status');
        this.turnElement = document.getElementById('current-player');
        this.restartBtn = document.getElementById('restart-btn');
        this.scoreElements = {
            white: document.querySelector('.player.white .score'),
            black: document.querySelector('.player.black .score')
        };
        
        this.addEventListeners();
        this.updateDisplay();
        this.updateGameCounters();
    }
    
    addEventListeners() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.restartBtn.addEventListener('click', () => this.restartGame());
    }
    
    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);
        
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }
        
        this.makeMove(index);
    }
    
    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.cells[index].textContent = this.currentPlayer === 'white' ? '♕' : '♛';
        this.cells[index].classList.add(this.currentPlayer);
        
        if (this.checkWin()) {
            this.endGame('win');
        } else if (this.checkDraw()) {
            this.endGame('draw');
        } else {
            this.switchPlayer();
        }
        
        this.updateDisplay();
    }
    
    checkWin() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }
    
    checkDraw() {
        return this.board.every(cell => cell !== '');
    }
    
    endGame(result) {
        this.gameActive = false;
        this.totalGames++;
        
        if (result === 'win') {
            this.scores[this.currentPlayer]++;
            this.statusElement.textContent = `${this.currentPlayer.charAt(0).toUpperCase() + this.currentPlayer.slice(1)} Wins! 🎉`;
            this.statusElement.className = 'game-status win';
        } else {
            this.totalDraws++;
            this.statusElement.textContent = "It's a Draw! 🤝";
            this.statusElement.className = 'game-status draw';
        }
        
        this.updateScores();
        this.updateGameCounters();
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
    }
    
    updateDisplay() {
        this.turnElement.textContent = this.gameActive ? 
            `${this.currentPlayer.charAt(0).toUpperCase() + this.currentPlayer.slice(1)}'s Turn` : '';
    }
    
    updateScores() {
        this.scoreElements.white.textContent = this.scores.white;
        this.scoreElements.black.textContent = this.scores.black;
    }
    
    updateGameCounters() {
        // Update total games counter
        const totalGamesElement = document.getElementById('total-games');
        if (totalGamesElement) {
            totalGamesElement.textContent = this.totalGames;
        }
        
        // Update total draws counter
        const totalDrawsElement = document.getElementById('total-draws');
        if (totalDrawsElement) {
            totalDrawsElement.textContent = this.totalDraws;
        }
    }
    
    restartGame() {
        this.board = Array(9).fill('');
        
        // Alternate starting player
        this.startingPlayer = this.startingPlayer === 'white' ? 'black' : 'white';
        this.currentPlayer = this.startingPlayer;
        
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('white', 'black');
        });
        
        this.statusElement.textContent = '';
        this.statusElement.className = 'game-status';
        
        this.updateDisplay();
        this.updateGameCounters();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
