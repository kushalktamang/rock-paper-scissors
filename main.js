console.log("rock paper scissors game...");

function getComputerChoice() {
  const random = Math.random();
  if (random < 1 / 3) {
    return "rock";
  }
  if (random < 2 / 3) {
    return "paper";
  }
  return "scissors";
}

function getHumanChoice() {
  const choice = prompt("rock paper or scissors?");
  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log(`tie, as you both choose ${humanChoice}`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`you win, ${humanChoice} beats ${computerChoice}`);
    } else {
      computerScore++;
      console.log(`you lose, ${computerChoice} beats ${humanChoice}`);
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  console.log(`final score: you ${humanScore}, computer ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("you won the game!");
  } else if (computerScore > humanScore) {
    console.log("you lost the game!");
  } else {
    console.log("the game is a tie!");
  }
}

playGame();
