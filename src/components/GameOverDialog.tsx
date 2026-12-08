import { useEffect, useRef, useState } from "react";

import { getFoodStatistics } from
  "../utils/food.utils";

import type { GameMode } from
  "../types/game.types";

import Food from "./Food";

import HighScoreDialog from "./HighScoreDialog";
import { isValidHighScore } from "../utils/high-score.utils";

interface GameOverDialogProps {
  open: boolean;
  score: number;
  mode: GameMode;
  onRestart: () => void;
  onClose: () => void;
}

function GameOverStatistics({
  open,
  score,
  onRestart,
  onClose,
}: GameOverDialogProps) {

  const dialogRef =
    useRef<HTMLDialogElement>(null);


  const {
    totalAnimals,
    animals,
    lastAnimal,
  } = getFoodStatistics(score);

  // ========================================
  // CONTROL DEL DIÁLOGO
  // ========================================

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="game-over-dialog"
      aria-labelledby="game-over-title"
      onCancel={(event) => {

        event.preventDefault();

        onClose();

      }}
    >

      <div className="dialog-content">

        {/* Encabezado */}

        <header className="dialog-header">

          <div className="dialog-status-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 21V4" />
              <path d="M5 4h14l-3 5 3 5H5" />
            </svg>
          </div>

          <h2 id="game-over-title">
            Fin de la partida
          </h2>

          <p>
            ¡Cada partida es una nueva oportunidad!
          </p>

        </header>

        {/* Puntuación final */}

        <section className="dialog-score">

          <svg
            className="dialog-trophy"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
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

          <span className="dialog-score-label">
            Puntuación final
          </span>

          <span className="dialog-score-value">
            {String(score).padStart(4, "0")}
          </span>

          <span className="dialog-score-label">
            Puntos
          </span>

        </section>

        {/* Resumen de animales */}

        <section className="capture-summary">

          <div className="capture-total">

            <span className="capture-label">
              Animales capturados
            </span>

            <div className="capture-total-value">
              {String(totalAnimals).padStart(2, "0")}

              <span>en total</span>
            </div>

          </div>

          <div className="last-capture">

            <span className="capture-label">
              Última captura
            </span>

            {lastAnimal ? (
              <>
                <svg
                  className="last-capture-animal"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <Food
                    position={{ x: 0, y: 0 }}
                    cellSize={32}
                    type={lastAnimal.type}
                  />
                </svg>

                <span className="last-capture-name">
                  {lastAnimal.name}
                </span>
              </>
            ) : (
              <span className="last-capture-name">
                Ninguna
              </span>
            )}

          </div>

        </section>

        {/* Estadísticas por animal */}

        <section
          className="capture-grid"
          aria-label="Animales capturados por especie"
        >

          {animals.map((animal) => (

            <div
              key={animal.type}
              className={`
                capture-card
                ${animal.count === 0
                  ? "capture-card-empty"
                  : ""}
              `}
            >

              <svg
                className="capture-animal-icon"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <Food
                  position={{ x: 0, y: 0 }}
                  cellSize={32}
                  type={animal.type}
                />
              </svg>

              <div className="capture-details">

                <span className="capture-count">
                  {String(animal.count).padStart(2, "0")}
                </span>

                <span className="capture-name">
                  {animal.pluralName}
                </span>

              </div>

            </div>

          ))}

        </section>

        {/* Botones */}

        <div className="dialog-actions">

          <button
            type="button"
            className="game-button button-success"
            onClick={onRestart}
          >
            <span
              className="button-icon"
              aria-hidden="true"
            >
              ↻
            </span>

            Jugar de nuevo

          </button>

          <button
            type="button"
            className="game-button button-neutral"
            onClick={onClose}
          >
            Cerrar
          </button>

        </div>

        <footer className="dialog-footer">
          CAMILUS CORP · SNAKE GAME
        </footer>

      </div>

    </dialog>
  );
}

function GameOverFlow(props: GameOverDialogProps) {
  const [showStatistics, setShowStatistics] = useState(
    () => !isValidHighScore(props.score)
  );

  if (!showStatistics) {
    return <HighScoreDialog score={props.score} mode={props.mode}
      onContinue={() => setShowStatistics(true)} />;
  }

  return <GameOverStatistics {...props} />;
}

function GameOverDialog(props: GameOverDialogProps) {
  return props.open ? <GameOverFlow {...props} /> : null;
}

export default GameOverDialog;