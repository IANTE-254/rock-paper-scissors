// Declare score variables in global scope
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    // Generate random number: 0, 1, or 2
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    // Use prompt to get input from the user
    const userInput = prompt("Please choose: rock, paper, or scissors");

    // Return the user's input (convert to lowercase for consistency)
    return userInput.toLowerCase();
}


function playGame() {
    // Move score variables inside playGame
    let humanScore = 0;
    let computerScore = 0;

    // Define playRound inside playGame so it can access the scores
    function playRound(humanChoice, computerChoice) {
        const human = humanChoice.toLowerCase();

        console.log(`You chose: ${human}`);
        console.log(`Computer chose: ${computerChoice}`);

        if (human === computerChoice) {
            console.log("It's a tie! Both chose " + human);
            return 'tie'; // Return result for tracking
        }

        if (
            (human === "rock" && computerChoice === "scissors") ||
            (human === "paper" && computerChoice === "rock") ||
            (human === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${human} beats ${computerChoice}`);
            return 'human'; // Return result for tracking
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${human}`);
            return 'computer'; // Return result for tracking
        }
    }

    // Play 5 rounds
    console.log("Starting Rock Paper Scissors Game!");
    console.log("Playing 5 rounds...\n");

    // Round 1
    console.log("--- Round 1 ---");
    const humanChoice1 = getHumanChoice();
    const computerChoice1 = getComputerChoice();
    playRound(humanChoice1, computerChoice1);
    console.log(`Current Scores - You: ${humanScore}, Computer: ${computerScore}\n`);

    // Round 2
    console.log("--- Round 2 ---");
    const humanChoice2 = getHumanChoice();
    const computerChoice2 = getComputerChoice();
    playRound(humanChoice2, computerChoice2);
    console.log(`Current Scores - You: ${humanScore}, Computer: ${computerScore}\n`);

    // Round 3
    console.log("--- Round 3 ---");
    const humanChoice3 = getHumanChoice();
    const computerChoice3 = getComputerChoice();
    playRound(humanChoice3, computerChoice3);
    console.log(`Current Scores - You: ${humanScore}, Computer: ${computerScore}\n`);

    // Round 4
    console.log("--- Round 4 ---");
    const humanChoice4 = getHumanChoice();
    const computerChoice4 = getComputerChoice();
    playRound(humanChoice4, computerChoice4);
    console.log(`Current Scores - You: ${humanScore}, Computer: ${computerScore}\n`);

    // Round 5
    console.log("--- Round 5 ---");
    const humanChoice5 = getHumanChoice();
    const computerChoice5 = getComputerChoice();
    playRound(humanChoice5, computerChoice5);
    console.log(`Current Scores - You: ${humanScore}, Computer: ${computerScore}\n`);

    // Declare final winner
    console.log("=== GAME OVER ===");
    console.log(`Final Scores - You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("🎉 You win the game! 🎉");
    } else if (computerScore > humanScore) {
        console.log("💻 Computer wins the game! 💻");
    } else {
        console.log("🤝 It's a tie game! 🤝");
    }
}


console.log(getComputerChoice());
const humanChoice = getHumanChoice();
console.log("Human chose:", humanChoice);
playGame();