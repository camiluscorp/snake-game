import { useEffect, useRef, useState } from "react";

import HighScoreForm from "./HighScoreForm";

import { useHighScores } from "../hooks/useHighScores";

import {
  getHighScoreQualification,
  isValidHighScore,
} from "../utils/high-score.utils";

import type { GameMode } from "../types/game.types";

import type {
  HighScoreQualification,
  HighScoreDialogStatus,
} from "../types/high-score.types";

interface HighScoreDialogProps {
  score: number;
  mode: GameMode;
  onContinue: () => void;
}

function HighScoreDialog({
  score,
  mode,
  onContinue,
}: HighScoreDialogProps) {

  // ========================================
  // ESTADOS DEL DIÁLOGO
  // ========================================

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [status, setStatus] =
    useState<HighScoreDialogStatus>("checking");

  const [qualification, setQualification] =
    useState<HighScoreQualification | null>(null);

  const [saving, setSaving] =
    useState(false);

  const { loadHighScores } = useHighScores();

  // ========================================
  // VERIFICAR CLASIFICACIÓN AL TOP 5
  // ========================================

  useEffect(() => {

    let active = true;

    async function check() {

      if (!isValidHighScore(score)) {

        if (active) {
          setStatus("not-qualified");
        }

        return;

      }

      try {

        const records = await loadHighScores(mode);

        if (!active) {
          return;
        }

        const result =
          getHighScoreQualification(score, records);

        setQualification(result);

        setStatus(
          result.qualifies
            ? "qualified"
            : "not-qualified"
        );

      } catch {

        if (active) {
          setStatus("error");
        }

      }

    }

    void check();

    return () => {
      active = false;
    };

  }, [score, mode, loadHighScores]);

  // ========================================
  // CONTINUAR SI NO CLASIFICA
  // ========================================

  useEffect(() => {

    if (status === "not-qualified") {
      onContinue();
    }

  }, [status, onContinue]);

  // ========================================
  // CONTROL DEL DIÁLOGO
  // ========================================

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (
      (status === "qualified" || status === "error")
      && !dialog.open
    ) {
      dialog.showModal();
    }

    return () => {

      if (dialog.open) {
        dialog.close();
      }

    };

  }, [status]);

  // ========================================
  // CONTINUAR SIN REGISTRAR
  // ========================================

  function handleContinue() {

    if (saving) {
      return;
    }

    onContinue();

  }

  // ========================================
  // RÉCORD GUARDADO CORRECTAMENTE
  // ========================================

  function handleSaved() {

    onContinue();

  }

  // ========================================
  // DIÁLOGO DE REGISTRO
  // ========================================

  return (
    <dialog
      ref={dialogRef}
      className="game-over-dialog record-dialog"
      aria-labelledby="record-dialog-title"
      onCancel={(event) => {

        event.preventDefault();

      }}
    >

      <div className="dialog-content">

        {/* Encabezado */}

        <header className="dialog-header">

          <div
            className="record-trophy"
            aria-hidden="true"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >

              <path d="M8 21h8" />

              <path d="M12 17v4" />

              <path d="M7 4h10v7a5 5 0 0 1-10 0Z" />

              <path d="M7 6H3v2a4 4 0 0 0 4 4" />

              <path d="M17 6h4v2a4 4 0 0 1-4 4" />

            </svg>

          </div>

          <h2 id="record-dialog-title">

            {status === "qualified"
              ? qualification?.isNewRecord
                ? "¡Nuevo récord!"
                : "¡Clasificaste al Top 5!"
              : "Salón de la fama"}

          </h2>

          <p>

            {status === "qualified"
              ? "¡Deja tu nombre entre los mejores jugadores!"
              : "Verificación de puntuaciones"}

          </p>

        </header>

        {/* Puntuación obtenida */}

        <section className="dialog-score">

          <span className="dialog-score-label">
            Puntuación final
          </span>

          <span className="dialog-score-value">

            {String(score).padStart(4, "0")}

          </span>

          {qualification?.qualifies && (

            <span className="dialog-score-label">

              Posición estimada: #
              {String(qualification.position).padStart(2, "0")}

            </span>

          )}

          <span className="dialog-score-label">

            {mode === "classic"
              ? "Modo clásico"
              : "Modo libre"}

          </span>

        </section>

        {/* Formulario de registro */}

        {status === "qualified" && (

          <>

            <HighScoreForm
              score={score}
              mode={mode}
              onSavingChange={setSaving}
              onSaved={handleSaved}
            />

            {/* Continuar directamente a estadísticas */}

            <button
              type="button"
              className="game-button button-neutral"
              disabled={saving}
              onClick={handleContinue}
            >

              Continuar sin registrar

            </button>

          </>

        )}

        {/* Error al consultar el ranking */}

        {status === "error" && (

          <>

            <div
              className="high-score-error"
              role="alert"
            >

              No fue posible verificar el ranking.

            </div>

            <button
              type="button"
              className="game-button button-neutral"
              onClick={handleContinue}
            >

              Continuar a las estadísticas

            </button>

          </>

        )}

        {/* Pie de página */}

        <footer className="dialog-footer">

          CAMILUS CORP · SNAKE GAME

        </footer>

      </div>

    </dialog>
  );

}

export default HighScoreDialog;