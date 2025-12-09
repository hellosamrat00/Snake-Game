window.onload = init;
window.onresize = init;

function init() {
  const board = document.querySelector(".board");

  board.innerHTML = "";

  const blockHeight = 30;
  const blockWidth = 30;
  const documentScore = document.querySelector("#score");
  const documentHighScore = document.querySelector("#high-score");

  const cols = Math.floor(board.clientWidth / blockWidth);
  const rows = Math.floor(board.clientHeight / blockHeight);
  const blocks = [];
  const snake = [{ x: 1, y: 3 }];
  let score = 0;
  let highscore = 0;

  let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  // Loop through rows and columns
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${r}-${c}`] = block;
    }
  }

  function render() {
    // Draw food
    if (blocks[`${food.x}-${food.y}`]) {
      blocks[`${food.x}-${food.y}`].classList.add("food");
    }

    // Draw snake
    snake.forEach((block, index) => {
      const cell = blocks[`${block.x}-${block.y}`];
      if (!cell) return;
      if (index == 0) {
        cell.classList.add("head");
      } else {
        cell.classList.add("fill");
      }
    });
  }

  let intervalId = setInterval(() => {
    render();
  }, 300);

  function growSnake() {
    const tail = snake[snake.length - 1];
    snake.push({ x: tail.x, y: tail.y });
  }

  function gameOver() {
    snake.forEach((block) => {
      blocks[`${block.x}-${block.y}`].classList.remove("fill", "head");
    });

    blocks[`${food.x}-${food.y}`]?.classList.remove("food");
    snake.length = 0;
    snake.push({ x: 1, y: 3 });
    if (score > highscore) {
      highscore = score;
      documentHighScore.textContent = highscore;
    }
    score = 0;
    documentScore.textContent = score;
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows),
    };
  }
  addEventListener("keydown", (e) => {
    let head = null;
    if (e.key === "ArrowLeft") {
      head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (e.key === "ArrowRight") {
      head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (e.key === "ArrowDown") {
      head = { x: snake[0].x + 1, y: snake[0].y };
    } else if (e.key === "ArrowUp") {
      head = { x: snake[0].x - 1, y: snake[0].y };
    }
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      document.querySelector("#layover").classList.remove("hidden");
      gameOver();
      return;
    }
    if (head) {
      for (let i = 1; i < snake.length; i++) {
        const s = snake[i];
        if (s.x === head.x && s.y === head.y) {
          document.querySelector("#layover").classList.remove("hidden");
          gameOver();
          break;
        }
      }
    }
    if (head.x === food.x && head.y === food.y) {
      score++;
      blocks[`${food.x}-${food.y}`].classList.remove("food");
      documentScore.textContent = score;
      food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
      };
      growSnake();
    }

    snake.forEach((block, index) => {
      if (index == 0) {
        blocks[`${block.x}-${block.y}`].classList.remove("head");
      } else {
        blocks[`${block.x}-${block.y}`].classList.remove("fill");
      }
    });
    snake.unshift(head);
    snake.pop();
  });

  document.querySelector("#restart").addEventListener("click", () => {
    document.querySelector("#layover").classList.add("hidden");
  });
}
