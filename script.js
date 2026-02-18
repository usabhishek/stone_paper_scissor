let myScore = 0;
let botScore = 0;

const myScoreEl = document.getElementById("my-score");
const botScoreEl = document.getElementById("bot-score");
const myHand = document.querySelector(".myturn");
const botHand = document.querySelector(".bot");

function game(myChoice) {
    const choices = ["rock", "paper", "scissor"];
    const botChoice = choices[Math.floor(Math.random() * 3)];

    myHand.innerHTML = `<img src="assets/${myChoice}.png">`;
    botHand.innerHTML = `<img src="assets/${botChoice}.png">`;

    if (myChoice === botChoice) {
        return;
    }

    if (
        (myChoice === "rock" && botChoice === "scissor") ||
        (myChoice === "paper" && botChoice === "rock") ||
        (myChoice === "scissor" && botChoice === "paper")
    ) {
        myScore++;
        myScoreEl.innerText = myScore;
    } else {
        botScore++;
        botScoreEl.innerText = botScore;
    }
}
