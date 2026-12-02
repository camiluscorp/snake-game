import { useState } from "react";

import GameBoard from "./GameBoard";
import MobileControls from "./MobileControls";
import GameInstructions from "./GameInstructions";
import GameOverDialog from "./GameOverDialog";

import { useSnakeGame } from "../hooks/useSnakeGame";
import { useSwipe } from "../hooks/useSwipe";

import { getGameLevel } from "../utils/level.utils";

import { GAME_LEVELS } from "../constants/level.constants";
import { GAME_MODES } from "../constants/game-mode.constants";

import type { GameMode } from "../types/game.types";

// Propiedades del componente.

interface SnakeGameProps {
  mode: GameMode;
  onBackToMenu: () => void;
}

function SnakeGame({
  mode,
  onBackToMenu,
}: SnakeGameProps) {

  // ========================================
  // ESTADOS DEL JUEGO
  // ========================================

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
  } = useSnakeGame(mode);

  // Identificar el estado actual.

  const isNewGame =
    status === "idle" ||
    status === "gameover" ||
    status === "won";

  const isPaused = status === "paused";

  const isPlaying = status === "playing";

  // Obtener el nivel actual.

  const currentLevel = getGameLevel(speed);

  // Obtener la información de la modalidad.

  const currentMode = GAME_MODES.find(
    (item) => item.id === mode
  );

  // Determinar si se muestra el diálogo.

  const showGameOverDialog =
    (status === "gameover" || status === "won") &&
    !dialogDismissed;

  // Controles mediante gestos táctiles.

  const swipeHandlers = useSwipe(
    changeDirection,
    isPlaying
  );

  // ========================================
  // FUNCIONES DEL JUEGO
  // ========================================

  // Iniciar o reiniciar la partida.

  const handleStartGame = () => {

    setDialogDismissed(false);

    startGame();

  };

  // Cerrar el diálogo de resultados.

  const handleCloseDialog = () => {

    setDialogDismissed(true);

  };

  // Regresar al menú principal.

  const handleBackToMenu = () => {

    if (isPlaying || isPaused) {

      const confirmed = window.confirm(
        "¿Deseas regresar al menú principal? " +
        "Perderás el progreso de la partida actual."
      );

      if (!confirmed) {
        return;
      }

    }

    onBackToMenu();

  };

  // ========================================
  // INTERFAZ GRÁFICA
  // ========================================

  return (

    <main className="app">

      {/* CABECERA COMPACTA DEL JUEGO */}
      <header className="compact-game-header">
        <button
          type="button"
          className="menu-back-button"
          onClick={handleBackToMenu}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true">
            <path d="M19 12H5 M12 19L5 12L12 5" />
          </svg>
          <span>Menú principal</span>
        </button>

        <div className="compact-game-identity">
          <img className="compact-game-logo"
            src={`${import.meta.env.BASE_URL}snake.svg`} alt="" />
          <h1 className="compact-game-title">Snake.</h1>
          <span className="compact-game-divider" aria-hidden="true" />
          <p className="compact-game-subtitle">Un clásico, reinventado.</p>
        </div>

        <div className={`game-mode-badge ${mode === "classic"
          ? "game-mode-badge-classic" : "game-mode-badge-wrap"}`}>
          <span className="game-mode-badge-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {mode === "classic" ? (
                <>
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9H21 M3 15H21 M9 4V9 M15 9V15 M9 15V20" />
                </>
              ) : (
                <path d="M12 12C9 7 7 6 5 7C0 9 2 17 7 17C11 17 13 7 17 7C22 7 24 15 19 17C16 18 14 15 12 12Z" />
              )}
            </svg>
          </span>
          <span>{currentMode?.name ?? (mode === "classic" ? "Modo clásico" : "Modo libre")}</span>
        </div>
      </header>

      {/* ========================================
          PANEL DE PUNTUACIÓN Y NIVEL
      ======================================== */}

      <section className="game-info">

        {/* Puntuación actual */}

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

        {/* Indicador del nivel */}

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

          {/* Barra de progreso del nivel */}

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

          <span className="level-name">
            {currentLevel.name}
          </span>

        </div>

      </section>

      {/* ========================================
          INSTRUCCIONES DEL JUEGO
      ======================================== */}

      <GameInstructions/>

      {/* ========================================
          TABLERO DEL JUEGO
      ======================================== */}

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
          mode={mode}
        />

        {/* ========================================
            ESTADOS VISUALES DEL TABLERO
        ======================================== */}

        {!isPlaying && (

          <div className="game-overlay">

            {/* Estado inicial */}

            {status === "idle" && (

              <>

                <h2>
                  ¿Listo para jugar?
                </h2>

                <p>
                  Comienza una nueva partida.
                </p>

              </>

            )}

            {/* Fin de la partida */}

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

            {/* Partida pausada */}

            {status === "paused" && (

              <>

                <h2>
                  Una pequeña pausa
                </h2>

                <p>
                  Continúa cuando quieras.
                </p>

              </>

            )}

            {/* Partida ganada */}

            {status === "won" && (

              <>

                <h2>
                  ¡Lo has conseguido!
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
                  Has completado el tablero.
                </p>

              </>

            )}

          </div>

        )}

      </div>

      {/* ========================================
          BOTONES DE CONTROL
      ======================================== */}

      <section className="game-actions">

        {/* Iniciar o reiniciar */}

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

        {/* Pausar o continuar */}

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

      {/* ========================================
          CONTROLES PARA DISPOSITIVOS MÓVILES
      ======================================== */}

      <MobileControls
        onDirectionChange={changeDirection}
        disabled={!isPlaying}
      />

      {/* ========================================
          PIE DE PÁGINA
      ======================================== */}

      <footer className="game-footer">

        © {new Date().getFullYear()} Camilus Corp

        {" · "}

        Snake Game

      </footer>

      {/* ========================================
          DIÁLOGO DE RESULTADOS
      ======================================== */}

      <GameOverDialog
        open={showGameOverDialog}
        score={score}
        mode={mode}
        onRestart={handleStartGame}
        onClose={handleCloseDialog}
      />

    </main>

  );

}

export default SnakeGame;