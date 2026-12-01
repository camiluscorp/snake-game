import GameBoard from "./components/GameBoard";
import { useSnakeGame } from "./hooks/useSnakeGame";

import "./App.css";

function App() {
  const {
    snake,
    food,
    score,
    status,
    startGame,
    togglePause,
  } = useSnakeGame();

  return (
    <main className="app">
      <h1 className="game-title">SNAKE GAME</h1>

      <div className="score">
        Puntuación: {score}
      </div>

      <GameBoard snake={snake} food={food} />

      {status === "gameover" && (
        <h2 className="game-over">GAME OVER</h2>
      )}

      {status === "won" && (
        <h2>¡Has ganado!</h2>
      )}

      {status === "paused" && (
        <h2>Juego pausado</h2>
      )}

      <div className="game-actions">
        <button
          className="game-button"
          onClick={startGame}
        >
          {status === "idle" ? "Iniciar" : "Reiniciar"}
        </button>

        {(status === "playing" ||
          status === "paused") && (
          <button
            className="game-button"
            onClick={togglePause}
          >
            {status === "paused"
              ? "Continuar"
              : "Pausar"}
          </button>
        )}
      </div>

      <p className="instructions">
        Utiliza las flechas para moverte.
      </p>
    </main>
  );
}

export default App;