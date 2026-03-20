let score = JSON.parse(localStorage.getItem('rpsScore')) || {
  wins: 0,
  losses: 0,
  ties: 0
};
const movesDisplay = document.querySelector('.moves-display');
const resultDisplay = document.querySelector('.result-display');
const scoreDisplay = document.querySelector('.score-display');
const moveButtons = document.querySelectorAll('.move-btn');
const resetBtn = document.querySelector('.reset-btn');
updateScoreUI();
moveButtons.forEach(button => {
  button.addEventListener('click', () => {
    const playerMove = button.dataset.move;
    playRound(playerMove);
  });
});
resetBtn.addEventListener('click', () => {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem('rpsScore');
  
  movesDisplay.textContent = 'Make your move!';
  resultDisplay.textContent = '';
  updateScoreUI();
});
function playRound(playerMove) {
  const choices = ['rock', 'paper', 'scissors'];
  const computerMove = choices[Math.floor(Math.random() * choices.length)];
  let result = '';
if (playerMove === computerMove) {
  result = 'Tie';
} else if (playerMove === 'rock') {
  if (computerMove === 'scissors') {
    result = 'You win';
  } else {
    result = 'You lose'; 
  }
} else if (playerMove === 'paper') { 
  if (computerMove === 'rock') {
    result = 'You win';
  } else {
    result = 'You lose'; 
  }
} else if (playerMove === 'scissors') { 
  if (computerMove === 'paper') {
    result = 'You win';
  } else {
    result = 'You lose'; 
  }
}
  updateScore(result);
  movesDisplay.innerHTML = `You chose ${playerMove}. Computer chose ${computerMove}.`;
  resultDisplay.textContent = result;
  updateScoreUI();
}

function updateScore(result) {
  if (result === 'You win') {
    score.wins++;
  } else if (result === 'You lose') {
    score.losses++;
  } else if (result === 'Tie') {
    score.ties++;
  }
  localStorage.setItem('rpsScore', JSON.stringify(score));
}
function updateScoreUI() {
  scoreDisplay.textContent = `Wins: ${score.wins} | Losses: ${score.losses} | Ties: ${score.ties}`;
}