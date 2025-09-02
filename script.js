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