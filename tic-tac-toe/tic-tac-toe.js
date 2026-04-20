const boxs = document.querySelectorAll(".playBox");
const resetBtn = document.querySelector("#resetBtn");
const playBoard = document.querySelector("#playBoardContainer");
let count_O_score = 0;
let count_X_score = 0;

//creat the winning line
const line = document.createElement("div");
line.classList.add("winning-line");

let start, end, x1, y1, x2, y2, boxSide, length, angle, playBoardObj, playBoardWidth ;
let gameOver = false; //this is created for not taking input in winning time(half of a second)

// clear the board and remove the winning line after any result
// return void
function clearBoard()
{
    setTimeout(() => {
        // this will clear the board after 0.5 second after its call
        if(document.querySelector(".winning-line") != null) { //this will remove the winning line
            document.querySelector("body").removeChild(line);
        }
        for(let i=0 ; i<boxs.length ; i++) { //this will clear the all boxs
            boxs[i].textContent = '';
        }
        gameOver = false;
    }, 500);
}

// draw the winninglet
// return void
function drawWinningLine(a,b)
{
    start = boxs[a].getBoundingClientRect();
    end = boxs[b].getBoundingClientRect();

    x1 = start.right ;
    y1 = start.bottom ;
    x2 = end.right ;
    y2 = end.bottom ;

    boxSide = start.right - start.left;

    length = Math.hypot(x2 - x1, y2 - y1) + boxSide;
    angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    // line.style.width = length + 'px';
    // line.style.left = start.left + 'px';
    // line.style.top = start.top + 'px';
    // line.style.transform = `rotate(${angle}deg)`;

    // document.body.appendChild(line);
}

// this function convert 1d array to 2d array
// return 2D array
function convert1DTo2D(arr , column)
{
    // "arr" is 1D array (length = any perfect squar) and "column" is the number of column for required 2D array
    const result = [];
    for(let i=0 ; i<arr.length ; i+=column) {
        result.push(arr.slice(i , i + column));
    }
    return result;
}

// check for any result.
// return : If any one win, return the winner symbol (O or X) and if draw, return '' (empty charracter)
function checkWin(a)  //here 'a' represent a 2D array, the tic-tac-toe board
{
    for(let i=0 ; i<3 ; i++) {
        if(a[i][0] === a[i][1] && a[i][1] === a[i][2] && a[i][0] != '') {
            //check horizontally
            drawWinningLine(i*3 , i*3+2);

            line.style.width = length + 'px';
            line.style.left = start.left + 'px';
            line.style.top = start.top + boxSide/2 + 'px';
            line.style.transform = `rotate(${angle}deg)`;

            return a[i][0];
        }
    }

    for(let i=0 ; i<3 ; i++) {
        if(a[0][i] === a[1][i] && a[1][i] === a[2][i] && a[0][i] != '') {
            //check vertically
            drawWinningLine(i , i+6);

            line.style.width = length + 'px';
            line.style.left = start.left + boxSide/2 + 'px';
            line.style.top = start.top + 'px';
            line.style.transform = `rotate(${angle}deg)`;

            return a[0][i];
        }
    }

    //angular check
    if(a[0][0] === a[1][1] && a[1][1] === a[2][2] && a[0][0] != '') {
        playBoardObj = playBoard.getBoundingClientRect();
        start = boxs[0].getBoundingClientRect();
        end = boxs[8].getBoundingClientRect();

        x1 = start.right ;
        y1 = start.bottom ;
        x2 = end.right ;
        y2 = end.bottom ;

        playBoardWidth = playBoardObj.bottom - playBoardObj.top;
        length = playBoardWidth * 2 ** (1/2);
        angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

        line.style.width = length + 'px';
        line.style.left = start.left + 'px';
        line.style.top = start.top + 'px';
        line.style.transform = `rotate(${angle}deg)`;

        return a[0][0];
    }
    if(a[0][2] === a[1][1] && a[1][1] === a[2][0] && a[0][2] != '') {

        playBoardObj = playBoard.getBoundingClientRect();
        start = boxs[2].getBoundingClientRect();
        end = boxs[6].getBoundingClientRect();

        x1 = start.right ;
        y1 = start.bottom ;
        x2 = end.right ;
        y2 = end.bottom ;

        playBoardWidth = playBoardObj.bottom - playBoardObj.top;
        length = playBoardWidth * 2 ** (1/2);
        angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

        line.style.width = length + 'px';
        line.style.left = start.right + 'px';
        line.style.top = start.top + 'px';
        line.style.transform = `rotate(${angle}deg)`;

        return a[0][2];
    }

    return '';
}

resetBtn.onclick = () => {
    document.querySelector("#OScore").textContent = 0; count_O_score = 0;
    document.querySelector("#XScore").textContent = 0; count_X_score = 0;
    document.querySelector("#resultContainer").textContent = '----------';

    // clearBoard(); //here we can't call the clearBoard() function for 0.5 second delay

    if(document.querySelector(".winning-line") != null) { //this will remove the winning line
        document.querySelector("body").removeChild(line);
    }
    for(let i=0 ; i<boxs.length ; i++) { //this will clear the all boxs
        boxs[i].textContent = '';
    }
}

function findMinIdx(arr) {
    if(arr.length == 0) return;
    let minIdx = 0;
    for(let i=1; i<arr.length; i++) {
        if(arr[i] < arr[minIdx]) {
            minIdx = i;
        }
    }
    return minIdx;
}

function findMaxIdx(arr) {
    if(arr.length == 0) return;
    let maxIdx = 0;
    for(let i=1; i<arr.length; i++) {
        if(arr[i] > arr[maxIdx]) {
            maxIdx = i;
        }
    }
    return maxIdx;
}

// return who win ('O' or 'X'). return 'D' for draw and '' for in_progress
function checkWinForAI(board) {
    // Check rows
    for (let i = 0; i < 3; i++) {
        if ( board[i][0] !== '' && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
            return board[i][0]; // X or Y
        }
    }

    // Check columns
    for (let j = 0; j < 3; j++) {
        if (board[0][j] !== '' && board[0][j] === board[1][j] && board[1][j] === board[2][j]) {
            return board[0][j];
        }
    }

    // Main diagonal
    if (board[0][0] !== '' && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
        return board[0][0];
    }

    // Anti-diagonal
    if (board[0][2] !== '' && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
        return board[0][2];
    }

    // Check if empty cells exist
    for (let row of board) {
        for (let cell of row) {
            if (cell === '') {
                return '';
            }
        }
    }

    return 'D';
}


function valueOfWay(board, numEmptyCell, isX)
{
    let boardCopy;

    if(numEmptyCell <= 4) {
        const winner = checkWinForAI(board);
        if(winner === 'X') return {value: 1, depth: 0};
        else if(winner === 'O') return {value: -1, depth: 0};
        else if(winner === 'D') return {value: 0, depth: 0};
    }

    const valueArr = [];
    const depthArr = [];

    if(isX == true) {
        for(let i=0; i<numEmptyCell; i++) {
            boardCopy = board.map(row => [...row]);
            let r, c, p=i;
            let flag = false;
            
            for(r=0; r<3; r++) {
                for(c=0; c<3; c++) {
                    if(boardCopy[r][c] === '') {
                        if(p == 0) {
                            boardCopy[r][c] = 'O';
                            flag = true;
                            break;
                        }else {
                            p--;
                        }
                    }
                }
                if(flag) break;
            }

            let obj = valueOfWay(boardCopy, numEmptyCell-1, false)
            valueArr.push(obj.value);
            depthArr.push(obj.depth);
        }
    }
    else {
        for(let i=0; i<numEmptyCell; i++) {
            boardCopy = board.map(row => [...row]);
            let r, c, p=i;
            let flag = false;
            
            for(r=0; r<3; r++) {
                for(c=0; c<3; c++) {
                    if(boardCopy[r][c] === '') {
                        if(p == 0) {
                            boardCopy[r][c] = 'X';
                            flag = true;
                            break;
                        }else {
                            p--;
                        }
                    }
                }
                if(flag) break;
            }

            let obj = valueOfWay(boardCopy, numEmptyCell-1, true);
            valueArr.push(obj.value);
            depthArr.push(obj.depth);
        }
    }

    // console.log(valueArr);
    // return isX ? findMin(valueArr) : findMax(valueArr);

    let obj;
    if(isX) {
        let minIdx = findMinIdx(valueArr);
        obj = {
            value: valueArr[minIdx],
            depth: depthArr[minIdx] + 1
        }
    }
    else {
        let maxIdx = findMaxIdx(valueArr);
        obj = {
            value: valueArr[maxIdx],
            depth: depthArr[maxIdx] + 1
        }
    }

    return obj;
}

// return the index of the 1D board's index which computer will choose
function chooseCell(board) {
    let countEmptyCell = 0;

    const emptyCellInfo = [];  // to store 1D array's index in which the actual cell's value is present

    // count total number of empty cells
    for(let i=0; i<3; i++) {
        for(let j=0; j<3; j++) {
            if(board[i][j] == '') {
                emptyCellInfo.push(i*3 + j);  // push simplefied 1D board's index
                countEmptyCell ++;
            }
        }
    }

    const valueArr = [];
    const depthArr = [];

    // calculating every possible way's weight or value. And store in an array
    let obj;
    let boardCopy;
    for(let i=0; i<countEmptyCell; i++) {

        boardCopy = board.map(row => [...row]);
        let r, c, p=i;
        let flag = false;
        
        for(r=0; r<3; r++) {
            for(c=0; c<3; c++) {
                if(boardCopy[r][c] === '') {
                    if(p == 0) {
                        boardCopy[r][c] = 'O';
                        flag = true;
                        break;
                    }else {
                        p--;
                    }
                }
            }
            if(flag) break;
        }

        obj = valueOfWay(boardCopy, countEmptyCell-1, false);  // false because computer will play with 'O'
        valueArr.push(obj.value);
        depthArr.push(obj.depth);
    }

    const minValueIdxArr = [];  // store indexs of min value of valueArr if there are multiple minimum value present in valueArr

    let minValueIdx = findMinIdx(valueArr);
    for(let i=0; i<valueArr.length; i++) {
        if(valueArr[i] == valueArr[minValueIdx])
        minValueIdxArr.push(i);
    }

    let minDepthIdx = minValueIdxArr[0];
    for(let i=1; i<minValueIdxArr.length; i++) {
        if(depthArr[minDepthIdx] > depthArr[minValueIdxArr[i]]) {
            minDepthIdx = minValueIdxArr[i];
        }
    }

    return minDepthIdx;  // return the 1D idx of empty cell's array
}


let currentPlayer = 'X';
const boxContent = [];  // store the content of all cell
let new2DArr = [];  // 2D form of boxContent array
let flag = true;  // why this flag is set ? :-  when computer will think the move, user can not interact with the board

const OScore = document.querySelector('#OScore');
const XScore = document.querySelector('#XScore');

const mode = document.querySelector('#mode');

mode.addEventListener('change', ()=> {
    resetBtn.click();  // reset all when mode is changed

    if(mode.value === "player v/s computer") {
        document.querySelector('#scoreOf_O').innerHTML = `Computer's (<b>O</b>) Score`;
        document.querySelector('#scoreOf_X').innerHTML = `Your (<b>X</b>) Score`;

        boxs.forEach(cell => {
            //"cell" represents the each cell of the tic-tac-toe board
            cell.onclick = () => {
                if(flag && cell.textContent === '' && !gameOver) {
                    cell.textContent = 'X';

                    //boxContent will contain the content of all boxs
                    for(let i = 0 ; i < boxs.length ; i++) {
                        boxContent[i] = boxs[i].textContent;
                    }
                    if(!boxContent.includes('')) { // board is full //Draw
                        // boxContent.includes('') <====== it find the '' element and return true or false
                        document.querySelector("#resultContainer").textContent = "Draw";
                        gameOver = true;
                        clearBoard();
                    }

                    new2DArr = convert1DTo2D(boxContent , 3);
                    let check = checkWin(new2DArr);

                    if(check == 'X') {
                        // X win
                        document.body.appendChild(line);
                        document.querySelector("#resultContainer").textContent = "Player X Win";
                        count_X_score ++;
                        gameOver = true;
                        clearBoard();
                    }
                    else if(check == 'O') {
                        // O win
                        document.body.appendChild(line);
                        document.querySelector("#resultContainer").textContent = "Player O Win";
                        count_O_score ++;
                        gameOver = true;
                        clearBoard();
                    }

                    //---------------Computer's move-----------------------

                    const emptyCellArr = [];
                    for(let i=0; i<boxs.length; i++) {
                        if(boxs[i].textContent === '')
                        emptyCellArr.push(boxs[i]);
                    }
                    // computer choose the cell and put 'O'
                    let computerChoosenIdx = chooseCell(new2DArr);

                    flag = false;  // now computer will think. so flag = false.  In this time user can not interact with board
                    setTimeout(() => {

                        if(computerChoosenIdx != undefined)
                        emptyCellArr[computerChoosenIdx].textContent = 'O';

                        // from here all process will be execute which were executed after user move

                        for(let i = 0 ; i < boxs.length ; i++) {
                            boxContent[i] = boxs[i].textContent;
                        }
                        if(!boxContent.includes('')) { // board is full //Draw
                            // boxContent.includes('') <====== it find the '' element and return true or false
                            document.querySelector("#resultContainer").textContent = "Draw";
                            gameOver = true;
                            clearBoard();
                        }

                        new2DArr = convert1DTo2D(boxContent , 3);
                        check = checkWin(new2DArr);

                        if(check == 'X') {
                            // X win
                            document.body.appendChild(line);
                            document.querySelector("#resultContainer").textContent = "Player X Win";
                            count_X_score ++;
                            gameOver = true;
                            clearBoard();
                        }
                        else if(check == 'O') {
                            // O win
                            document.body.appendChild(line);
                            document.querySelector("#resultContainer").textContent = "Player O Win";
                            count_O_score ++;
                            gameOver = true;
                            clearBoard();
                        }

                        OScore.textContent = count_O_score;
                        XScore.textContent = count_X_score;

                        flag = true;  // when the computer's thinking process is completed then flag = true again. Thats mean user can interact (give move) with board now.
                    },230);

                }
                OScore.textContent = count_O_score;
                XScore.textContent = count_X_score;
            };
        });
    }

    else if(mode.value === "player v/s player") {
        document.querySelector('#scoreOf_O').innerHTML = `Player <b>O</b> Score`;
        document.querySelector('#scoreOf_X').innerHTML = `Player <b>X</b> Score`;

        boxs.forEach(cell => {
            //"cell" represents the each cell of the tic-tac-toe board
            cell.onclick = () => {
                if(cell.textContent === '' && !gameOver) {
                    cell.textContent = currentPlayer;

                    //boxContent will contain the content of all boxs
                    for(let i = 0 ; i < boxs.length ; i++) {
                        boxContent[i] = boxs[i].textContent;
                    }
                    if(!boxContent.includes('')) { // board is full //Draw
                        // boxContent.includes('') <====== it find the '' element and return true or false
                        document.querySelector("#resultContainer").textContent = "Draw";
                        gameOver = true;
                        clearBoard();
                    }

                    new2DArr = convert1DTo2D(boxContent , 3);
                    let check = checkWin(new2DArr);

                    if(check == 'X') {
                        // X win
                        document.body.appendChild(line);
                        document.querySelector("#resultContainer").textContent = "Player X Win";
                        count_X_score ++;
                        gameOver = true;
                        clearBoard();
                    }
                    else if(check == 'O') {
                        // O win
                        document.body.appendChild(line);
                        document.querySelector("#resultContainer").textContent = "Player O Win";
                        count_O_score ++;
                        gameOver = true;
                        clearBoard();
                    }

                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X'; //update currentPlayer
                }
                document.querySelector("#OScore").textContent = count_O_score;
                document.querySelector("#XScore").textContent = count_X_score;
            };
        });
    }

});

mode.dispatchEvent(new Event('change'));  // trigger change event first time with no change of value. just trigger change Event to start.
