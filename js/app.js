
//Variables
let guessHL = ["Högre", "Lägre" ];
let numberNow;
let randomNumber;


//DOM
const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const feedbackText = document.getElementById('feedbackText');


//Event listeners
guessButton.addEventListener('click', () => {
console.log(guessInput.value );
});

//Page loads
numberNow = selectValue();
console.log(randomNumber);

//Functions
function selectValue() {
return Math.floor(Math.random()*10) +1;
};

function checkGuess(){
  if (guessInput.value = "högre" then
if ){}
}

