/*
-----------------------------------------------------------
Deck class with words property plus shuffle and deal methods
-----------------------------------------------------------
*/

// creates a class called Deck from which my object, wordDeck, will be instantiated
class Deck {

    // class property - will be array of words from json file
    // hashtag encapsulates it to make it private
    #words;

    // constructor initializes the object called wordDeck by defining the properties (words) and assigning the values from my json file
    constructor(wordsArray) {
        this.#words = wordsArray;
    }

    // shuffle is a method to randomize the order of the words in the deck 
    // uses the Fisher-Yates shuffle algorithm from assignment 5.
    shuffle() {
        let j, x, i;

        // loop through the entire array
        for (i = this.#words.length - 1; i > 0; i--) {
            
            // randomly select a word
            j = Math.floor(Math.random() * (i + 1));
            x = this.#words[i];

            // re-sort words
            this.#words[i] = this.#words[j];
            this.#words[j] = x;
        }

        // return the randomly sorted array of words
        return this.#words;
    }

    // dealWord is a method belonging to my Deck class
    dealWord() {
        // removes and returns the first item in the array
        // shifts the index of the remaining items 
        const word = this.#words.shift();

        //if we have run out of words...
        if(word === undefined){
            return null;

        }else{
            //return the next word in the array
            return word;
        }
    }
}