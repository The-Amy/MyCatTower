const game = document.getElementById("game"); 
const world = document.getElementById("world"); 
const tower = document.getElementById("tower"); 
const background = document.getElementById("background"); 
const menu = document.getElementById("menu"); 

const cats = ["cat1", "cat2", "cat3", "cat4"]; 

const places = [ 
{ name: "Bab Diwan", height: 10 }, 
{ name: "Eiffel Tower", height: 330 }, 
{ name: "Burj Khalifa", height: 828 }, 
{ name: "Mount Everest", height: 8849 }, 
{ name: "Space", height: 100000 } 
]; 

let score, lives, height, floorNumber, lastX; 
let cat, catX, catY, speed, fallSpeed; 
let state = "menu"; 
let moveTimer;

function startGame() { 
    score = 0; 
    lives = 9; 
    height = 0; 
    floorNumber = 0; 
    tower.innerHTML = "";
    world.style.transition = "bottom 0.5s"; 
    background.style.transition = "bottom 0.5s"; 
    world.style.bottom = "0px"; 
    background.style.bottom = "0px"; 
    menu.style.display = "none"; 
    stopTimers(); 
    moveTimer = setInterval(moveCat, 16); 

    updateText(); 
    newCat(); 
} 

function stopTimers() { 
    clearInterval(moveTimer); 
}

function camera() { 
    return Math.max(0, floorNumber * 190 + 85 - game.clientHeight * 0.28); 
} 

function newCat() { 
    cat = document.createElement("img"); 
    cat.src = "images/" + cats[floorNumber % cats.length] + ".png"; 
    cat.alt = "cat"; 
    cat.className = "cat"; 
    catX = 0; 
    catY = camera() + game.clientHeight - 450; 
    speed = Math.min(3.5 + floorNumber * 0.1, 8); 
    fallSpeed = 0; 
    placeCat(); 
    tower.appendChild(cat); 
    state = "swing"; 
}

function placeCat() { 
    cat.style.left = catX + "px"; 
    cat.style.bottom = catY + "px"; 
}

function moveCat() { 
    if (state == "swing") { 
        catX = catX + speed; 
        // change direction at the sides 
        if (catX > world.clientWidth - 190 || catX < 0) { 
            speed = -speed; 
        } 
        placeCat(); 
    } 
    if (state == "fall") { 
        fallSpeed = fallSpeed + 0.8; 
        catY = catY - fallSpeed; 
        /* 85 = the top of the floor
           190 = the height of one cat */
        let stop = 85 + floorNumber * 190; 
        if (catY <= stop) { 
            catY = stop; 
            placeCat(); 
            checkLanding(); 
        } else { 
            placeCat(); 
        } 
    } 
}

function checkLanding() { 
    state = "wait"; 
    // the first cat is compared with the middle of the floor 
    let target = lastX; 
    let allowed = 70; 
    if (floorNumber == 0) { 
        target = world.clientWidth / 2 - 70; 
        allowed = 160; 
    }
    if (Math.abs(catX - target) > allowed) { 
        lives--; 
        cat.remove(); 
    } else { 
        score++; 
        lastX = catX; 
        floorNumber++; 
        addHeight(); 
        world.style.bottom = -camera() + "px"; 
        background.style.bottom = -(floorNumber / 55) * background.clientHeight + "px"; 
    } 
    updateText(); 
    if (lives == 0) { 
        endGame("Game Over"); 
    } else if (height >= 100000) { 
        endGame("You Win!"); 
    } else { 
        setTimeout(newCat, 500); 
    } 
}
function addHeight() { 
    if (height < 1000) { 
    height = height + 40; 
    } else if (height < 12000) { 
        height = height + 550; 
    } else { 
        height = height + 4000; 
    } 
} 

function updateText() { 
    document.getElementById("score").textContent = score; 
    document.getElementById("height").textContent = height + " m"; 
    document.getElementById("lives").textContent = lives; 
    // find the next place 
    let goal = "You are in space"; 
    for (let i = places.length - 1; i >= 0; i--) { 
        if (places[i].height > height) { 
            goal = "Next: " + places[i].name; 
        } 
    } 
    document.getElementById("goal").textContent = goal; 
}

function endGame(text) { 
    state = "over"; 
    stopTimers(); 
    // tower tour: slide down slowly to show the whole tower 
    world.style.transition = "bottom 4s"; 
    background.style.transition = "bottom 4s"; 
    world.style.bottom = "0px"; 
    background.style.bottom = "0px"; 
    // show the end screen after the tour 
    setTimeout(function () { 
        const title = document.getElementById("title"); 
        const endText = document.getElementById("endText"); 
        if (text == "Game Over") { 
            title.src = "images/game over.png"; 
            title.alt = "Game Over"; 
            title.style.display = "block"; 
            endText.textContent = "";
        } else if (text == "You win!")  {
            
            title.src = "images/you won.png"; 
            title.alt = "You Win";
        } else { 
            title.style.display = "none"; 
            endText.textContent = text; 
        } 
        menu.style.display = "flex"; 
    }, 4500); 
    // 4500 is the delay in milliseconds, so 4.5 seconds.
}
function dropCat() { 
    if (state == "swing") { 
        state = "fall"; 
    } 
} 

document.getElementById("start").addEventListener("click", startGame); 
game.addEventListener("mousedown", dropCat); 
document.addEventListener("keydown", function (event) { 
    if (event.code == "Space") { 
        event.preventDefault(); 
        dropCat(); 
    } 
});