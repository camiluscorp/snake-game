import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { useHighScores } from "../hooks/useHighScores";

import {
  getHighScoreQualification,
  isValidPlayerName,
  isValidHighScore,
} from "../utils/high-score.utils";

import {
  MIN_PLAYER_NAME_LENGTH,
  MAX_PLAYER_NAME_LENGTH,
} from "../constants/high-score.constants";

import type { GameMode } from "../types/game.types";

import type {
  HighScoreQualification,
} from "../types/high-score.types";

interface HighScoreFormProps {
  score: number;
  mode: GameMode;
  onSavingChange?: (saving: boolean) => void;
}

function HighScoreForm({
  score,
  mode,
  onSavingChange,
}: HighScoreFormProps) {

  const [playerName, setPlayerName] = useState("");

  const [checking, setChecking] = useState(true);

  const [saved, setSaved] = useState(false);

  const [checkError, setCheckError] = useState(false);

  const [qualification, setQualification] =
    useState<HighScoreQualification | null>(null);

  const {
    saving,
    error,
    loadHighScores,
    registerHighScore,
    clearError,
  } = useHighScores();

  // ========================================
  // VERIFICAR CLASIFICACIÓN
  // ========================================

  useEffect(() => {

    let active = true;

    async function checkQualification() {

      if (!isValidHighScore(score)) {

        setChecking(false);

        return;

      }

      try {

        const records = await loadHighScores(mode);

        if (active) {

          setQualification(
            getHighScoreQualification(score, records)
          );

        }

      } catch {

        if (active) {
          setCheckError(true);
        }

      } finally {

        if (active) {
          setChecking(false);
        }

      }

    }

    void checkQualification();

    return () => {
      active = false;
    };

  }, [score, mode, loadHighScores]);

  // ========================================
  // GUARDAR RÉCORD
  // ========================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    if (
      saving ||
      saved ||
      !qualification?.qualifies ||
      !isValidPlayerName(playerName)
    ) {
      return;
    }

    onSavingChange?.(true);

    try {

      const result = await registerHighScore({
        playerName: playerName.trim(),
        gameMode: mode,
        score,
      });

      if (result.saved) {
        setSaved(true);
      }

    } finally {

      onSavingChange?.(false);

    }

  }

  // ========================================
  // ESTADO DE CARGA
  // ========================================

  if (checking) {

    return (
      <div className="high-score-status" role="status">
        <span className="high-score-spinner" />
        Verificando récords...
      </div>
    );

  }

  // ========================================
  // ERROR DE CONEXIÓN
  // ========================================

  if (checkError) {

    return (
      <div className="high-score-error" role="alert">
        No fue posible verificar el ranking.
      </div>
    );

  }

  // ========================================
  // RÉCORD GUARDADO
  // ========================================

  if (saved) {

    return (
      <section
        className="high-score-saved"
        role="status"
      >
        <span className="high-score-saved-icon">
          ✓
        </span>

        <strong>¡Récord registrado!</strong>

        <p>
          Tu puntuación se ha guardado correctamente.
        </p>
      </section>
    );

  }

  // No mostrar formulario si no clasifica.

  if (!qualification?.qualifies) {
    return null;
  }

  // ========================================
  // FORMULARIO
  // ========================================

  return (

    <form
      className="high-score-form"
      onSubmit={handleSubmit}
    >

      <div className="high-score-form-header">

        <div className="high-score-medal">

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

        <div className="high-score-form-heading">

          <h3>
            {qualification.isNewRecord
              ? "¡Nuevo récord!"
              : "¡Clasificaste al Top 5!"}
          </h3>

          <p>
            Posición estimada:{" "}
            {String(qualification.position).padStart(2, "0")}
          </p>

        </div>

      </div>

      <div className="high-score-field">

        <label htmlFor="high-score-player-name">
          Nombre del jugador
        </label>

        <input
          id="high-score-player-name"
          className="high-score-input"
          type="text"
          value={playerName}
          placeholder="Ingresa tu nombre"
          minLength={MIN_PLAYER_NAME_LENGTH}
          maxLength={MAX_PLAYER_NAME_LENGTH}
          autoComplete="nickname"
          disabled={saving}
          required
          onChange={(event) => {
            setPlayerName(event.target.value);
            clearError();
          }}
          onKeyDown={(event) => {
            event.stopPropagation();
          }}
        />

        <div className="high-score-field-info">

          <span>Entre 3 y 20 caracteres</span>

          <span>
            {playerName.length}/{MAX_PLAYER_NAME_LENGTH}
          </span>

        </div>

      </div>

      {error && (
        <div className="high-score-error" role="alert">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="game-button button-success"
        disabled={
          saving || !isValidPlayerName(playerName)
        }
      >

        {saving ? (
          <>
            <span className="high-score-spinner" />
            Guardando...
          </>
        ) : (
          <>
            <span className="button-icon">✓</span>
            Guardar récord
          </>
        )}

      </button>

    </form>

  );

}

export default HighScoreForm;