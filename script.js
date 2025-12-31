/* ================= DOM REFERENCES ================= */
let boxes = document.querySelectorAll(".box");
let win = document.querySelector(".winmsg");
let msg = document.querySelector("#win");
let resetgame = document.querySelector("#reset");
let newgame = document.querySelector("#newbtn");
let reloadBtn = document.querySelector("#reload");

/* ================= RELOAD PAGE ================= */
reloadBtn.addEventListener("click", () => {
    location.reload();
});

/* ================= GAME STATE VARIABLES ================= */
let gameStarted = false;
let turnO = true;
let count = 0;
let isComputer = false;

/* ================= MODE SELECTION ================= */
let mode;
const modeBox = document.querySelector("#modeSelect");
const modeBtns = document.querySelectorAll(".mode-btn");

/* Handle mode selection */
modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        isComputer = (mode === "2");
        gameStarted = true;
        modeBox.style.display = "none";
    });
});

/* ================= WIN PATTERNS ================= */
const winpatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
    [0, 4, 8], [2, 4, 6]               // diagonals
];

/* ================= CHECK WIN ================= */
const wingame = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos1 === pos3) {
                showwinner(pos1);
                return true;
            }
        }
    }
    return false;
};

/* ================= DISABLE ALL BOXES ================= */
let disable = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

/* ================= SHOW WINNER ================= */
let showwinner = (winner) => {
    if (mode === "1") {
        msg.innerText = `Congratulations! Winner is ${winner}`;
    } else {
        if (winner === "⭕") {
            msg.innerText = `Congratulations! You win!`;
        } else {
            msg.innerText = `Computer wins the game!`;
        }
    }
    win.classList.remove("hide");
    disable();
};

/* ================= RESET GAME ================= */
let resetbtn = () => {
    turnO = true;
    count = 0;
    enable();
    win.classList.add("hide");
};

resetgame.addEventListener("click", resetbtn);
newgame.addEventListener("click", resetbtn);

/* ================= ENABLE ALL BOXES ================= */
let enable = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

/* ================= DRAW GAME ================= */
let gamedraw = () => {
    msg.innerText = `The Game is Draw`;
    win.classList.remove("hide");
    disable();
};

/* ================= COMPUTER MOVE ================= */
let computer = () => {
    let emptyBoxes = Array.from(boxes).filter(box => box.innerText === "");
    if (emptyBoxes.length > 0) {
        let randomBox = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
        randomBox.innerText = "❌";
        randomBox.disabled = true;
        turnO = true;
        count++;

        let checkwin = wingame();
        if (count === 9 && !checkwin) {
            gamedraw();
        }
    }
};

/* ================= BOX CLICK HANDLER ================= */
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        // Block game before mode selection
        if (!gameStarted) return;

        if (turnO) {
            box.innerText = "⭕";
            turnO = false;
        } else {
            box.innerText = "❌";
            turnO = true;
        }

        box.disabled = true;
        count++;

        let checkwin = wingame();

        if (count === 9 && !checkwin) {
            gamedraw();
        }

        if (turnO !== true && isComputer && count < 9 && !checkwin) {
            setTimeout(computer, 500);
        }
    });
});