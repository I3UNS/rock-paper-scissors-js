let humanScore = 0;
let computerScore = 0;
choiceArr = ["rock", "paper", "scissors"];

const results = document.getElementById("results");
const btn = document.getElementById("rps-choice");
btn.addEventListener("click", playRound);


function playGame(){
    
    console.log("GAME START!");

    if (humanScore == computerScore){
        console.log("Game Over! It's a tie!");
        console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    } else if (humanScore > computerScore){
        console.log("Game Over! You are the winner!");
        console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    } else if (humanScore < computerScore){
        console.log("Game Over! The computer is the winner!");
        console.log(`Your Score: ${humanScore} | Computer's Score: ${computerScore}`);
    }
}

function playRound(humanChoice, computerChoice){

    const humanChoice = btn.textContent;

    console.log(`${humanChoice} (You) vs ${computerChoice} (Computer)`);

    if (humanChoice == computerChoice){
        console.log("This round ends in a draw!");
    }

    if(humanChoice == "rock" && computerChoice == "paper"){
        
        console.log("You lose this round!");
        computerScore = computerScore + 1;

    } else if (humanChoice == "rock" && computerChoice == "scissors"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
    }

    if(humanChoice == "paper" && computerChoice == "scissors"){

        console.log("You lose this round!");
        computerScore = computerScore + 1;

    } else if (humanChoice == "paper" && computerChoice == "rock"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
        
    }

    if(humanChoice == "scissors" && computerChoice == "rock"){

        console.log("You lose this round!");
        computerScore = computerScore + 1;

    } else if (humanChoice == "scissors" && computerChoice == "paper"){
        console.log("You win this round!");
        humanScore = humanScore + 1;
    }


    const humanScoreUI = document.createElement("p");
    humanScoreUI.textContent = humanScore;
    humanScoreUI.style.fontSize = "20px";
    const computerScoreUI = document.createElement("p");
    computerScoreUI.textContent = computerScore;

    results.appendChild(humanScoreUI);
    results.appendChild(computerScoreUI);
    
}


function getComputerChoice(){
    let index = Math.floor(Math.random()*3);
    return choiceArr[index];
}

function getHumanChoice(){
    let userInput = prompt("Choose Rock, Paper or Scissors: ").toLowerCase();
    return userInput;
}

playGame();