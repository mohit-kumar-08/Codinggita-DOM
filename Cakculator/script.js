let btn1 = document.querySelector("#one");
let btn2 = document.querySelector("#two");
let btn3 = document.querySelector("#three");
let btn4 = document.querySelector("#four");
let btn5 = document.querySelector("#five");
let btn6 = document.querySelector("#six");
let btn7 = document.querySelector("#seven");
let btn8 = document.querySelector("#eight");
let btn9 = document.querySelector("#nine");
let btn0 = document.querySelector("#zero");
let btnAdd = document.querySelector("#addition");
let btnSub = document.querySelector("#subtraction");
let btnMul = document.querySelector("#multiplication");
let btnDiv = document.querySelector("#division");
let btnClear = document.querySelector("#c");
let btnResult = document.querySelector("#equal-to");


let resultDisplay = document.querySelector(".result");

let addition = false;
let subtraction = false;
let multiplication = false;
let division = false;

let result = "";



btnAdd.addEventListener("click", () => {
    addition = true;
    subtraction = false;
    multiplication = false;
    division = false;
});
btnSub.addEventListener("click", () => {
    addition = false;
    subtraction = true;
    multiplication = false;
    division = false;
});
btnMul.addEventListener("click", () => {
    addition = false;
    subtraction = false;
    multiplication = true;
    division = false;
});
btnDiv.addEventListener("click", () => {
    addition = false;
    subtraction = false;
    multiplication = false;
    division = true;
});


btnClear.addEventListener("click", () => {
    addition = false;
    subtraction = false;
    multiplication = false;
    division = false;
    result = "";
    resultDisplay.textContent = "";
});

btnResult.addEventListener("click", () => {
    resultDisplay.textContent = eval(result)
    result = ""
})


btn1.addEventListener("click", () => {
    if (addition) {
        result += "+" + "1";
        addition = false;
    } else if (subtraction) {
        result += "-" + "1";
        subtraction = false
    } else if (multiplication) {
        multiplication =+ "*" + "1"
    } else if (division) {
        division = false
        result += "/" + "1"
    } else {
        result += "1"
    }
    resultDisplay.textContent = result;
});

btn2.addEventListener("click", () => {
    if (addition) {
        result += "+" + "2";
        addition = false;
    } else if (subtraction) {
        result += "-" + "2";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "2"
        multiplication = false
    } else if (division) {
        result += "/" + "2"
        division = false
    } else {
        result += "2"
    }
    resultDisplay.textContent = result; 
});

btn3.addEventListener("click", () => {
    if (addition) {
        result += "+" + "3";
        addition = false;
    } else if (subtraction) {
        result += "-" + "3";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "3"
        multiplication = false
    } else if (division) {
        result += "/" + "3"
        division = false
    } else {
        result += 3
    }
    resultDisplay.textContent = result; 
});

btn4.addEventListener("click", () => {
    if (addition) {
        result += "+" + "4";
        addition = false;
    } else if (subtraction) {
        result += "-" + "4";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "4"
        multiplication = false
    } else if (division) {
        result += "/" + "4"
        division = false
    } else {
        result += "4"
    }
    resultDisplay.textContent = result; 
});

btn5.addEventListener("click", () => {
    if (addition) {
        result += "+" + "5";
        addition = false;
    } else if (subtraction) {
        result += "-" + "5";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "5"
        multiplication = false
    } else if (division) {
        result += "/" + "5"
        division = false
    } else {
        result += "5"
    }
    resultDisplay.textContent = result; 
});

btn6.addEventListener("click", () => {
    if (addition) {
        result += "+" + "6";
        addition = false;
    } else if (subtraction) {
        result += "-" + "6";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "6"
        multiplication = false
    } else if (division) {
        result += "/" + "6"
        division = false
    } else {
        result += "6"
    }
    resultDisplay.textContent = result; 
});

btn7.addEventListener("click", () => {
    if (addition) {
        result += "+" + "7";
        addition = false;
    } else if (subtraction) {
        result += "-" + "7";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "7"
        multiplication = false
    } else if (division) {
        result += "/" + "7"
        division = false
    } else {
        result += "7"
    }
    resultDisplay.textContent = result; 
});

btn8.addEventListener("click", () => {
    if (addition) {
        result += "+" + "8";
        addition = false;
    } else if (subtraction) {
        result += "-" + "8";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "8"
        multiplication = false
    } else if (division) {
        result += "/" + "8"
        division = false
    } else {
        result += "8"
    }
    resultDisplay.textContent = result; 
});

btn9.addEventListener("click", () => {
    if (addition) {
        result += "+" + "9";
        addition = false;
    } else if (subtraction) {
        result += "-" + "9";
        subtraction = false
    } else if (multiplication) {
        result += "*" + "9"
        multiplication = false
    } else if (division) {
        result += "/" + "9"
        division = false
    } else {
        result += "9"
    }
    resultDisplay.textContent = result; 
});

btn0.addEventListener("click", () => {
    if (addition) {
        result += "+" + "0";
        addition = false
    } else if (subtraction) {
        result += "-" + "0"
        subtraction = false
    } else if (multiplication) {
        result += "*" + "0"
        multiplication = false
    } else if (division) {
        result += "/" + "0"
        division = false
    } else {
        result += "0"
    }
    resultDisplay.textContent = result; 
});
