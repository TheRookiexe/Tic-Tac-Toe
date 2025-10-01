const  gameBoard = (function() {
    board = ["", "", "", "", "", "", "", "", "",];

    function setCell(index, marker) {
        if(board[index]===""){
            board[index]= marker;
            return true;
        }
        return false;
    };

    function getCell(index) {
        return board[index];
    };

    function resetBoard() {
        board = ["", "", "", "", "", "", "", "", "",];
    }

    function getBoard() {
        return [...board];
    };

    return {setCell, getCell, getBoard, resetBoard};
})();

const Player = (name, marker) => {
    return {name, marker};
}

const gameController = (function() {
    const playerX = Player('player X', 'X');
    const playerO = Player('playerO', 'O');
    currPlayer = playerX;
    gameOver = false;

    function playRound(index) {
        const board = gameBoard.getBoard();
        if(gameOver || board[index]!=="") return;

        gameBoard.setCell(index, currPlayer.marker);
        displayController.updateDisplay();
        
        if(checkWin((currPlayer.marker))) {
            gameOver = true;
            displayController.showWinner(currPlayer.name);
            return;
        }

        if(checkTie()){
            gameOver = true;
            displayController.showTie();
            return;
        }

        switchPlayer();
    }



    function switchPlayer() {
        currPlayer = currPlayer === playerX ? playerO : playerX;
    }

    function checkWin(marker) {
        const board = gameBoard.getBoard();
        const winCombs = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];

        return winCombs.some(combo => combo.every(index => board[index] === marker));
    }

    function checkTie() {
        return gameBoard.getBoard().every(cell => cell !== "");
    };

    function restartGame() {
        gameBoard.resetBoard();
        gameOver = false;
        currPlayer = playerX;
        displayController.updateDisplay();
    }

    return {playRound, restartGame};
})();


const cells = document.querySelectorAll('.grid');

cells.forEach(cell => {
    cell.addEventListener('click', (e)=>{
        cell.classList.add('x-clicked');
        const index = e.target.dataset.index;
        gameController.playRound(index);
    });
});


const displayController = (function() {
    const cells = document.querySelectorAll('.grid');
    const messageElement = document.querySelector('.message'); 

    function updateDisplay() {
        const board = gameBoard.getBoard();
        board.forEach((marker, index) => {
            cells[index].textContent = marker;
        });
    }

    function showWinner(playerName) {
        messageElement.textContent = `${playerName} wins!`;
    }

    function showTie() {
        messageElement.textContent = `It's a tie!`;
    }

    return { updateDisplay, showWinner, showTie };
})();

document.getElementById('restart').addEventListener('click', ()=> {
    gameController.restartGame();
    location.reload();
});
