// Gameboard Module
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
  
    const getBoard = () => board;
  
    const setMark = (index, marker) => {
      if (board[index] === "") {
        board[index] = marker;
        return true;
      }
      return false; // spot already taken
    };
  
    const reset = () => {
      board = ["", "", "", "", "", "", "", "", ""];
    };
    return { getBoard, setMark, reset };
})();

// Player Factory
const Player = (name, marker) => {
    return { name, marker };
  };

  // Game Controller Module
const GameController = (() => {
    let players = [];
    let currentPlayer;
    let gameOver = false;
  
    const startGame = (playerOneName, playerTwoName) => {
      players = [Player(playerOneName, "X"), Player(playerTwoName, "O")];
      currentPlayer = players[0];
      Gameboard.reset();
      gameOver = false;
      console.log(`Game started! ${currentPlayer.name} goes first.`);
    };

    const switchTurn = () => {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
      };
    
      const getCurrentPlayer = () => currentPlayer;
    
      const playRound = (index) => {
        if (gameOver) {
          console.log("Game over. Please restart.");
          return;
        }

        if (Gameboard.setMark(index, currentPlayer.marker)) {
            console.log(`${currentPlayer.name} placed ${currentPlayer.marker} at ${index}`);
            printBoard();
            const result = checkWinner();
            if (result) {
              gameOver = true;
              console.log(result === "Tie" ? "It's a tie!" : `${result} wins!`);
            } else {
              switchTurn();
              console.log(`It's now ${currentPlayer.name}'s turn.`);
            }
          } else {
            console.log("That spot is already taken. Try again!");
          }
        };

        const checkWinner = () => {
            const board = Gameboard.getBoard();
            const winPatterns = [
              [0,1,2], [3,4,5], [6,7,8], // rows
              [0,3,6], [1,4,7], [2,5,8], // cols
              [0,4,8], [2,4,6]           // diagonals
            ];
        
            for (let [a,b,c] of winPatterns) {
              if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return currentPlayer.name;
              }
            }

            if (!board.includes("")) return "Tie";

    return null;
  };

  const printBoard = () => {
    const board = Gameboard.getBoard();
    console.log(`
      ${board[0] || "-"} | ${board[1] || "-"} | ${board[2] || "-"}
      ${board[3] || "-"} | ${board[4] || "-"} | ${board[5] || "-"}
      ${board[6] || "-"} | ${board[7] || "-"} | ${board[8] || "-"}
    `);
  };

  return { startGame, playRound, getCurrentPlayer };
})();

// Display Controller
const DisplayController = (() => {
    const boardElement = document.getElementById("board");
    const statusElement = document.getElementById("status");
    const startBtn = document.getElementById("startBtn");
    const restartBtn = document.getElementById("restartBtn");
  
    // Render board to DOM
    const render = () => {
      boardElement.innerHTML = "";
      Gameboard.getBoard().forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        cellElement.textContent = cell;
        cellElement.addEventListener("click", () => handleCellClick(index));
      boardElement.appendChild(cellElement);
    });
  };

  // Handle click
  const handleCellClick = (index) => {
    const player = GameController.getCurrentPlayer();
    GameController.playRound(index);
    render();
    updateStatus();
  };

  const updateStatus = () => {
    // Check winner
    const result = GameController.checkWinner();
    if (result === "Tie") {
      statusElement.textContent = "It's a tie!";
    } else if (result) {
      statusElement.textContent = `${result} wins!`;
    } else {
      statusElement.textContent = `${GameController.getCurrentPlayer().name}'s turn`;
    }
  };

  // Button listeners
  startBtn.addEventListener("click", () => {
    const player1 = document.getElementById("player1").value || "Player 1";
    const player2 = document.getElementById("player2").value || "Player 2";
    GameController.startGame(player1, player2);
    render();
    updateStatus();
  });

  restartBtn.addEventListener("click", () => {
    const player1 = document.getElementById("player1").value || "Player 1";
    const player2 = document.getElementById("player2").value || "Player 2";
    GameController.startGame(player1, player2);
    render();
    updateStatus();
  });

  return { render, updateStatus };
})();