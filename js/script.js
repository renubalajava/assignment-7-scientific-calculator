//========================
// DOM ELEMENTS
//========================

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");
const historyList = document.getElementById("historyList");


//========================
// VARIABLES
//========================

let history = [];


//========================
// LOAD HISTORY
//========================

window.onload = function () {

    const savedHistory = localStorage.getItem("calculatorHistory");

    if (savedHistory) {

        history = JSON.parse(savedHistory);

        displayHistory();

    }

}


//========================
// GET VALUES
//========================

function getValues() {

    return {

        a: Number(num1.value),
        b: Number(num2.value)

    };

}


//========================
// SHOW RESULT
//========================

function showResult(value) {

    result.innerHTML = value;

}


//========================
// ADD HISTORY
//========================

function addHistory(text) {

    history.unshift(text);

    localStorage.setItem(
        "calculatorHistory",
        JSON.stringify(history)
    );

    displayHistory();

}


//========================
// DISPLAY HISTORY
//========================

function displayHistory() {

    historyList.innerHTML = "";

    history.forEach(item => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.textContent = item;

        historyList.appendChild(div);

    });

}


//========================
// COPY RESULT
//========================

function copyResult() {

    navigator.clipboard.writeText(result.innerText);

    alert("Result Copied");

}


//========================
// COPY HISTORY
//========================

function copyHistory() {

    navigator.clipboard.writeText(history.join("\n"));

    alert("History Copied");

}


//========================
// CLEAR HISTORY
//========================

function clearHistory() {

    history = [];

    localStorage.removeItem("calculatorHistory");

    displayHistory();

}


//========================
// CLEAR ALL
//========================

function clearAll() {

    num1.value = "";

    num2.value = "";

    result.innerHTML = "0";

}


//========================
// DARK MODE
//========================

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

}
//========================
// ADDITION
//========================

function add() {

    const { a, b } = getValues();

    const ans = a + b;

    showResult(ans);

    addHistory(`${a} + ${b} = ${ans}`);

}

//========================
// SUBTRACTION
//========================

function subtract() {

    const { a, b } = getValues();

    const ans = a - b;

    showResult(ans);

    addHistory(`${a} - ${b} = ${ans}`);

}

//========================
// MULTIPLICATION
//========================

function multiply() {

    const { a, b } = getValues();

    const ans = a * b;

    showResult(ans);

    addHistory(`${a} × ${b} = ${ans}`);

}

//========================
// DIVISION
//========================

function divide() {

    const { a, b } = getValues();

    if (b === 0) {

        alert("Cannot divide by zero");

        return;

    }

    const ans = a / b;

    showResult(ans);

    addHistory(`${a} ÷ ${b} = ${ans}`);

}

//========================
// PERCENTAGE
//========================

function percentage() {

    const { a, b } = getValues();

    const ans = (a / b) * 100;

    showResult(ans.toFixed(2) + "%");

    addHistory(`${a}/${b} ×100 = ${ans.toFixed(2)}%`);

}

//========================
// POWER
//========================

function power() {

    const { a, b } = getValues();

    const ans = Math.pow(a, b);

    showResult(ans);

    addHistory(`${a}^${b} = ${ans}`);

}

//========================
// SQUARE
//========================

function square() {

    const { a } = getValues();

    const ans = a * a;

    showResult(ans);

    addHistory(`${a}² = ${ans}`);

}

//========================
// CUBE
//========================

function cube() {

    const { a } = getValues();

    const ans = a * a * a;

    showResult(ans);

    addHistory(`${a}³ = ${ans}`);

}

//========================
// SQUARE ROOT
//========================

function sqrtValue() {

    const { a } = getValues();

    const ans = Math.sqrt(a);

    showResult(ans);

    addHistory(`√${a} = ${ans}`);

}

//========================
// CUBE ROOT
//========================

function cbrtValue() {

    const { a } = getValues();

    const ans = Math.cbrt(a);

    showResult(ans);

    addHistory(`∛${a} = ${ans}`);

}

//========================
// RECIPROCAL
//========================

function reciprocal() {

    const { a } = getValues();

    const ans = 1 / a;

    showResult(ans);

    addHistory(`1/${a} = ${ans}`);

}

//========================
// FACTORIAL
//========================

function factorial() {

    const { a } = getValues();

    let fact = 1;

    for (let i = 1; i <= a; i++) {

        fact *= i;

    }

    showResult(fact);

    addHistory(`${a}! = ${fact}`);

}

//========================
// SIN
//========================

function sinValue() {

    const { a } = getValues();

    const ans = Math.sin(a * Math.PI / 180);

    showResult(ans.toFixed(4));

    addHistory(`sin(${a}) = ${ans.toFixed(4)}`);

}

//========================
// COS
//========================

function cosValue() {

    const { a } = getValues();

    const ans = Math.cos(a * Math.PI / 180);

    showResult(ans.toFixed(4));

    addHistory(`cos(${a}) = ${ans.toFixed(4)}`);

}

//========================
// TAN
//========================

function tanValue() {

    const { a } = getValues();

    const ans = Math.tan(a * Math.PI / 180);

    showResult(ans.toFixed(4));

    addHistory(`tan(${a}) = ${ans.toFixed(4)}`);

}

//========================
// LOG
//========================

function logValue() {

    const { a } = getValues();

    const ans = Math.log10(a);

    showResult(ans.toFixed(4));

    addHistory(`log(${a}) = ${ans.toFixed(4)}`);

}

//========================
// LN
//========================

function lnValue() {

    const { a } = getValues();

    const ans = Math.log(a);

    showResult(ans.toFixed(4));

    addHistory(`ln(${a}) = ${ans.toFixed(4)}`);

}

//========================
// PI
//========================

function piValue() {

    showResult(Math.PI);

    addHistory(`π = ${Math.PI}`);

}

//========================
// E
//========================

function eValue() {

    showResult(Math.E);

    addHistory(`e = ${Math.E}`);

}

//========================
// RANDOM
//========================

function randomValue() {

    const ans = Math.random();

    showResult(ans.toFixed(6));

    addHistory(`Random = ${ans.toFixed(6)}`);

}

//========================
// KEYBOARD SHORTCUTS
//========================

document.addEventListener("keydown", function(event){

    if(event.key==="Enter"){

        add();

    }

    if(event.key==="Escape"){

        clearAll();

    }

});