// =====================================
// ADVANCED SMART CALCULATOR
// =====================================

const display = document.getElementById("display");
const preview = document.getElementById("preview");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");

let memory = 0;
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

// =====================================
// DISPLAY FUNCTIONS
// =====================================

function appendValue(value){

    display.value += value;

    updatePreview();

}

function clearDisplay(){

    display.value = "";
    preview.innerHTML = "";

}

function deleteLast(){

    display.value =
    display.value.slice(0,-1);

    updatePreview();

}

// =====================================
// PREVIEW RESULT
// =====================================

function updatePreview(){

    try{

        if(display.value.trim() === ""){

            preview.innerHTML = "";
            return;

        }

        let exp =
        display.value
        .replace(/sqrt\(/g,"Math.sqrt(");

        let result = eval(exp);

        if(result !== undefined){

            preview.innerHTML =
            "= " + result;

        }

    }
    catch{

        preview.innerHTML =
        "";

    }

}

// =====================================
// CALCULATE
// =====================================

function calculate(){

    try{

        let expression =
        display.value;

        expression =
        expression.replace(
        /sqrt\(/g,
        "Math.sqrt("
        );

        let result =
        eval(expression);

        if(!isFinite(result)){

            throw new Error();

        }

        addToHistory(
        display.value,
        result
        );

        display.value =
        result;

        preview.innerHTML =
        "";

    }

    catch{

        display.value =
        "Error";

    }

}

// =====================================
// HISTORY
// =====================================

function addToHistory(expression,result){

    const item =
    `${expression} = ${result}`;

    history.unshift(item);

    if(history.length > 30){

        history.pop();

    }

    localStorage.setItem(
    "calcHistory",
    JSON.stringify(history)
    );

    renderHistory();

}

function renderHistory(){

    historyList.innerHTML = "";

    history.forEach(item=>{

        const li =
        document.createElement("li");

        li.innerHTML = item;

        historyList.appendChild(li);

    });

}

function clearHistory(){

    history = [];

    localStorage.removeItem(
    "calcHistory"
    );

    renderHistory();

}

// =====================================
// MEMORY FUNCTIONS
// =====================================

function memoryClear(){

    memory = 0;

}

function memoryRecall(){

    display.value += memory;

}

function memoryAdd(){

    try{

        memory +=
        Number(display.value);

    }
    catch{}

}

function memorySubtract(){

    try{

        memory -=
        Number(display.value);

    }
    catch{}

}

// =====================================
// COPY RESULT
// =====================================

function copyResult(){

    navigator.clipboard
    .writeText(display.value);

    alert(
    "Result Copied"
    );

}

// =====================================
// DOWNLOAD HISTORY
// =====================================

function downloadHistory(){

    const text =
    history.join("\n");

    const blob =
    new Blob(
    [text],
    {
        type:"text/plain"
    }
    );

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "calculator-history.txt";

    link.click();

}

// =====================================
// DARK / LIGHT THEME
// =====================================

// =====================================
// THEME TOGGLE
// =====================================

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light"
);

if(
document.body.classList.contains(
"light"
)
){

localStorage.setItem(
"theme",
"light"
);

themeToggle.innerHTML =
"🌙 Dark Mode";

}
else{

localStorage.setItem(
"theme",
"dark"
);

themeToggle.innerHTML =
"☀ Light Mode";

}

}
);

// =====================================
// LOAD SAVED THEME
// =====================================

if(
localStorage.getItem("theme")
===
"light"
){

document.body.classList.add(
"light"
);

themeToggle.innerHTML =
"🌙 Dark Mode";

}
else{

themeToggle.innerHTML =
"☀ Light Mode";

}

// =====================================
// KEYBOARD SUPPORT
// =====================================

document.addEventListener(
"keydown",
function(e){

const key = e.key;

if(
"0123456789+-*/.%()"
.includes(key)
){

appendValue(key);

}

if(key === "Enter"){

e.preventDefault();

calculate();

}

if(key === "Backspace"){

deleteLast();

}

if(key === "Escape"){

clearDisplay();

}

}
);

// =====================================
// SCIENTIFIC SHORTCUTS
// =====================================

function sqrt(){

    display.value =
    `sqrt(${display.value})`;

}

// =====================================
// INIT
// =====================================

renderHistory();
updatePreview();