document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("grid");
  const scoreDisplay = document.getElementById("score");
  const width = 28;
  let score = 0;

  // 0 - pac-dot
  // 1 - wall
  // 2 - ghost lair
  // 3 - power pellete
  // 4 - empty

  const Layout = [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1,
    1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0,
    1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 3, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0,
    1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 2, 2, 1, 1,
    1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 2, 2, 2,
    2, 2, 2, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 0, 0, 0, 4, 1,
    2, 2, 2, 2, 2, 2, 1, 4, 0, 0, 0, 4, 4, 4, 4, 4, 4, 1, 1, 1, 1, 1, 1, 0, 1,
    1, 4, 1, 2, 2, 2, 2, 2, 2, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1,
    1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0,
    0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1,
    0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0,
    0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1,
  ];

  let squares = [];

  function createBoard() {
    for (let i = 0; i < Layout.length; i++) {
      const square = document.createElement("div");
      square.id = i;
      grid.appendChild(square);
      squares.push(square);

      if (Layout[i] === 0) {
        squares[i].classList.add("pac-dots");
      }
      if (Layout[i] === 1) {
        squares[i].classList.add("wall");
      }
      if (Layout[i] === 2) {
        squares[i].classList.add("ghost-lair");
      }
      if (Layout[i] === 3) {
        squares[i].classList.add("power-pellet");
      }
    }
  }
  createBoard();

  let pacmanCurrIndex = 490;
  squares[pacmanCurrIndex].classList.add("pac-man");

  function movePacman(e) {
    // console.log(e);
    squares[pacmanCurrIndex].classList.remove("pac-man");
    switch (e.key) {
      case "ArrowLeft":
        if (
          pacmanCurrIndex % width !== 0 &&
          !squares[pacmanCurrIndex - 1].classList.contains("wall") &&
          !squares[pacmanCurrIndex - 1].classList.contains("ghost-lair")
        ) {
          pacmanCurrIndex -= 1;
        }
        if (pacmanCurrIndex - 1 === 363) {
          pacmanCurrIndex = 391;
        }
        break;
      case "ArrowUp":
        if (
          pacmanCurrIndex - width >= 0 &&
          !squares[pacmanCurrIndex - width].classList.contains("wall") &&
          !squares[pacmanCurrIndex - width].classList.contains("ghost-lair")
        ) {
          pacmanCurrIndex -= width;
        }
        break;
      case "ArrowRight":
        if (
          pacmanCurrIndex % width < width - 1 &&
          !squares[pacmanCurrIndex + 1].classList.contains("wall") &&
          !squares[pacmanCurrIndex + 1].classList.contains("ghost-lair")
        ) {
          pacmanCurrIndex += 1;
        }
        if (pacmanCurrIndex + 1 === 392) {
          pacmanCurrIndex = 364;
        }
        break;
      case "ArrowDown":
        if (
          pacmanCurrIndex + width < width * width &&
          !squares[pacmanCurrIndex + width].classList.contains("wall") &&
          !squares[pacmanCurrIndex + width].classList.contains("ghost-lair")
        ) {
          pacmanCurrIndex += width;
        }
        break;
    }
    squares[pacmanCurrIndex].classList.add("pac-man");
    pacDotEaten();
    powerPeleteEaten();
    checkForGameOver();
    checkForWin();
  }
  document.addEventListener("keyup", movePacman);

  //   Pac dot
  function pacDotEaten() {
    if (squares[pacmanCurrIndex].classList.contains("pac-dots")) {
      score += 1;
      scoreDisplay.innerHTML = score;
      squares[pacmanCurrIndex].classList.remove("pac-dots");
    }
  }
  function powerPeleteEaten() {
    if (squares[pacmanCurrIndex].classList.contains("power-pellet")) {
      score += 10;
      scoreDisplay.innerHTML = score;
      ghosts.forEach((ghost) => (ghost.isScared = true));
      setTimeout(() => {
        ghosts.forEach((ghost) => (ghost.isScared = false));
      }, 10000);
      squares[pacmanCurrIndex].classList.remove("power-pellet");
    }
  }

  // Ghost constructor
  class Ghost {
    constructor(className, startIndex, speed) {
      this.className = className;
      this.startIndex = startIndex;
      this.currentIndex = startIndex;
      this.speed = speed;
      this.isScared = false;
      this.timerId = NaN;
    }
  }

  // All ghosts
  const ghosts = [
    new Ghost("blinky", 347, 250),
    new Ghost("inky", 352, 300),
    new Ghost("pinky", 403, 350),
    new Ghost("clyde", 408, 400),
  ];
  // console.log(ghosts);

  // Draw ghosts
  ghosts.forEach((ghost) => {
    squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
  });

  // move ghosts
  ghosts.forEach((ghost) => moveGhost(ghost));

  function moveGhost(ghost) {
    const directions = [1, -1, width, -width];
    let direction = directions[Math.floor(Math.random() * directions.length)];

    ghost.timerId = setInterval(() => {
      // if next sqaure is not a wall and not a ghost
      if (
        !squares[ghost.currentIndex + direction].classList.contains("ghost") &&
        !squares[ghost.currentIndex + direction].classList.contains("wall")
      ) {
        squares[ghost.currentIndex].classList.remove(
          "ghost",
          ghost.className,
          "scared-ghost",
        );
        ghost.currentIndex += direction;
        squares[ghost.currentIndex].classList.add("ghost", ghost.className);
      } else {
        direction = directions[Math.floor(Math.random() * directions.length)];
      }

      if (ghost.isScared) {
        squares[ghost.currentIndex].classList.add("scared-ghost");
      }

      // if ghost is scared and pacman is on it
      if (
        ghost.isScared &&
        squares[ghost.currentIndex].classList.contains("pac-man")
      ) {
        ghost.isScared = false;
        squares[ghost.currentIndex].classList.remove(
          "ghost",
          ghost.className,
          "scared-ghost",
        );
        ghost.currentIndex = ghost.startIndex;
        score += 100;
        scoreDisplay.innerHTML = score;
        squares[ghost.currentIndex].classList.add("ghost", ghost.className);
      }
      checkForGameOver();
    }, ghost.speed);
  }

  function checkForGameOver() {
    if (
      squares[pacmanCurrIndex].classList.contains("ghost") &&
      !squares[pacmanCurrIndex].classList.contains("scared-ghost")
    ) {
      ghosts.forEach((ghost) => clearInterval(ghost.timerId));
      document.removeEventListener("keyup", movePacman);
      setTimeout(() => alert("Game over"), 500);
    }
  }

  function checkForWin() {
    if (score >= 274) {
      ghosts.forEach((ghost) => clearInterval(ghost.timerId));
      document.removeEventListener("keyup", movePacman);
      setTimeout(() => alert("You have won"), 500);
    }
  }
});
