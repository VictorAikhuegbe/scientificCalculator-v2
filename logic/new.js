const display=document.getElementById('result');


/* ---------DarkMode/LightMode Toggle Start -------*/

const toggleBtn = document.getElementById("theme-toggle");



toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.innerHTML = "&#9728 Light Mode";
  } else {
    toggleBtn.innerHTML = "&#127769 Dark Mode";
  }
});
/* ------------ DarkMode/LightMode Toggle End ---------*/

// Scientific/basic mode Toggle Start
const modeToggle = document.getElementById("mode-toggle");
let isScientific = true;

modeToggle.addEventListener("click", () => {
  const scientificButtons = document.querySelectorAll(".btn");

  if (isScientific) {
    scientificButtons.forEach(btn => btn.classList.add("hidden"));
    modeToggle.textContent = "Switch to Scientific Mode";
    isScientific = false;
  } else {
    scientificButtons.forEach(btn => btn.classList.remove("hidden"));
    modeToggle.textContent = "Switch to Basic Mode";
    isScientific = true;
  }
});

// Scientific/basic mode Toggle End

//Theme customizer

const themeSelect = document.getElementById('theme-select');

themeSelect.addEventListener('change', () => {
    const selectedTheme = themeSelect.value;

    document.body.classList.remove('light-theme', 'dark-theme', 'blue-theme', 'green-theme');

    document.body.classList.add(selectedTheme);

    localStorage.setItem('calcuclatorTheme', selectedTheme);

  });

  window.addEventListener('load', () => {
     const saveTheme = localStorage.getItem('calculator-theme');
     if(saveTheme){
      document.body.classList.add(saveTheme);
      themeSelect.value = saveTheme;
     } else {
      document.body.classList.add('light-theme');
     }
  });


//Equation solver  
  function solveQuadratic() {
    let a = parseFloat(prompt("Enter value for a"));
    let b = parseFloat(prompt("Enter value for b"));
    let c = parseFloat(prompt("Enter value for c"));

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
       alert("please enter valid numbers.");
       return;

  }

  let discriminant = (b * b) - (4 * a * c);

  if(discriminant > 0) {
     let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
     let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
     document.getElementById("result").value =
           "x1 = " + x1.toFixed(4) + " , x2 = " + x2.toFixed(4);
     
  }

  else if (discriminant === 0) {
      let x = -b / (2 * a);
      document.getElementById("result").value =
         "x = " + x;
  }
  else {
    document.getElementById("result").value =
          "No real solutions";
  }
}


 

//Unit Converter
   function toggleConverter() {
     const box = document.getElementById("converterBox");
     box.style.display = box.style.display === "none" ? "block" : "none";
   }

   function convertUnit() {
     const value = parseFloat(document.getElementById("unitInput").value);
     const from = document.getElementById("fromUnit").value;
     const to = document.getElementById("toUnit").value;
     
     if (isNaN(value)) {
        document.getElementById("result").value ="Enter valid number";
        return;
     }

     //Convert all to meters first
     let valueInMeters;
     if (from === "m") valueInMeters = value;
      if (from === "km") valueInMeters = value * 1000;
       if (from === "cm") valueInMeters = value * 100;

       //Convert to target Unit
       let finalValue;
       if (to === "m") finalValue = valueInMeters;
        if (to === "km") finalValue = valueInMeters / 1000;
        if (to === "cm") finalValue = valueInMeters * 100;  
        
        document.getElementById("result").value = finalValue;
   }
   


const calculator = document.getElementById("main-box");
const header = document.getElementById("calculator-header");

let offsetX = 0, offsetY = 0, isDragging = false;

header.addEventListener("mousedown", (e) => {
   isDragging = true;
   offsetX = e.clientX - calculator.offsetLeft;
   offsetY = e.clientY - calculator.offsetTop;
   document.body.style.userSelect = "none";
});

document.addEventListener("mousemove", (e) => {
   if (!isDragging) return;
   calculator.style.left = (e.clientX - offsetX) + "px";
   calculator.style.top = (e.clientY- offsetY) + "px";
});

document.addEventListener("mouseup", () => {
    isDragging = false;
    document.body.style.userSelect = "auto";
});




function dis(val){
  const display = document.getElementById('result')
  display.value += val
}




  const historyList = document.getElementById('history-list');
  const errorMsg = document.getElementById('error-msg');
  const preview = document.getElementById('expression-preview');

  
function showError(message) {
  errorMsg.textContent = message;

  setTimeout(() => {
      errorMsg.textContent = "";
  }, 2000);

}
      
  function slove () {
    try {
        let expression = display.value;

        preview.textContent = expression;

        if (expression.includes("/0")) {
          showError("Cannot divide by zero!");
          return;
        }

        const openCount = (expression.match(/\(/g) || []).length;
         const closeCount = (expression.match(/\(/g) || []).length;
         if (openCount !== closeCount) {
           showError("Mismatched parentheses!");
           return;
         }


    let result = eval(expression);
    display.value = result;

    let li = document.createElement('li');
    li.textContent = expression + " = " + result;

    li.onclick = function() {
      display.value = result;
      display.focus();
    };

    historyList.prepend(li);

  } catch (error) {
    showError("Invalid input!");
  }
   display.focus();
  }



const clearBtn = document.querySelector(".history-header button");
const historyPanel = document.querySelector('.history-panel');

clearBtn. addEventListener("click", () => {

   const header = document.querySelector(".history-header");
   historyPanel.innerHTML = "";
   historyPanel.appendChild(header);
});








let openBrackets = 0;

function insertBracket(bracket) {
  const start = display.selectionStart;
  const end = display.selectionEnd;

  if(bracket === "(") {
    display.value = display.value.slice(0, start) + "()" + display.value.slice(end);
    display.setSelectionRange(start + 1, start + 1);
    openBrackets++;
  } else if (bracket === ")") {
    if (openBrackets > 0) {
      display.value = display.value.slice(0, start) + ")" + display.value.slice(end);
      display.setSelectionRange(start + 1 , start + 1);
      openBrackets--;
    }
  }
  display.focus ();
}









//Memory Button

let memory = 0;
let memoryVisible = false;



function memoryClear() {
  memory = 0;
  updateMemoryDisplay();
}

function memoryRecall() {
  display.value += memory;
}

function memoryStore() {
  memory = parseFloat(display.value) || 0;
  updateMemoryDisplay();
}

function memoryAdd() {
  memory += parseFloat(display.value) || 0;
  updateMemoryDisplay();
}


function memorySubtract() {
  memory -= parseFloat(display.value) || 0;
  updateMemoryDisplay();
}


function memoryToggle() {
  memoryVisible = !memoryVisible;
  updateMemoryDisplay();
}


function updateMemoryDisplay() {
  const memDisplay = document.getElementById("mem-display");
  if(memDisplay) {
  memDisplay.textContent = memoryVisible ? "M: " + memory : "";
}
}






function factorial() {
  const display=document.getElementById('result');
  let value = display.value;

  if (value === "") return;

  let num = parseInt(value);
  if (isNaN(num) || num < 0) {
     display.value ="Error";
     return;
  }

  let fact = 1;
  for (let i = 1; i <=num; i++) {
   fact *= i;
  }

  display.value = fact;


}


function absoluteFunc() {
  const display = document.getElementById("result");
  let value = parseFloat(display.value);

  if (isNaN(value)) {
    display.value = "Error";
    return;
  }

  display.value = Math.abs(value);
}

function insertExp () {
  const display = document.getElementById("result");
  display.value += "e";
}


let angleMode = "DEG";

function toggleDeg() {
  if (angleMode === "DEG") {
    angleMode = "RAD";
  document.getElementById("deg-btn").textContent = "RAD";
} else {
  angleMode = "DEG";
  document.getElementById("deg-btn").textContent = "DEG";
}
}

function sinFunc() {
  const display = document.getElementById("result");
  let value = parseFloat(display.value);
  
  if (isNaN(value)) return;

  console.log("current Mode", angleMode);

  if (angleMode === "DEG") {
    value = value * (Math.PI / 180);
  }

  display.value = Math.sin(value);
}

function cosFunc() {
  const display = document.getElementById('result');
  let value = parseFloat(display.value);
  if (isNaN(value)) return;

  if (angleMode === "DEG") {
    value = value * (Math.PI / 180);
  }

  display.value = Math.cos(value);
}

function tanFunc() {
  const display = document.getElementById('result');
  let value = parseFloat(display.value);
  if (isNaN(value)) return;

  if (angleMode === "DEG") {
    value = value * (Math.PI / 180);
  }

  display.value = Math.tan(value);
}

function asinFunc() {
  const display = document.getElementById('result');
  let value = parseFloat(display.value);

  if (isNaN(value) || value < -1 || value > 1) {
    display.value = "Error";
    return;
  }

  let result = Math.asin(value);

  if (angleMode === "DEG") {
    result = result * (180 / Math.PI);
  }

  display.value = result;
}

function acosFunc() {
  const display = document.getElementById('result');
  let value = parseFloat(display.value);

  if (isNaN(value) || value < -1 || value > 1) {
    display.value = "Error";
    return;
  }

  let result = Math.acos(value);

  if (angleMode === "DEG") {
    result = result * (180 / Math.PI);
  }

  display.value = result;
}

function atanFunc() {
  const display = document.getElementById('result');
  let value = parseFloat(display.value);

  if (isNaN(value) || value < -1 || value > 1) {
    display.value = "Error";
    return;
  }

  let result = Math.atan(value);

  if (angleMode === "DEG") {
    result = result * (180 / Math.PI);
  }

  display.value = result;
}

// sound state
let soundOn = true;
const clickSound = document.getElementById('click-sound');

//Play sound for Calculator buttons only
const calcButtons = document.querySelectorAll('.btn');
calcButtons.forEach(btn => {
   btn.addEventListener('click', () => {
    if (soundOn) clickSound.play()
      .catch(err => console.error(err));
   });
});

//Sound toggle button
const soundToggle = document.getElementById('sound-toggle');
const soundIcon =  document.getElementById('sound-icon');

soundToggle.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) {
       soundIcon.classList.remove('fa-volume-mute');
       soundIcon.classList.add('fa-volume-up');

    } else {
       soundIcon.classList.remove('fa-volume-up');
       soundIcon.classList.add('fa-volume-mute');
    }
});


//Copy Result button
const copyBtn = document.getElementById('copy-btn');

copyBtn .addEventListener('click', () => {
    navigator.clipboard.writeText(result.value)
       .then(() => alert('Result copied!'))
       .catch(err => console.error('Failed to copy:', err));
});












function del() {
  const display=document.getElementById('result')
  display.value=''
}

function del() {
  const display = document.getElementById('result')
  display.value = display.value.slice(0, -1);
}

function on() {
  const display=document.getElementById('result')
  display.value=''
}


let hypeMode = false;

function toggleHyp() {
  hypMode = !hypMode;
  console.log("Hyperbolic mode: " + (hypMode ? "ON" : "OFF"));
}


function trigFunction(func) {
  const display = document.getElementById('result');
  let val = parseFloat(display.value);

  if(hypMode) {
    if(func === 'sin') display.value = Math.sinh(val);
    else if(func === 'cos') display.value = Math.cosh(val);
    else if(func === 'tan') display.value = Math.tanh(val);
    else if(func === 'asin') display.value = Math.asinh(val);
     else if(func === 'acos') display.value = Math.acosh(val);
     else if(func === 'atan') display.value = Math.atanh(val);
 } else {
    if(func === 'sin') display.value = Math.sin(val);
    else if(func === 'cos') display.value = Math.cos(val);
    else if(func === 'tan') display.value = Math.tan(val);
    else if(func === 'tan') display.value = Math.asin(val);
    else if(func === 'tan') display.value = Math.acos(val);
    else if(func === 'tan') display.value = Math.atan(val);


   
  }
}

let Answer = 0;


function solve() {
  const display = document.getElementById('result');
  try {
     let expression = display.value.replace(/ANS/g, lastAnswer);

     lastAnswer = eval(expression);

     display.value = lastAnswer;
     
} catch (err) {
  display.value = "Error";
}
}

function useAns() {
   const display = document.getElementById('result');
   display.value += lastAnswer;

}

function negate () {
 const display = document.getElementById('result');
 if(display.value) {

  display.value = parseFloat(display.value) * -1;
 }
}

function percent() {
  const display = document.getElementById('result');
  if(display.value) {

  display.value = parseFloat(display.value) / 100;
 }
}





function x2(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,2)
}

function x3(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,3)
}
  
function x4(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,4)
}
  
function x5(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,5)
}
 
function x6(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,6)
}

function x7(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,7)
}

function x9(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,9)
}

function xy(){
  const display=document.getElementById('result')
  display.value=Math.pow(display.value,9)
}

function sin(){
  const display=document.getElementById('result')
  display.value=Math.sin(display.value*(Math.PI/100))
}

function sinh(){
  const display=document.getElementById('result')
  display.value=Math.sinh(display.value)
}

function asin(){
  const display=document.getElementById('result')
  display.value=Math.asin(display.value)
}

function asinh(){
  const display=document.getElementById('result')
  display.value=Math.asinh(display.value)
}



function cos(){
  const display=document.getElementById('result')
  display.value=Math.cos(display.value*(Math.PI/100))
}

function cosh(){
  const display=document.getElementById('result')
  display.value=Math.cosh(display.value)
}

function acos(){
  const display=document.getElementById('result')
  display.value=Math.acos(display.value)
}

function acosh(){
  const display=document.getElementById('result')
  display.value=Math.acosh(display.value)
}

  
  
  
  
function tan(){
  const display=document.getElementById('result')
  display.value=Math.tan(display.value*(Math.PI/100))
}

function tanh(){
  const display=document.getElementById('result')
  display.value=Math.tanh(display.value)
}

function atan(){
  const display=document.getElementById('result')
  display.value=Math.atan(display.value)
}

function atanh(){
  const display=document.getElementById('result')
  display.value=Math.atanh(display.value)
}



  
function cot(){
  const display=document.getElementById('result')
  display.value=1/Math.tan(display.value*(Math.PI/100))
}

function coth(){
  const display=document.getElementById('result')
  display.value=1/Math.tanh(display.value)
}

function log(){
   const display=document.getElementById('result')
   display.value=Math.log10(display.value)
}


function In(){
   const display=document.getElementById('result')
   display.value=Math.log(display.value)
}

function cuberut() {
   const display=document.getElementById('result')
   display.value=Math.cbrt(display.value)
}


function fourrut() {
   const display=document.getElementById('result')
   display.value=Math.pow(display.value,1/4)
}


function fiverut() {
   const display=document.getElementById('result')
   display.value=Math.pow(display.value,1/5)
}


function sqrt() {
   const display=document.getElementById('result')
   display.value=Math.sqrt(display.value)
}


document.addEventListener("keydown", function(event) {
 const display = document.getElementById("result");
 const key = event.key;

 if (!isNaN(event.key)) {
  display.value += event.key;
 }

 //BASIC OPERATORS

 if (["+", "-", "*", "/", ".", "%", "(", ")"].includes(event.key)) {
   display.value += event.key;
 }

 //ENTER = SOLVE

 if (event.key === "Enter") {
  event.preventDefault();
  slove();
 }

 //BACKSPACE = DELETE ONE

 if (event.key === "Backspace") {
  display.value = display.value.slice(0, -1);
 }

 //ESC = CLEAR ALL

 if(event.key === "Escape") {
  del();
 }

//POWERS
 if (event.key === "2" && event.shiftKey) x2();
 if (event.key === "3" && event.shiftKey) x3();
if (event.key === "4" && event.shiftKey) x4();
if (event.key === "5" && event.shiftKey) x5();
if (event.key === "6" && event.shiftKey) x6();
if (event.key === "7" && event.shiftKey) x7();
if (event.key === "9" && event.shiftKey) x9();

//ROOTS
if (event.key === "q") sqrt();
if (event.key === "r") cuberut();
if (event.key === "f") fourrut();
if (event.key === "v") fiverut();

//TRIG FUNCTIONS
if (event.key === "s") sin();
if (event.key === "c") cos();
if (event.key === "t") tan();

if (event.key === "S") sinh();
if (event.key === "C") cosh();
if (event.key === "T") tanh();

if (event.key === "a") asin();
if (event.key === "A") acos();
if (event.key === "d") atan();

if (event.key === "h") asinh();
if (event.key === "H") acosh();
if (event.key === "D") atanh();

//COT & COTH

if (event.key === "o") cot();
if (event.key === "O") coth();

//LOG & LN

if (event.key === "l") log();
if (event.key === "n") In();

});
 

