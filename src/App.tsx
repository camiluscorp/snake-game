import { useState } from "react";

import GameBoard from "./components/GameBoard";
import MobileControls from "./components/MobileControls";
import GameInstructions from "./components/GameInstructions";
import GameOverDialog from "./components/GameOverDialog";

import { useSnakeGame } from "./hooks/useSnakeGame";
import { useSwipe } from "./hooks/useSwipe";

import { getGameLevel } from "./utils/level.utils";
import { GAME_LEVELS } from "./constants/level.constants";

import "./App.css";

function App() {

  // Estado del diálogo de resultados.

  const [dialogDismissed, setDialogDismissed] =
    useState(false);

  const {
    snake,
    food,
    score,
    status,
    speed,
    startGame,
    togglePause,
    changeDirection,
  } = useSnakeGame();

  const isNewGame =
    status === "idle" ||
    status === "gameover" ||
    status === "won";

  const isPaused = status === "paused";
  const isPlaying = status === "playing";

  // Obtener el nivel actual del juego.

  const currentLevel = getGameLevel(speed);

  // Mostrar el diálogo cuando perdemos la partida.

  const showGameOverDialog =
    status === "gameover" && !dialogDismissed;

  // Eventos táctiles del tablero.

  const swipeHandlers = useSwipe(
    changeDirection,
    isPlaying
  );

  // Iniciar o reiniciar la partida.

  const handleStartGame = () => {
    setDialogDismissed(false);
    startGame();
  };

  // Cerrar el diálogo de resultados.

  const handleCloseDialog = () => {
    setDialogDismissed(true);
  };

  return (
    <main className="app">

      {/* Encabezado */}

      <header className="game-header">

        <p className="game-brand">
          Camilus Corp
        </p>

        <h1 className="game-title">
          Snake.
        </h1>

        <p className="game-subtitle">
          Un clásico, reinventado.
        </p>

      </header>

      {/* Panel de puntuación y nivel */}

      <section className="game-info">

        <div className="score-content">

          <div className="score-icon">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M7 4h10v7a5 5 0 0 1-10 0z" />
              <path d="M7 6H4v2a4 4 0 0 0 4 4" />
              <path d="M17 6h3v2a4 4 0 0 1-4 4" />
            </svg>

          </div>

          <div className="score-details">

            <span className="score-label">
              Puntuación actual
            </span>

            <div className="score-number">

              <span
                key={score}
                className="score-value"
              >
                {String(score).padStart(4, "0")}
              </span>

              <span className="score-unit">
                PTS
              </span>

            </div>

          </div>

        </div>

        {/* Indicador de nivel */}

        <div className="level-content">

          <span className="level-label">
            Nivel
          </span>

          <span
            key={currentLevel.level}
            className="level-value"
          >
            {String(currentLevel.level).padStart(2, "0")}
          </span>

          {/* Indicador gráfico de progreso */}

          <div
            className="level-progress"
            role="progressbar"
            aria-label="Nivel de dificultad"
            aria-valuemin={1}
            aria-valuemax={GAME_LEVELS.length}
            aria-valuenow={currentLevel.level}
            aria-valuetext={currentLevel.name}
          >

            {GAME_LEVELS.map((item) => (

              <span
                key={item.level}
                className={`level-bar ${
                  item.level <= currentLevel.level
                    ? "level-bar-active"
                    : ""
                }`}
              />

            ))}

          </div>

          {/* Nombre del nivel actual */}

          <span className="level-name">
            {currentLevel.name}
          </span>

        </div>

      </section>

      {/* Instrucciones del juego */}

      <GameInstructions />

      {/* Tablero con eventos táctiles */}

      <div
        className={`board-container ${
          isPlaying ? "board-playing" : ""
        }`}
        {...swipeHandlers}
      >

        <GameBoard
          snake={snake}
          food={food}
          score={score}
        />

        {/* Estados del juego */}

        {!isPlaying && (
          <div className="game-overlay">

            {status === "idle" && (
              <>
                <h2>¿Listo para jugar?</h2>

                <p>
                  Comienza una nueva partida.
                </p>
              </>
            )}

            {status === "gameover" && (
              <>
                <h2 className="game-over">
                  Fin de la partida
                </h2>

                <div className="final-score">

                  <span className="final-score-label">
                    Puntuación final
                  </span>

                  <span className="final-score-value">
                    {String(score).padStart(4, "0")}
                  </span>

                </div>

                <p>
                  ¡Inténtalo una vez más!
                </p>
              </>
            )}

            {status === "paused" && (
              <>
                <h2>Una pequeña pausa</h2>

                <p>
                  Continúa cuando quieras.
                </p>
              </>
            )}

            {status === "won" && (
              <>
                <h2>¡Lo has conseguido!</h2>

                <div className="final-score">

                  <span className="final-score-label">
                    Puntuación final
                  </span>

                  <span className="final-score-value">
                    {String(score).padStart(4, "0")}
                  </span>

                </div>

                <p>
                  Has completado el tablero.
                </p>
              </>
            )}

          </div>
        )}

      </div>

      {/* Botones principales */}

      <section className="game-actions">

        <button
          type="button"
          className={`game-button ${
            isNewGame
              ? "button-success"
              : "button-danger"
          }`}
          onClick={handleStartGame}
        >
          <span
            className="button-icon"
            aria-hidden="true"
          >
            {isNewGame ? "▶" : "↻"}
          </span>

          {status === "idle"
            ? "Iniciar"
            : isNewGame
              ? "Jugar de nuevo"
              : "Reiniciar"}

        </button>

        <button
          type="button"
          className={`game-button ${
            isPaused
              ? "button-success"
              : "button-warning"
          }`}
          onClick={togglePause}
          disabled={!isPlaying && !isPaused}
        >
          <span
            className="button-icon"
            aria-hidden="true"
          >
            {isPaused ? "▶" : "Ⅱ"}
          </span>

          {isPaused
            ? "Continuar"
            : "Pausar"}

        </button>

      </section>

      {/* Controles para dispositivos móviles */}

      <MobileControls
        onDirectionChange={changeDirection}
        disabled={!isPlaying}
      />

      {/* Pie de página */}

      <footer className="game-footer">
        © {new Date().getFullYear()} Camilus Corp
        {" · "}Snake Game
      </footer>

      {/* Diálogo de resultados de la partida */}

      <GameOverDialog
        open={showGameOverDialog}
        score={score}
        onRestart={handleStartGame}
        onClose={handleCloseDialog}
      />

    </main>
  );
}

export default App;