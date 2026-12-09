let gameStatus = false;
let timeLeft = 30;
let moleTimeout;
let timerInterval;
let score = 0;
let hideTimeout = [];
let highScoreList = [];
let bestScore = Number(localStorage.getItem('bestScore')) || 0;


const startBtn = document.getElementById('start-btn');
const bestScoreDisplay = document.getElementById('best-score');
bestScoreDisplay.innerText = bestScore;
const moles = document.querySelectorAll('.mole');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const timeCont = document.querySelector('.time');
const resetBtn = document.getElementById('reset-best-btn');
const defaultTimeBg = timeCont.style.background;
const defaultTimeColor = timeCont.style.color;
const defaultTimerColor = timerDisplay.style.color;

const randInter = (maxSeconds = 3) => {
  const random = Math.floor(Math.random() * maxSeconds) + 1;
  return random * 1000;
};

const popMole = () => {
  if (!gameStatus) return;

  const inActMole = [...moles].filter((mole) => !mole.classList.contains('active'));
  if (inActMole.length > 0) {
    let rand = Math.floor(Math.random() * inActMole.length);
    let mole = inActMole[rand];

    mole.classList.add('active');

    const removeClassTimeout = setTimeout(() => {
      mole.classList.remove('active');
    }, randInter(2));

    hideTimeout.push(removeClassTimeout);
  }

  moleTimeout = setTimeout(popMole, randInter(3));
};

const endGame = () => {
  gameStatus = false;
  clearInterval(timerInterval);
  clearTimeout(moleTimeout);

  highScoreList.push(score);


  if (score > bestScore) {
    bestScore = score;

    localStorage.setItem('bestScore', bestScore);

    bestScoreDisplay.innerText = bestScore;
  }

  hideTimeout.forEach((timeout) => clearTimeout(timeout));
  hideTimeout = [];

  moles.forEach((mole) => mole.classList.remove('active'));

  startBtn.disabled = false;
  timeCont.style.background = '#4a1212';
  timeCont.style.color = '#7e2d2d';
  timerDisplay.style.color = '#ff9999';
};

const resetBestScore = () => {
  bestScore = 0;
  localStorage.removeItem('bestScore');
  bestScoreDisplay.innerText = bestScore;
};

const findGreatest = (score_List) => {
  return score_List.reduce((a, b) => {
    return a > b ? a : b;
  }, 0);
};

const timerStart = () => {
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      timerDisplay.innerText = timeLeft;
    }
    if (timeLeft === 0) {
      endGame();
    }
  }, 1000);
};

startBtn.addEventListener('click', () => {
  if (gameStatus) return;

  gameStatus = true;
  timeLeft = 30;
  score = 0;

  timeCont.style.background = defaultTimeBg;
  timeCont.style.color = defaultTimeColor;
  timerDisplay.style.color = defaultTimerColor;

  scoreDisplay.innerText = score;
  timerDisplay.innerText = timeLeft;
  startBtn.disabled = true;
  startBtn.innerText = 'Start a New Game';

  popMole();
  timerStart();
});

const holes = document.querySelectorAll('.hole');

holes.forEach(hole => {
  hole.addEventListener('click', () => {
    const mole = hole.querySelector('.mole');

    if (gameStatus && mole.classList.contains('active')) {
      score++;
      mole.classList.remove('active');
      scoreDisplay.innerText = score;
    }
  });
});


resetBtn.addEventListener('click', () => {
  resetBestScore();
});