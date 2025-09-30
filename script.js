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

const player = (name, marker) => {
    return {name, marker};
}

