/**
 Connect4

 Connect4 is a game where two players take turns placing a token on columns that drop to the bottom.
 When a player forms 4 of his tokens in a line - horizontally, vertically,or diagonally - the player wins.

 [Visualization](https://i.ebayimg.com/images/g/DzMAAOSwSjxj6m0e/s-l1600.jpg)

 Implement Connect 4 with the class below.
 */

export const ROWS = 8;
export const COLS = 8;

export const PLAYER_ONE = 1;
export const PLAYER_TWO = 2;

export class Fourline {
  board; // [][]
  cols; // 8
  rows; // 8
  currentPlayer;
  winner; // -1 -> el juego sigue, 0 -> empate, 1-> gano 1, 2 -> gano 2
  gameOver; // boolean

  constructor() {
    this.cols = COLS;
    this.rows = ROWS;
    this.currentPlayer = PLAYER_ONE;
    this.winner = -1;
    this.gameOver = false;
    this.board = Array.from({ length: this.rows })
      .fill("")
      .map(() => Array.from({ length: this.cols }).fill(0));
  }

  play(col) {
    if (
      col < 0 ||
      col > this.cols ||
      (!Number(col) && col !== 0) ||
      this.gameOver
    ) {
      //Probar esto
      return false;
    }

    let targetRow = -1;
    for (let i = this.rows - 1; i >= 0; i--) {
      if (this.board[i][col] === 0) {
        this.board[i][col] = this.currentPlayer;
        targetRow = i;
        break;
      }
    }
    if (targetRow === -1) {
      return false;
    }
    if (this.checkWinner(targetRow, col)) {
      console.log("Juego terminado!");
      this.gameOver = true;
      this.winner = this.currentPlayer;
    } else if (this.isBoardFull()) {
      console.log("Juego empatado!");
      this.gameOver = true;
      this.winner = 0;
    } else {
      this.currentPlayer =
        this.currentPlayer === PLAYER_ONE ? PLAYER_TWO : PLAYER_ONE;
    }
  }

  isBoardFull() {
    return this.board[0].every((cell) => cell !== 0);
  }

  checkWinner(row, col) {
    if (row < 0 && row > this.rows - 1 && col < 0 && col > this.cols) {
      return false;
    }
    const token = this.board[row][col];
    if (token === 0) {
      return false;
    }

    const horizontalScore =
      this.countDirection(row, col, 1, 0, token) +
      this.countDirection(row, col, -1, 0, token) +
      1;
    if (horizontalScore >= 4) {
      return true;
    }

    const verticalScore =
      this.countDirection(row, col, 0, 1, token) +
      this.countDirection(row, col, 0, -1, token) +
      1;

    console.log("@@ verticalScore: ", verticalScore);
    if (verticalScore >= 4) {
      return true;
    }
    const diagonalGrowScore =
      this.countDirection(row, col, 1, -1, token) +
      this.countDirection(row, col, -1, 1, token) +
      1;

    if (diagonalGrowScore >= 4) {
      return true;
    }

    const diagonalDecrScore =
      this.countDirection(row, col, 1, 1, token) +
      this.countDirection(row, col, -1, -1, token) +
      1;

    if (diagonalDecrScore >= 4) {
      return true;
    }

    return false;
  }

  countDirection(startRow, startCol, deltaRow, deltaCol, token) {
    let count = 0;
    if (token === 0) {
      return count;
    }
    let currentRow = startRow + deltaRow;
    let currentCol = startCol + deltaCol;

    while (
      currentRow >= 0 &&
      currentRow < this.rows &&
      currentCol >= 0 &&
      currentCol < this.cols &&
      this.board[currentRow][currentCol] === token
    ) {
      count++;
      currentCol = currentCol + deltaCol;
      currentRow = currentRow + deltaRow;
    }
    return count;
  }

  print() {
    console.table(this.board);
    console.log("GAME OVER:", this.gameOver);
    console.log("GANADOR: ", this.winner);
  }
}
