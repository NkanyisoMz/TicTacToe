# TicTacToe

A browser-based implementation of the classic **Tic Tac Toe** game, built with **HTML, CSS, and JavaScript** as part of [The Odin Project](https://www.theodinproject.com/) curriculum.

---

## 🚀 Features
- Two-player mode (Player X vs Player O)  
- Custom player names input before starting  
- Interactive 3×3 grid with clickable cells  
- Turn-based gameplay with visual updates  
- Prevents moves on already occupied cells  
- Declares **winner** or **tie** when game ends  
- Restart button to reset and play again  

---

## 🛠️ Built With
- **HTML5** → Structure of the game  
- **CSS3** → Styling, grid layout, and UI design  
- **JavaScript (ES6 Modules + Factory Functions + IIFE)**  
  - Gameboard stored as an array inside a module  
  - Player objects created with factory functions  
  - GameController module handles flow, turns, win/tie logic  
  - DisplayController module handles DOM rendering and UI updates  

---

## 🧠 What I Learned
- How to use **factory functions** and the **module pattern (IIFE)** in JavaScript  
- Separating game **logic** from **UI (DOM) manipulation**  
- Encapsulation of data and methods to avoid global variables  
- Implementing win condition checks (rows, columns, diagonals)  
- DOM event handling for interactive gameplay 