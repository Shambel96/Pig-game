`use strict`;
document.addEventListener("DOMContentLoaded", function () {
  const player1TotalValue = document.querySelector(".player-0TotalValue");
  const player2TotalValue = document.querySelector(".player-1TotalValue");

  const newGame = document.querySelector(".newGame");
  const rollDice = document.querySelector(".rollDice");
  const hold = document.querySelector(".hold");
  const imageUrl = document.querySelector(".imageId");
  const player1 = document.querySelector(".player-0");
  const player2 = document.querySelector(".player-1");

  const scores = [0, 0];
  let currentScore = 0;
  let activePlayer = 0;
  document.querySelector(".display_rollDice").classList.add("hidden");
  // When rollDice button clicked it will function all of the below code
  rollDice.addEventListener("click", function () {
    let rollDice = Math.floor(Math.random() * 6 + 1);
    document.querySelector(".display_rollDice").classList.remove("hidden");
    imageUrl.src = `dice ${rollDice}.png`;

    // checking the image with the random roll dice number that generated from random number comes from the random method
    if (rollDice !== 1) {
      currentScore += rollDice;

      x = document.querySelector(`.current-value${activePlayer}`).textContent =
        currentScore;
    } else {
      document.querySelector(`.current-value${activePlayer}`).textContent = 0;
      activePlayer = activePlayer === 1 ? 2 : 1;
      currentScore = 0;
      document.querySelector(".currentValue").textContent = currentScore;
      player1.classList.toggle("player---active");
      player2.classList.toggle("player---active");
    }

    document.querySelector(".hold").addEventListener("click", function () {
      activePlayer = activePlayer === 0 ? 1 : 0;
      console.log(x);
      currentScore = 0;
      document.querySelector(`current-value${activePlayer}`).textContent =
        currentScore;
      player2.classList.toggle("player---active");
      player1.classList.toggle("player---active");

      document.querySelector(".display_rollDice").classList.add("hidden");

      document.querySelector(`.player${activePlayer}-Totalvalue`).textContent =
        x;
      /*
        x = document.querySelector(
        `.player${activePlayer}-Totalvalue`
      ).textContent = currentScore; */
    });
  });
});
