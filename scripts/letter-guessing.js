/*
----------------------------------------------
Letter Guessing Logic
----------------------------------------------

displayWord is a function that:
    - counts the number of letters in the word 
    - creates a span for each letter and displays an underscore in the span
    - assigns an id to each span based on its index position in the word 
    Example: for the word "MOLLY", it creates 5 spans with ids letter-0, letter-1, letter-2, etc. and each span contains an underscore.
    - displays the underscores and hint with a fade animation effect
    - displays the keyboard

I've also built the following functions:

    - incorrectGuessHandler
    - loseHandler
    - correctGuessHandler
    - winHandler

    - allGuessed
    - btnClickHandler (for clicking the letter buttons on the screen)
    - keyDownHandler (for pressing keys on the physical keyboard)

The btnClickHandler decides which of the other functions to invoke based on the letter that was clicked and whether it is in the word or not.

Game Flow:

1. User clicks a letter button.

2. This invokes the btnClickHandler function. 

3a. If the letter is in the word: 
        - It displays the letter in the correct span(s), replacing the underscore.
        - Then it checks if there are any underscores left (allGuessed). 
            - If allGuessed = true, it invokes the winHandler (sound plays, win popup displays).
            - If allGuessed = false, it invokes the correctGuessHandler (sound plays). 

3b. If the letter is not in the word: 
        - It invokes the incorrectGuessHandler (sound plays, slide changes, counter increases).
        - Then it checks if incorrect guesses = 6. 
            - If true, it invokes the loseHandler (sound plays, lose popup displays).

Note: A letter button refers to a button on the display, whereas a key refers to a physical keyboard button. If a user presses a key on the physical keyboard, it invokes the keyDownHandler function, which simulates a button click on the corresponding letter button, which then invokes the btnClickHandler and follows the same flow as above.

*/


//connect to the dom elements
const letterBtns            = document.querySelectorAll(".letter-btn");
const resetButton           = document.getElementById("reset-btn"); // aka play again btn
const winPopup              = document.getElementById('win-popup');
const losePopup             = document.getElementById('lose-popup');
const closeButton           = document.querySelectorAll(".close-popup-btn");
const correctSound          = document.getElementById("correct-sound");
const incorrectSound        = document.getElementById("incorrect-sound");
const winnerSound           = document.getElementById("winner-sound");
const loserSound            = document.getElementById("loser-sound");
const titanicImage          = document.getElementById("titanic");
const incorrectGuessesText  = document.querySelector(".incorrect-guesses");
const hintText              = document.getElementById("hint-text");

// make a counter for incorrect guesses
let incorrectGuesses = 0;

// make a boolean flag to track if the game is over
let gameOver = false;

/* FUNCTIONS */

// Function to display the word, hint, and keyboard
function displayWord() {

    // use a For Loop to count the number of letters in the word
    for (let i = 0; i < myWord.word.length; i++) {

        // create a span for each letter in the word 
        // spans will contain an underscore until the letter is guessed
        const letter = document.createElement("span");

        // assign an id to each span 
        // use its index position in the word
        letter.id = `letter-${i}`;

        // set the content of each span to an underscore
        letter.textContent = "_";

        // display each span/underscore in the word container
        wordContainer.appendChild(letter);
    }

    // display hint text for myWord
    hintText.textContent = myWord.hint;

    // This is for my js animation requirement. It fades in the word container using jquery.
    $(".word-container").hide().fadeIn(1000); 

    // show part c and keyboard
    partC.classList.remove("hidden");
}

// Function to handle incorrect letter guesses
function incorrectGuessHandler() {

    // increment the incorrect guesses counter
    incorrectGuesses++;

    // update the incorrect guesses output 
    incorrectGuessesText.innerHTML = `Incorrect Guesses: ${incorrectGuesses} / 6`;
          
    // move to the next titanic slide (titanic moves closer to iceberg)
    titanicImage.src = `images/titanic/${incorrectGuesses}titanic.png`;

    // start the sound from the beginning
    // from https://www.w3schools.com/jsref/prop_audio_currenttime.asp
    incorrectSound.currentTime = 0;

    // play the incorrect sound
    // from https://www.w3schools.com/jsref/met_audio_play.asp
    incorrectSound.play();   
}

// Function to handle losing
function loseHandler() {

    // start the sound from the beginning
    loserSound.currentTime = 0;

    // play the loser sound
    loserSound.play();

    // hide part c with the keyboard
    partC.classList.add("hidden");

    // flip the game over boolean flag
    gameOver = true;
            
    // display lose popup with time delay so crashing titanic slide shows first
    setTimeout(function() {
        losePopup.style.display = 'flex';
    }, 2000);    
}

// Function to handle correct letter guesses (sounds only)
function correctGuessHandler() {

    // start from the beginning of the 'correct' sound
    correctSound.currentTime = 0;
    
    // play the 'correct' sound
    correctSound.play();
}

// Function to handle wins
function winHandler() {

    // start the sound from the beginning
    winnerSound.currentTime = 0;

    // play the winner sound
    winnerSound.play();

    // hide part c and the keyboard
    partC.classList.add("hidden");

    // flip the game over boolean flag
    gameOver = true;

    // use a time delay to let the letters display before the popup
    // show the win popup by changing 'display: none' to 'display: flex' in sass
    setTimeout(function() {
        winPopup.style.display = 'flex';
    }, 1200);
}

// Function to check if all the underscores are now letters
// Determines which handler to invoke after a correct guess (win or just correct guess)
// Invoked by next function
function allGuessed() {

    // check each letter span in the word container
    for (let j = 0; j < myWord.word.length; j++) {

        // connect to each span in the dom using its id
        const letterSpan = document.getElementById(`letter-${j}`);

        // if a span still has an underscore, not all letters have been guessed
        if (letterSpan.textContent === "_") {
            return false;
        }
    }
    // if no underscores were found, all letters have been guessed
    return true;
}

// Function to handle Clicks on the Letter Buttons
// Air traffic control for most other functions!
// Decides which of the above functions to invoke
function btnClickHandler() {

    // if myWord doesn't have a value, do nothing
    if (!myWord) return;

    // make a variable called letter to store the letter that was clicked
    const letter = this.textContent;

    // disable it so it cant be clicked again
    this.disabled = true;

    // If its true that the clicked letter is included in the word...
    // (includes is better than match because match is for whole strings) 
    if (myWord.word.includes(letter)) {

        // loop through the word to find and display included letters
        for (let i = 0; i < myWord.word.length; i++) {

            // if the span index is the same as the letter position
            if (myWord.word[i] === letter) {

                // connect to that span element in the dom
                const letterSpan = document.getElementById(`letter-${i}`);

                // output the letter in that span instead of the underscore
                letterSpan.textContent = letter;
            }
        }

        // if all letters have been guessed, invoke the win handler
        if (allGuessed()) {
            winHandler();

        // otherwise, invoke the correct guess handler    
        } else {
            correctGuessHandler();
        }

    // if the letter is not in the word, invoke the incorrect guess handler
    } else {
        incorrectGuessHandler();

        // if incorrect guesses = 6 invoke the loss handler 
        if (incorrectGuesses === 6) {
            loseHandler();
        }
    }
}

// Function to Handle Physical Keyboard Keydown Events
function keyDownHandler(e) {

    // if the game is over, do nothing
    if (gameOver) return;

    // make input letter uppercase to match my buttons
    const pressedKey = e.key.toUpperCase();
    
    // loop through every letter button on the screen
    letterBtns.forEach(function(btn) {

        // if the button text matches the key pressed and the button is not disabled...
        if (btn.textContent === pressedKey && !btn.disabled) {

            // simulate a button click to activate the btnClickHandler 
            // so I don't have to repeat the same logic again
            btn.click();
        }
    });
}

// Function to Close Popups
function closePopup() {

    // hide the win popup
    winPopup.style.display = 'none';

    // hide the lose popup
    losePopup.style.display = 'none';

    // display the reset(play again) button
    resetButton.style.display = "block";

    // output the word in the word container (in case they didnt guess it)
    wordContainer.innerHTML = `<h2>YOUR WORD WAS ${myWord.word}</h2>`;
}

// Function to Reset the Game
function resetGame() {

    // reset the incorrect guesses counter
    incorrectGuesses = 0;

    // output the first titanic slide
    titanicImage.src = "images/titanic/0titanic.png";
 
    // For Each Loop
    // enable all the letter buttons again
    letterBtns.forEach(function(btn) {
        btn.disabled = false;
    });
 
    // clear the word container (declared in my-word.js)
    wordContainer.innerHTML = "";

    // clear the hint text in the output
    hintText.textContent = "";

    // display the incorrect guesses in the output as 0
    incorrectGuessesText.innerHTML = `Incorrect Guesses: 0 / 6`;

    // hide the Play Again button
    resetButton.style.display = "none";

    // hide the win and lose popups
    winPopup.style.display = 'none';
    losePopup.style.display = 'none';

    // flip the 'game over' boolean flag back to false
    gameOver = false;

    // deal the next word from same wordDeck
    myWord = wordDeck.dealWord();

    // display the word
    displayWord();
}

/* EVENT LISTENERS */

// listen for physical keyboard keydown presses
// invoke keyDownHandler
document.addEventListener("keydown", keyDownHandler);

// add event listeners to the letter buttons
// invoke btnClickHandler
letterBtns.forEach(function(btn) {
    btn.addEventListener("click", btnClickHandler);
});

// listen for clicks on the reset (play again) button
// invoke resetGame
resetButton.addEventListener("click", resetGame);

// listen for clicks on the close button in the popups
// invoke closePopup
closeButton.forEach(function(btn) {
    btn.addEventListener('click', closePopup);
});
