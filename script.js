let cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const xNum = document.querySelector(".xPointNum");
const oNum = document.querySelector(".oPointNum");
const xp = document.getElementById("xPoint");
const op = document.getElementById("oPoint");
const points = document.querySelectorAll(".point");

let currentPlayer = "X";
let gameActive = true;
let xPoint = "";
let oPoint = "";
gameState = ["", "", "", "", "", "", "", "", ""];

const winningPatters = [
  [0, 1, 2, "row1"],
  [3, 4, 5, "row2"],
  [6, 7, 8, "row3"],

  [0, 3, 6, "col1"],
  [1, 4, 7, "col2"],
  [2, 5, 8, "col3"],

  [0, 4, 8, "diag1"],
  [2, 4, 6, "diag2"]
];


function choosePoint(e) {
  const point = e.currentTarget;

  if (point.id === "oPoint") {
    xp.classList.remove('active1')
    op.classList.remove('active2')
    currentPlayer = "O";
  } else {
    xp.classList.add('active1')
    op.classList.add('active2')
    currentPlayer = "X";
  }

  statusText.innerHTML = `Player <span>${currentPlayer}</span> turn`;

}


points.forEach((point) => {

  point.addEventListener("click", choosePoint);

});


cells.forEach((cell, index) => {

  cell.addEventListener("click", () => {
    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer;

    cell.children[0].textContent = currentPlayer;

    points.forEach((point) => {

      point.removeEventListener("click", choosePoint);

    });

    checkWinner();

  })
});

const winLine = document.getElementById("winLine");

function checkWinner() {
  let winner = false;

  winningPatters.forEach((pattern) => {

    const [a, b, c, line] = pattern;


    if (gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {

      winner = true;

      drawLine(line);

    }
  });

  if (winner) {
    statusText.innerHTML = "";
    statusText.innerHTML += `Player <span>${currentPlayer}</span> win 🎉`;

    gameActive = false;
    if (currentPlayer === "X") {
      xPoint++;
      xNum.textContent = xPoint
    } else {
      oPoint++;
      oNum.textContent = oPoint
    }

    return;
  }

  if (!gameState.includes("")) {
    statusText.innerHTML = "";
    statusText.innerHTML += `Match Draw 🤝`;

    gameActive = false;

    return;
  }


  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerHTML = "";
  statusText.innerHTML += `Player <span>${currentPlayer}</span> turn`;
}

function drawLine(line) {

  winLine.className = "win-line";

  winLine.classList.add(line);

};

function restartGame() {
  gameState = ["", "", "", "", "", "", "", "", ""]

  winLine.className = "win-line";

  statusText.innerHTML = "";

  currentPlayer = "X"

  statusText.innerHTML += `Player <span>${currentPlayer}</span> turn`;
  gameActive = true;

  cells.forEach((cell) => {
    cell.children[0].textContent = "";
  })

  xNum.textContent = "0";
  oNum.textContent = "0";
  xPoint = "0";
  oPoint = "0";

  winLine.style.width = "0";
  points.forEach((point) => {

    point.addEventListener("click", choosePoint);

  });
}

function playAgain() {
  gameState = ["", "", "", "", "", "", "", "", ""]

  winLine.className = "win-line";

  statusText.innerHTML = "";

  currentPlayer = "X"

  statusText.innerHTML += `Player <span>${currentPlayer}</span> turn`;
  gameActive = true;

  cells.forEach((cell) => {
    cell.children[0].textContent = "";
  })

  winLine.style.width = "0";

}

