let humanScore = 0;
let computerScore = 0;
choiceArr = ["rock", "paper", "scissors"];
const results = document.getElementById("results");

const rockBtn = document.getElementById("rock-choice");
rockBtn.addEventListener("click", playRound);

const paperBtn = document.getElementById("paper-choice");
paperBtn.addEventListener("click", playRound);

const scissorsBtn = document.getElementById("scissors-choice");
scissorsBtn.addEventListener("click", playRound);

const resetBtn = document.createElement("button");
resetBtn.style.padding = "1em";
resetBtn.style.fontSize = "1em";
resetBtn.textContent = "Restart";
results.appendChild(resetBtn);
resetBtn.addEventListener("click", reset)

// Match Result Progress
const humanScoreUI = document.createElement("p");
humanScoreUI.style.fontSize = "1.5em";
const computerScoreUI = document.createElement("p");
computerScoreUI.style.fontSize = "1.5em";


humanScoreUI.textContent = `Player: ${humanScore}`;
computerScoreUI.textContent = `Computer: ${computerScore}`;
results.appendChild(humanScoreUI);
results.appendChild(computerScoreUI);

function playRound(){

    let index = Math.floor(Math.random()*3);
    const computerChoice = choiceArr[index];

    if(rockBtn.value == "rock" && computerChoice == "paper"){        
        computerScore = computerScore + 1;

    } else if (rockBtn.value == "rock" && computerChoice == "scissors"){
        humanScore = humanScore + 1;
    }

    if(paperBtn == "paper" && computerChoice == "scissors"){
        computerScore = computerScore + 1;

    } else if (paperBtn == "paper" && computerChoice == "rock"){
        humanScore = humanScore + 1;        
    }

    if(scissorsBtn == "scissors" && computerChoice == "rock"){
        computerScore = computerScore + 1;
    } else if (scissorsBtn == "scissors" && computerChoice == "paper"){
        humanScore = humanScore + 1;
    }

humanScoreUI.textContent = `Player: ${humanScore}`;
computerScoreUI.textContent = `Computer: ${computerScore}`;


if(humanScore >= 5){
humanScoreUI.textContent = `Player: ${humanScore}   🌟 WINNER!!! 🌟`;

// All buttons selector not working for some reason (const buttons = document.querySelectorAll("button"))
// Working Theory: Order of priority might be the issue. The code is priortizing IDs over normal elements (e.g id = "rock-choice" over button element).

rockBtn.disabled = true;
paperBtn.disabled = true;
scissorsBtn.disabled = true;
} else if (computerScore >= 5){
    computerScoreUI.textContent = `Computer: ${computerScore}   🌟 WINNER!!! 🌟`;
    
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;    
}
}

function reset(){

humanScore = 0;
computerScore = 0;

humanScoreUI.textContent = `Player: ${humanScore}`;
computerScoreUI.textContent = `Computer: ${computerScore}`;
results.appendChild(humanScoreUI);
results.appendChild(computerScoreUI);

rockBtn.disabled = false;
paperBtn.disabled = false;
scissorsBtn.disabled = false; 

}