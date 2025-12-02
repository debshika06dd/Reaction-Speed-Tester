let startBtn = document.querySelector(".btn.btn-pulse");
let box = document.getElementById("squareBox");
let result = document.getElementById("result");

let startTime, endTime, timer;
let ready = false;

//Start button logic
startBtn.addEventListener("click", function(){
    result.textContent = "";
    box.textContent = "Wait for Green...";
    box.style.backgroundColor = "crimson";
    ready = false;

    //Random delay  between 2 to 5 seconds
    let delay = Math.floor(Math.random()*3000)+2000;

    timer = setTimeout(()=>{
        box.style.backgroundColor = "green";
        box.textContent = "Hover!";
        startTime = new Date().getTime();
        ready = true;
    }, delay);
});

//Mouseover event for reaction
box.addEventListener("mouseover", function(){
    if(ready){
        endTime = new Date().getTime();
        let reactionTime = endTime-startTime;
        result.textContent = `Your Reaction Time is: ${reactionTime} ms`;
        box.textContent = "Good Job!";
        ready = false;
        clearTimeout(timer);
    } else if(box.style.backgroundColor === "red"){
        result.textContent = "Too Early! Wait for Green!";
    }
});

//Reset box when mouse leaves
box.addEventListener("mouseout", function(){
    if(!ready){
        box.style.backgroundColor = "crimson";
        box.textContent = "Wait..."
    }
});
