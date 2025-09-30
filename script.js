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
    }

    function switchPlayer() {
        
    }
})


const cells = document.querySelectorAll('.grid');

cells.forEach(cell => {
    addEventListener('click', (e)=>{
        const index = e.target.dataset.index;
        console.log(index);
        gameController.playRound(Number(index));
    });
});

const displayController = (function() {

})
