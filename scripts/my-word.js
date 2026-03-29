/*
-------------------------------------------------------------------------
wordDeck object and myWord object
-------------------------------------------------------------------------

This script:
- Instantiates a new object called wordDeck from the Deck class. 
- Fetches the json data to become the values of the word properties. 
- Shuffles the deck. 
- Deals the first word from the deck 
- Assigns it to myWord. 
- Invokes displayWord function from letter-guessing.js.
*/

// global scoped variables for my two objects
let wordDeck;
let myWord;

// connect to dom elements
const startAnimationButton  = document.querySelector("#start-animation-btn");
const wordContainer         = document.querySelector(".word-container");
const introTitanic          = document.getElementById("intro-titanic");
const partB                 = document.querySelector(".part-b");
const partC                 = document.querySelector(".part-c");

// event listener to the start animation (lets play) button
startAnimationButton.addEventListener("click", function() {

    // fetch the words and hints from my json file
    fetch("data/words.json")
    .then(function(response) {

        // first see if response is ok
        if (response.ok) {

            // get a JSON object from the response
            const jsonData = response.json();

            // forward this data to the next stage
            return jsonData;
        }
    })
        
    .then(function(incomingData) {

        // creates a new object called wordDeck from the Deck class
        // the json data that was just fetched becomes the values of the word properties
        wordDeck = new Deck(incomingData);
        wordDeck.shuffle();
        startAnimationButton.style.display = "none";

        // shows word container and keyboard by removing the hidden class
        partB.classList.remove("hidden");

        // swaps intro image for game image
        introTitanic.classList.add("hidden");
        document.getElementById("titanic").classList.remove("hidden");

        // calls dealWord, taking the first word from the deck
        myWord = wordDeck.dealWord();

        // invokes displayWord function from letter-guessing.js
        displayWord();
    })

    // catch errors in the fetch process
    .catch(function() {
        console.log("Error fetching words.json");
        hintText.textContent = "Could not load words. Please try again.";
    });
});