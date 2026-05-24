let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let scoreODisplay = document.querySelector("#score-o");
let scoreXDisplay = document.querySelector("#score-x");

let turnO = true; //playerO playerX
let scoreO = 0;
let scoreX = 0;

const winnerPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];

const updateScoreDisplay = () => {
  scoreODisplay.innerText = scoreO;
  scoreXDisplay.innerText = scoreX;
};

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

const handleBoxClick = (box) => {
  if(box.innerText !== "") return; // Prevent clicking already filled boxes
  
  if(turnO){
    box.innerText = "O";
    turnO = false;
  }else{
    box.innerText = "X"
    turnO = true;
  }
  box.disabled = true;
  checkWinner();
};

// Add both click and touch support
boxes.forEach((box) => {
  // Mouse/Click events
  box.addEventListener("click", () => {
    handleBoxClick(box);
  });
  
  // Touch events for mobile
  box.addEventListener("touchend", (e) => {
    e.preventDefault(); // Prevent default touch behavior
    handleBoxClick(box);
  });
});

const disableBoxes = () => {
  for(let box of boxes){
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for(let box of boxes){
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `🎉 Congratulations! ${winner} is the Winner! 🎉`;
  msgContainer.classList.remove("hide");
  disableBoxes();
  
  // Update score
  if(winner === "O") {
    scoreO++;
  } else {
    scoreX++;
  }
  updateScoreDisplay();
};

const checkWinner = () => {
  for(let pattern of winnerPatterns){
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
      if(pos1Val === pos2Val && pos2Val === pos3Val){
        showWinner(pos1Val);
        return;
      }
    }
  }
  
  // Check for draw
  let isBoardFull = Array.from(boxes).every(box => box.innerText !== "");
  if(isBoardFull) {
    msg.innerText = "It's a Draw! No winner this round.";
    msgContainer.classList.remove("hide");
    disableBoxes();
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

// Initialize score display
updateScoreDisplay();




