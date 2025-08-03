let boxes = document.querySelectorAll(".box");
let win = document.querySelector(".winmsg");
let msg = document.querySelector("#win");
let resetgame =document.querySelector("#reset");
let newgame = document.querySelector("#newbtn")

let turnO = true;
let count = 0;
let isComputer = false;

let mode ;

while (mode !=="1" && mode !== "2"){
     mode = prompt("Enter '1' for MAN VS MAN & Press '2' for MAN VS COMPUTER");
}

if (mode==="2"){
    isComputer = true;
}


const winpatterns= [
    [0,1,2], [3,4,5], [6,7,8], //row
    [0,3,6], [1,4,7], [2,5,8], //column
    [0,4,8], [2,4,6] //diagonal
];



const wingame = () => {
    for(let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== ""){
        if (pos1 === pos2 && pos1 === pos3){
            showwinner(pos1);
            return true;
            }
        }
    }
    return false;
};

let disable = () => {
    for(let box of boxes){
        box.disabled= true;    
    }
}

let showwinner =(winner) => {
    if(mode === "1"){
        msg.innerText = `Congratulations! Winner is ${winner}`;
    }
    else{
        if(winner === "⭕"){
            msg.innerText = `Congratulations! You win!`;
        }
        else{
            msg.innerText = `Computer wins the game!`;
        }
    }
    win.classList.remove("hide");
    disable()
};


let resetbtn = () =>{
    turnO = true;
    count=0;
    enable();
    win.classList.add("hide");
}

resetgame.addEventListener("click", resetbtn);

let enable = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

newgame.addEventListener("click", resetbtn);

let gamedraw = () => {
    msg.innerText = `The Game is Draw`;
    win.classList.remove("hide");
    disable();
};


let computer = () => {
    let emptyBoxes = Array.from(boxes).filter(box => box.innerText ==="");
    if (emptyBoxes.length > 0){
        let randomBox = emptyBoxes[Math.floor(Math.random()* emptyBoxes.length)];
        randomBox.innerText = "❌";
        randomBox.disabled = true;
        turnO =true;
        count++;

        let checkwin = wingame();
        if(count ===9 && !checkwin){
            gamedraw();
        }
    }
} 





boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
        if(turnO){
            box.innerText= "⭕";
            turnO = false;
        }
        else{
            box.innerText = "❌";
            turnO = true;
        }
        box.disabled=true;
        count++;


        let checkwin = wingame();
        

        if(count===9 && !checkwin){
            gamedraw();
        }

        if(turnO!=true && isComputer == true && count<9 && !checkwin){
            setTimeout(computer, 500);
        }
    })
});






