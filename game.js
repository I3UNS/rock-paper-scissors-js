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


const humanScoreUI = document.createElement("p");
humanScoreUI.style.fontSize = "2em";

const computerScoreUI = document.createElement("p");
computerScoreUI.style.fontSize = "2em";

results.appendChild(humanScoreUI);
results.appendChild(computerScoreUI);

function playRound(){

    let index = Math.floor(Math.random()*3);
    const computerChoice = choiceArr[index];

    // const humanChoiceValue = btn.textContent;

    // console.log(`${humanChoice} (You) vs ${computerChoice} (Computer)`);

    // if (humanChoice == computerChoice){
    //     console.log("This round ends in a draw!");
    // }

    if(rockBtn.value && computerChoice == "paper"){
        
        console.log("You lose this round!");
        computerScore = computerScore + 1;
        console.log(computerChoice);

    } else if (rockBtn.value && computerChoice == "scissors"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
        console.log(computerChoice);
    }

    if(paperBtn && computerChoice == "scissors"){

        console.log("You lose this round!");
        computerScore = computerScore + 1;

    } else if (paperBtn && computerChoice == "rock"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
        
    }

    if(scissorsBtn && computerChoice == "rock"){

        console.log("You lose this round!");
        computerScore = computerScore + 1;

    } else if (scissorsBtn && computerChoice == "paper"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
    }

humanScoreUI.textContent = `Player: ${humanScore}`;
computerScoreUI.textContent = `Computer: ${computerScore}`;

if(humanScore > 5){
humanScoreUI.textContent = `WINNNER!!!  Player: ${humanScore}`;
} else if (computerScore > 5){
computerScoreUI.textContent = `WINNER!!!  Computer: ${computerScore}`;
}

}


// function getComputerChoice(){
//     let index = Math.floor(Math.random()*3);
//     return choiceArr[index];
// }

// function getHumanChoice(){
//     let userInput = prompt("Choose Rock, Paper or Scissors: ").toLowerCase();
//     return userInput;
// }

// playGame();
// function playGame(){
        
    //     console.log("GAME START!");
    
    //     if (humanScore == computerScore){
    //         console.log("Game Over! It's a tie!");
    //         console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    //     } else if (humanScore > computerScore){
    //         console.log("Game Over! You are the winner!");
    //         console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    //     } else if (humanScore < computerScore){
    //         console.log("Game Over! The computer is the winner!");
    //         console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    //     }
// }



console.log(rockBtn.value);