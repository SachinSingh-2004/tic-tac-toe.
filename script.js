let board = Array(9).fill("");
let turn = "X";
let player1 = "", player2 = "";
let isCPU = false, over = false;

function start() {
  isCPU = document.getElementById("mode").value === "1";
  player1 = document.getElementById("p1").value || "Player 1";
  player2 = isCPU ? "Computer" : (document.getElementById("p2").value || "Player 2");

  board = Array(9).fill("");
  turn = "X";
  over = false;

  document.getElementById("startPage").classList.add("hidden");
  document.getElementById("gamePage").classList.remove("hidden");

  draw();
  showTurn();
}

function draw() {
  const box = document.getElementById("board");
  box.innerHTML = "";
  board.forEach((val, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.innerText = val;
    cell.onclick = () => move(i);
    box.appendChild(cell);
  });
}

function move(i) {
  if (board[i] !== "" || over) return;

  board[i] = turn;
  draw();

  if (checkWin()) {
    document.getElementById("result").innerText = getName() + " wins!";
    over = true;
    return;
  }

  if (!board.includes("")) {
    document.getElementById("result").innerText = "Match Draw!";
    over = true;
    return;
  }

  turn = (turn === "X") ? "O" : "X";
  showTurn();

  if (isCPU && turn === "O" && !over) {
    setTimeout(cpuPlay, 400);
  }
}

function cpuPlay() {
  let empty = board.map((v, i) => v === "" ? i : null).filter(i => i !== null);
  let rand = empty[Math.floor(Math.random() * empty.length)];
  move(rand);
}

function checkWin() {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return lines.some(p => board[p[0]] && board[p[0]] === board[p[1]] && board[p[1]] === board[p[2]]);
}

function getName() {
  return turn === "X" ? player1 : player2;
}

function showTurn() {
  document.getElementById("turnText").innerText = getName() + "'s Turn (" + turn + ")";
  document.getElementById("result").innerText = "";
}

function playAgain() {
  board = Array(9).fill("");
  turn = "X";
  over = false;
  draw();
  showTurn();
}

function backToStart() {
  document.getElementById("startPage").classList.remove("hidden");
  document.getElementById("gamePage").classList.add("hidden");
  document.getElementById("p1").value = "";
  document.getElementById("p2").value = "";
}