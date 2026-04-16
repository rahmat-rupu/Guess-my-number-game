'use strict';

// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = 'Correct Number';

// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;

// document.querySelector('.guess').value = 23;
// console.log(document.querySelector('.guess').value);

let secretNumber = Math.trunc(Math.random() * 20);
let score = 20;
let highscore = 0;

const displayMassage = function (message) {
  document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = document.querySelector('.guess').value;
  console.log(guess);

  if (!guess) {
    // document.querySelector('.message').textContent = '⛔ No Number';
    displayMassage('⛔ No Number');
  } else if (guess == secretNumber) {
    // document.querySelector('.message').textContent = '🥳 Correct Number';
    displayMassage('🥳 Correct Number');
    document.querySelector('.number').textContent = secretNumber;

    document.querySelector('body').style.backgroundColor = '#60b347';

    document.querySelector('.number').style.width = '30rem';
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== secretNumber) {
    if (score > 1) {
      document.querySelector('.message').textContent =
        guess > secretNumber ? '📈 Too high' : '📈 Too low';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      // document.querySelector('.message').textContent = '😔 You Lost the game!';
      displayMassage('😔 You Lost the game!');
      document.querySelector('.score').textContent = 0;
    }
  }
});

//   else if (guess > secretNumber) {
//     if (score > 1) {
//       document.querySelector('.message').textContent = '📈 Too high';
//       score--;
//       document.querySelector('.score').textContent = score;
//     } else {
//       document.querySelector('.message').textContent = '😔 You Lost the game!';
//     }
//   } else {
//     if (score > 1) {
//       document.querySelector('.message').textContent = '📈 Too low';
//       score--;
//       document.querySelector('.score').textContent = score;
//     } else {
//       document.querySelector('.message').textContent = '😔 You Lost the game!';
//     }
//   }
// });

document.querySelector('.again').addEventListener('click', function () {
  let score1 = 20;
  secretNumber = Math.trunc(Math.random() * 20);
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.score').textContent = score1;
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.message').textContent = 'Start Guessing...';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
});
