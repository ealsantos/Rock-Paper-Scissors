function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3); 
    if (computerChoice === 0) {
      return "rock";
    } else if (computerChoice === 1) {
      return "paper";
    } else {
      return "scissors";
    }
  }
  
  // Scores
  let humanScore = 0;
  let computerScore = 0;
  
  const playerScoreEl = document.querySelector(".playerScore");
  const computerScoreEl = document.querySelector(".computerScore");

  // Attach button clicks
  const buttons = document.querySelectorAll(".option");
  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const humanChoice = event.target.textContent.toLowerCase();
      const computerChoice = getComputerChoice();
  
      const result = playRound(humanChoice, computerChoice);
  
      if (result === "human") {
        humanScore++;
      } else if (result === "computer") {
        computerScore++;
      }

      playerScoreEl.textContent = humanScore;
      computerScoreEl.textContent = computerScore;
  
      console.log(`Score → Human: ${humanScore}, Computer: ${computerScore}`);
  
      // Check winner
      if (humanScore === 5 || computerScore === 5) {
        if (humanScore > computerScore) {
          alert("You've won the game!");
        } else {
          alert("Computer wins the game!");
        }
      }
    });
  });
  
  function playRound(humanChoice, computerChoice) {
    console.log(`You chose: ${humanChoice}`);
    console.log(`Computer chose: ${computerChoice}`);
  
    if (humanChoice === computerChoice) {
      console.log("It's a tie!");
      return "tie";
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      console.log(`You won! ${humanChoice} beats ${computerChoice}!`);
      return "human";
    } else {
      console.log(`You lost! ${computerChoice} beats ${humanChoice}!`);
      return "computer";
    }
  }

