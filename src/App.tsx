import { useState } from "react";
import "./App.css";
import { Fourline, PLAYER_ONE, PLAYER_TWO } from "./utils/FourLine.js";

function App() {
  const [game, _] = useState(() => new Fourline());
  const [turno, setTurno] = useState(1);

  game.print();

  const onClickHandler = (col: number) => {
    game.play(col);
    setTurno((prev) => prev + 1);
  };

  return (
    <main className="flex flex-col gap-8">
      <h1 className="text-red-500">Four in line</h1>
      {/* Datso del juego */}
      <h6>Turno numero: {turno}</h6>
      <h6>Juega jugador numero: {game.currentPlayer}</h6>

      {/* Cabecera de cols */}

      <div className="grid grid-cols-8 gap-2">
        {Array.from({ length: 8 }).map((_, rowIndex) => {
          return (
            <span className="text-black rounded-full bg-amber-200">
              {rowIndex}
            </span>
          );
        })}
      </div>

      {/* Tablero */}

      <div className="bg-blue-200 rounded-2xl p-8 grid grid-cols-8 gap-4">
        {Array.from({ length: 8 }).map((_, rowIndex) => {
          return Array.from({ length: 8 }).map((_, colIndex) => {
            return (
              <div
                onClick={() => onClickHandler(colIndex)}
                className={`rounded-full h-12 w-12 bg-blue-500
                  ${
                    game.board[rowIndex][colIndex] === PLAYER_ONE &&
                    "bg-red-500"
                  }
                  ${
                    game.board[rowIndex][colIndex] === PLAYER_TWO &&
                    "bg-green-500"
                  }
                  ${game.gameOver && "bg-gray-500"}
                  `}
              />
            );
          });
        })}
      </div>
    </main>
  );
}

export default App;
