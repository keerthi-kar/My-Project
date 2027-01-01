
const welcomeScreen = document.getElementById("welcomeScreen");
const crystalScreen = document.getElementById("crystalScreen");
const cardsScreen = document.getElementById("cardsScreen");
const surpriseScreen = document.getElementById("surpriseScreen");

const startBtn = document.getElementById("startBtn");
const crystalBtn = document.getElementById("crystalBtn");
const cardsBtn = document.getElementById("cardsBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const replayBtn = document.getElementById("replayBtn");

const crystalResult = document.getElementById("crystalResult");
const crystalHint = document.getElementById("crystalHint");
const cardCount = document.getElementById("cardCount");

let discoveredCards = 0;


// FORTUNE MESSAGES

const fortunes = [
    "Someone is secretly smiling because of you. ❤️",
    "Your love story is written in the stars. ✨",
    "A beautiful future is waiting for both of you. 💗",
    "Your smile is someone's favourite thing. 😊",
    "Together, you can create beautiful memories. 💕"
];


// CARD MESSAGES

const cardMessages = [
    "Every love story has a beginning. Mine begins with you. Will you be mine forever? ❤️",

    "I want endless hugs, silly fights, sweet kisses and beautiful memories with you. Every day, I choose you. 💕",

    "One day, I want to hold your hand, say 'I do' and begin our forever together. 💍"
];

// SHOW SCREEN FUNCTION

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(function(item) {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}


// PAGE 1 TO PAGE 2

startBtn.addEventListener("click", function() {
    showScreen(crystalScreen);
});


// RANDOM FORTUNE

function getRandomFortune() {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    return fortunes[randomIndex];
}


// CRYSTAL HEART CLICK

crystalBtn.addEventListener("click", function() {

    crystalResult.textContent = getRandomFortune();

    crystalHint.textContent = "Your heart has revealed a secret!";

    cardsBtn.hidden = false;

});


// PAGE 2 TO PAGE 3

cardsBtn.addEventListener("click", function() {
    showScreen(cardsScreen);
});


// FLIP CARDS

document.querySelectorAll(".fortune-card").forEach(function(card) {

    card.addEventListener("click", function() {

        if (card.classList.contains("flipped")) {
            return;
        }

        const cardIndex = Number(card.dataset.card);

        card.classList.add("flipped");

        document.getElementById("message" + cardIndex).textContent =
            cardMessages[cardIndex];

        discoveredCards++;

        cardCount.textContent =
            discoveredCards + " / 3 cards discovered";

        if (discoveredCards === 3) {
            surpriseBtn.hidden = false;
        }

    });

});


// PAGE 3 TO PAGE 4

surpriseBtn.addEventListener("click", function() {
    showScreen(surpriseScreen);
});



// REPLAY WEBSITE

replayBtn.addEventListener("click", function() {

    discoveredCards = 0;

    document.querySelectorAll(".fortune-card").forEach(function(card) {
        card.classList.remove("flipped");
    });

    cardMessages.forEach(function(message, index) {
        document.getElementById("message" + index).textContent = "";
    });

    cardCount.textContent = "0 / 3 cards discovered";

    crystalResult.textContent = "";
    crystalHint.textContent =
        "Touch the magical heart to reveal your fortune.";

    cardsBtn.hidden = true;
    surpriseBtn.hidden = true;

    showScreen(welcomeScreen);

});
// CRYSTAL HEART CLICK

const loveSong = document.getElementById("loveSong");

crystalBtn.addEventListener("click", function() {

    crystalResult.textContent = getRandomFortune();

    crystalHint.textContent = "A little melody just for you ❤️";

    cardsBtn.hidden = false;

    loveSong.play();

});
// PAGE 2 TO PAGE 3

cardsBtn.addEventListener("click", function() {

    loveSong.pause();          // Immediately stop song
    loveSong.currentTime = 0;  // Reset song to beginning

    showScreen(cardsScreen);

});