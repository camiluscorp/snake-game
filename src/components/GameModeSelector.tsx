import { useState } from "react";

import { GAME_MODES } from "../constants/game-mode.constants";

import type { GameMode } from "../types/game.types";

interface GameModeSelectorProps {
  onSelectMode: (mode: GameMode) => void;
  onShowHighScores: () => void;
}

function GameModeSelector({
  onSelectMode,
  onShowHighScores,
}: GameModeSelectorProps) {

  const [selectedMode, setSelectedMode] =
    useState<GameMode>("classic");

  return (
    <main className="app game-menu">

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

      {/* Imagen principal */}

      <div className="menu-hero">

        <img
          className="menu-snake-image"
          src={`${import.meta.env.BASE_URL}snake.svg`}
          alt="Snake Game"
        />

      </div>

      {/* Título del menú */}

      <div className="menu-heading">

        <h2>Selecciona tu modo de juego</h2>

        <p>Dos modalidades, un mismo desafío.</p>

      </div>

      {/* Modalidades disponibles */}

      <fieldset className="mode-options">

        <legend className="visually-hidden">
          Modalidad del juego
        </legend>

        {GAME_MODES.map((mode) => (

          <label
            key={mode.id}
            className={`mode-card ${
              selectedMode === mode.id
                ? "mode-card-selected"
                : ""
            }`}
          >

            <input
              type="radio"
              name="game-mode"
              value={mode.id}
              checked={selectedMode === mode.id}
              onChange={() => setSelectedMode(mode.id)}
              className="visually-hidden"
            />

            {/* Representación del tablero */}

            <div className="mode-icon">

              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
              >

                <rect
                  x="3"
                  y="3"
                  width="58"
                  height="58"
                  rx="8"
                  fill="#E7F0DF"
                  stroke="#8CA784"
                  strokeWidth="2.5"
                  strokeDasharray={
                    mode.hasWalls ? undefined : "5 4"
                  }
                />

                <path
                  d={
                    mode.hasWalls
                      ? "M17 46 V26 H43"
                      : "M44 46 V26 H60 M4 26 H16"
                  }
                  fill="none"
                  stroke="#476F51"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d={
                    mode.hasWalls
                      ? "M17 46 V26 H43"
                      : "M44 46 V26 H60 M4 26 H16"
                  }
                  fill="none"
                  stroke="#A9D59B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle
                  cx={mode.hasWalls ? 43 : 16}
                  cy="26"
                  r="5"
                  fill="#83B98B"
                />

                <circle
                  cx={mode.hasWalls ? 45 : 18}
                  cy="24"
                  r="1.5"
                  fill="#FFFFFF"
                />

                <circle
                  cx={mode.hasWalls ? 45 : 18}
                  cy="28"
                  r="1.5"
                  fill="#FFFFFF"
                />

              </svg>

            </div>

            {/* Información de la modalidad */}

            <div className="mode-details">

              <span className="mode-subtitle">
                {mode.subtitle}
              </span>

              <span className="mode-name">
                {mode.name}
              </span>

              <p className="mode-description">
                {mode.description}
              </p>

            </div>

            {/* Indicador de selección */}

            <span
              className="mode-radio"
              aria-hidden="true"
            >
              {selectedMode === mode.id ? "✓" : ""}
            </span>

          </label>

        ))}

      </fieldset>

      {/* Botón para continuar */}

      <button
        type="button"
        className="game-button button-success menu-start-button"
        onClick={() => onSelectMode(selectedMode)}
      >

        <span aria-hidden="true">▶</span>

        Continuar al juego

      </button>

      {/* ========================================
          ACCESO AL SALÓN DE LA FAMA
      ======================================== */}

      <button
        type="button"
        className="high-scores-menu-button"
        onClick={onShowHighScores}
      >

        {/* Icono del trofeo */}

        <div className="high-scores-menu-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 21h8" />
            <path d="M12 17v4" />
            <path d="M7 4h10v7a5 5 0 0 1-10 0Z" />
            <path d="M7 6H3v2a4 4 0 0 0 4 4" />
            <path d="M17 6h4v2a4 4 0 0 1-4 4" />
          </svg>

        </div>

        {/* Información del ranking */}

        <div className="high-scores-menu-content">

          <span className="high-scores-menu-title">
            Salón de la fama
          </span>

          <span className="high-scores-menu-description">
            Descubre a los mejores jugadores
          </span>

        </div>

        {/* Flecha de navegación */}

        <svg
          className="high-scores-menu-arrow"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>

      </button>

      {/* Pie de página */}

      <footer className="game-footer">
        © {new Date().getFullYear()} Camilus Corp
        {" · "}
        Snake Game
      </footer>

    </main>
  );

}

export default GameModeSelector;