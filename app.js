let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newGameBtn = document.querySelector("#new-btn");
let congratsModal = document.querySelector("#congrats-modal");
let winnerText = document.querySelector("#winner-text");
let playAgainBtn = document.querySelector("#play-again-btn");

let turno = true; // playerX = true, playerO = false

// audio for winning
let afterwin = new Audio("./afterwin.mp3");
afterwin.preload = "auto";
afterwin.volume = 0.8;
// keep playing until user stops
afterwin.loop = true;

let afterdraw = new Audio("./afterdraw.mp3");
afterdraw.preload = "auto";
afterdraw.volume = 0.8;
// keep playing until user stops
afterdraw.loop = true;

// separate sounds for X and O
let soundX = new Audio("./forx.wav");
let soundO = new Audio("./foro.wav");
soundX.preload = "auto";
soundO.preload = "auto";
soundX.volume = 0.8;
soundO.volume = 0.8;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return;

        if (turno) {
            box.innerText = "X";
            // play X sound
            try {
                soundX.currentTime = 0;
                soundX.play().catch(() => {});
            } catch (e) {}
            turno = false;
        } else {
            box.innerText = "O";
            // play O sound
            try {
                soundO.currentTime = 0;
                soundO.play().catch(() => {});
            } catch (e) {}
            turno = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner:", pos1val);
                displayWinner(pos1val);
                disableAllBoxes();
                return;
            }
        }
    }

    const isDraw = Array.from(boxes).every(b => b.innerText !== "");
    if (isDraw) {
        try {
            afterdraw.currentTime = 0;
            afterdraw.play().catch(() => {});
        } catch (e) {}

        // show draw message WITHOUT animation
        if (winnerText) winnerText.innerText = `Game is Draw`;
        if (congratsModal) congratsModal.classList.remove("hide");
        disableAllBoxes();
    }
};

const displayWinner = (winner) => {
    disableAllBoxes();

    try {
        afterwin.currentTime = 0;
        afterwin.play().catch(() => {});
    } catch (e) {}

    setTimeout(() => {
        if (winnerText) winnerText.innerText = `🏆 Player ${winner} has won! 🏆`;
        if (congratsModal) congratsModal.classList.remove("hide");
    }, 500);
};

const disableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const resetGame = () => {
    turno = true;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    if (msgContainer) {
        msgContainer.classList.add("hide");
    }
    if (congratsModal) congratsModal.classList.add("hide");
    
    // stop all audio when Play Again / Reset clicked
    try {
        afterwin.pause();
        afterwin.currentTime = 0;
        afterdraw.pause();
        afterdraw.currentTime = 0;
    } catch (e) {}
};

if (resetbtn) resetbtn.addEventListener("click", resetGame);
if (playAgainBtn) playAgainBtn.addEventListener("click", resetGame);
if (newGameBtn) newGameBtn.addEventListener("click", resetGame);
