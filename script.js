let score = 0;
let dinoAlive = true;
let scoreElement = document.getElementById("score");

// This runs every 100ms (10 times a second)
setInterval(() => {
    score++;
    scoreElement.innerText = "Score: " + score;
}, 100);

const dino = document.getElementById("dino");

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && dinoAlive) {
        if (!dino.classList.contains("animate-jump")) {
            dino.classList.add("animate-jump");
            setTimeout(() => {
                dino.classList.remove("animate-jump");
            }, 500);
        }
    }
});

function createCactus() {
    if (!dinoAlive) return;

    const cactus = document.createElement("div");
    cactus.classList.add("cactus");
    document.getElementById("game-container").appendChild(cactus);

    let cactusPos = 600; 

    let moveInterval = setInterval(() => {
        if (!dinoAlive) {
            clearInterval(moveInterval);
            return;
        }

        cactusPos -= 10;
        cactus.style.left = cactusPos + "px";

        // COLLISION LOGIC
        // We check if the cactus is hitting the Dino's legs
        let dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
        
        // If cactus is in the Dino's X-range (50px-90px) and Dino is too low
        if (cactusPos > 50 && cactusPos < 90 && dinoBottom < 40) {
            dinoAlive = false;
            alert("Game Over! Score: " + score);
            location.reload(); // Your favorite "EZ Trick"
        }

        if (cactusPos < -20) {
            clearInterval(moveInterval);
            cactus.remove();
        }
    }, 20);
}

function spawnLoop() {
    if (!dinoAlive) return; // Stop spawning if game over

    // 1. Create the cactus
    createCactus();

    // 2. Pick a random delay (between 700ms and 2000ms)
    let randomTime = Math.floor(Math.random() * (2000 - 700 + 1)) + 700;

    // 3. Wait that long, then run this function again
    setTimeout(spawnLoop, randomTime);
}

// Start the loop for the first time
spawnLoop();