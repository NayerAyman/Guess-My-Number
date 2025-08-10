'use strict';
// !outputs

//^  The Message
let message = document.querySelector('.message');
//^ The Score
const score = document.querySelector('.score');
//^ The hidding NuM (on the screen)
let hNumber = document.querySelector('.number');
//^ High score
let highscore = document.querySelector('.highscore');

//! inputs

//^ Again  (btn)
let again = document.querySelector('.again');
//^( ~!~ check (btn) ~!~ )
let btn = document.querySelector('.check');
//^ guessing ( input ! type = "number" )
let guess = document.querySelector('.guess');


//! rundum Num
const MaxNumber = 20;

let hiddingNumber = Math.trunc(Math.random() * MaxNumber + 1);

// ^ Win and Lose (Background Function)
const Win_And_Lose_Background = color =>{
      document.body.style.backgroundImage ="none"
    document.body.style.backgroundColor = color;
}
//^ the massege 
const setmsg = msg => {
  message.textContent = msg;
};
//^ again btn sittings
const againHandler = () => {
  document.querySelector('.number').style.width = '15rem';
  btn.disabled = false;
  document.body.style.backgroundImage= " url('https://cdn.vectorstock.com/i/500p/18/39/retro-arcade-background-vector-23851839.jpg')";
  score.textContent = 20;
  hNumber.textContent = '?';
  setmsg('Start guessing...');
  guess.value = '';
  hiddingNumber = Math.trunc(Math.random() * MaxNumber + 1);
};
//^ score Handling Function
const scoreHandling = () => {
  if (Number(score.textContent) <= 1) {
    score.textContent = 0;
    setmsg('!~ you loss ~!');
    Win_And_Lose_Background("red")
  } else {
    score.textContent = score.textContent - 1;
  }
};

//^  ( ~!~ check (btn) ~!~ ) (buttom when click)
btn.addEventListener('click', () => {
  const gv = Number(guess.value);
  //?if no num
  if (guess.value === '') {
    setmsg('no number !');
    //?if win
  } else if (gv === hiddingNumber) {
    document.querySelector('.number').style.width = '25rem';
    btn.disabled = true;
    setmsg('you win ~$~');
    setHScore();
    Win_And_Lose_Background("green")
    hNumber.textContent = hiddingNumber;
    // ? if wrong
  } else if (gv !== hiddingNumber) {
    gv < hiddingNumber ? setmsg('!~ too low ~!') : setmsg('!~ too high ~!');
    scoreHandling();
  }
});

//^  ( ~!~ again btn ~!~ ) (whin clicked)
again.addEventListener('click', againHandler);
//^ Set High Score Function
const setHScore = () => {
  if (Number(score.textContent) > highscore.textContent) {
    highscore.textContent = Number(score.textContent);
  }
};
