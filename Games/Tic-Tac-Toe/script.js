let game = document.querySelector(".tic-tac-toe-container");
let box = document.getElementsByClassName("box");
let input = document.getElementsByClassName("input-box");
let winner = document.querySelector(".winner-announcement");
let turnCounter = document.querySelector(".turn-container");
let gameStarter = document.querySelector(".game-starter");
let xStart = document.querySelector("#start-with-x");
let oStart = document.querySelector("#start-with-o");


let turn = "X";

window.addEventListener("load", () => {
    game.style.display = "none";
    turnCounter.style.display = "none"
    winner.style.display = "none";
});

xStart.addEventListener("click", () => {
    turn = "X";
    turnCounter.textContent = "X's turn"
    gameStarter.style.display = "none";
    game.style.display = "grid";
    turnCounter.style.display = "flex";
    winner.style.display = "block";
});

oStart.addEventListener("click", () => {
    turn = "O";
    turnCounter.textContent = "O's turn"
    gameStarter.style.display = "none";
    game.style.display = "grid";
    turnCounter.style.display = "flex";
    winner.style.display = "block";
});

let winConditions = [[0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]];

function win() {
    for (let i = 0; i < winConditions.length; i++) {
        let text = []
        for (let j = 0; j < winConditions[i].length; j++) {
            let index = winConditions[i][j]
            text[j] = input[index].textContent
        }
        console.log(text)
        if (text[0] == text[1] && text[1] == text[2] && text[0] != "") {
            winner.textContent = `${text[0]} Wins`;
            game.style.display = "none";
            turnCounter.style.display = "none"
        }
    }
};
for (let i = 0; i < box.length; i++) {
    box[i].addEventListener("click", () => {
        if (input[i].textContent == "X" || input[i].textContent == "O") {
        } else if (turn == "X") {
            turnCounter.textContent = "O's turn"
            input[i].textContent = "X";
            input[i].style.color = "red"; 
            turn = "O"
        } else {
            turnCounter.textContent = "X's turn"
            input[i].textContent = "O";
            input[i].style.color = "blue"; 
            turn = "X";
        }
        win()
    })
};

