import {
  useEffect,
  useState,
  useCallback,
} from "react";

import { useHighScores } from
  "../hooks/useHighScores";

import {
  formatHighScore,
  formatHighScoreDate,
} from "../utils/high-score.utils";

import { getGameLevelByScore } from
  "../utils/level.utils";

import { POINTS_PER_FOOD } from
  "../constants/game.constants";

import { MAX_HIGH_SCORES } from
  "../constants/high-score.constants";

import type { GameMode } from
  "../types/game.types";

// ========================================
// PROPIEDADES
// ========================================

interface HighScoresProps {
  onBackToMenu: () => void;
}

// ========================================
// COMPONENTE DE RÉCORDS
// ========================================

function HighScores({
  onBackToMenu,
}: HighScoresProps) {

  const [mode, setMode] =
    useState<GameMode>("classic");

  const {
    records,
    loading,
    error,
    loadHighScores,
  } = useHighScores();

  // ========================================
  // CONSULTAR RÉCORDS
  // ========================================

  const refreshRecords = useCallback(() => {

    void loadHighScores(mode).catch(() => {
      // El hook controla el mensaje de error.
    });

  }, [mode, loadHighScores]);

  useEffect(() => {

    refreshRecords();

  }, [refreshRecords]);

  // ========================================
  // INTERFAZ GRÁFICA
  // ========================================

  return (

    <main className="app high-scores-app">

      {/* Cabecera */}

      <header className="ranking-header">

        <button
          type="button"
          className="menu-back-button"
          onClick={onBackToMenu}
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5 M12 19L5 12L12 5" />
          </svg>

          <span>Menú principal</span>

        </button>

        <div className="ranking-brand">

          <img
            src={`${import.meta.env.BASE_URL}snake.svg`}
            alt=""
          />

          <span>Snake.</span>

        </div>

      </header>

      {/* Título */}

      <section className="ranking-heading">

        <div className="ranking-trophy">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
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

        <h1>Salón de la fama</h1>

        <p>
          Los mejores jugadores de Snake Game
        </p>

      </section>

      {/* Selector de modalidad */}

      <section
        className="ranking-mode-selector"
        aria-label="Modalidad del ranking"
      >

        <button
          type="button"
          className={`ranking-mode-button ${
            mode === "classic"
              ? "ranking-mode-active"
              : ""
          }`}
          aria-pressed={mode === "classic"}
          onClick={() => setMode("classic")}
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="4"
              width="18"
              height="16"
              rx="2"
            />

            <path d="M3 9H21 M3 15H21 M9 4V9 M15 9V15 M9 15V20" />
          </svg>

          Modo clásico

        </button>

        <button
          type="button"
          className={`ranking-mode-button ${
            mode === "wrap"
              ? "ranking-mode-active"
              : ""
          }`}
          aria-pressed={mode === "wrap"}
          onClick={() => setMode("wrap")}
        >

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 12C9 7 7 6 5 7C0 9 2 17 7 17C11 17 13 7 17 7C22 7 24 15 19 17C16 18 14 15 12 12Z" />
          </svg>

          Modo libre

        </button>

      </section>

      {/* Encabezado del ranking */}

      <div className="ranking-list-header">

        <span>
          TOP {MAX_HIGH_SCORES} JUGADORES
        </span>

        <button
          type="button"
          className="ranking-refresh-button"
          onClick={refreshRecords}
          disabled={loading}
          aria-label="Actualizar récords"
          title="Actualizar récords"
        >

          <svg
            className={loading
              ? "ranking-refresh-spinning"
              : ""}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 7v5h-5" />
            <path d="M4 17v-5h5" />
            <path d="M6 8a7 7 0 0 1 12-2l2 6" />
            <path d="M18 16a7 7 0 0 1-12 2l-2-6" />
          </svg>

        </button>

      </div>

      {/* Estado de carga */}

      {loading && (

        <div
          className="ranking-state"
          role="status"
        >

          <span className="high-score-spinner" />

          <h3>Consultando récords...</h3>

          <p>
            Obteniendo las mejores puntuaciones.
          </p>

        </div>

      )}

      {/* Estado de error */}

      {!loading && error && (

        <div
          className="ranking-state"
          role="alert"
        >

          <span className="ranking-state-icon">
            !
          </span>

          <h3>No pudimos cargar los récords</h3>

          <p>{error}</p>

          <button
            type="button"
            className="game-button button-neutral"
            onClick={refreshRecords}
          >
            Volver a intentar
          </button>

        </div>

      )}

      {/* Ranking vacío */}

      {!loading &&
        !error &&
        records.length === 0 && (

          <div className="ranking-state">

            <span
              className="ranking-state-icon"
              aria-hidden="true"
            >
              ☆
            </span>

            <h3>Aún no existen récords</h3>

            <p>
              ¡Sé el primer jugador en formar
              parte del salón de la fama!
            </p>

          </div>

        )}

      {/* Listado de récords */}

      {!loading &&
        !error &&
        records.length > 0 && (

          <section
            className="ranking-list"
            aria-label="Mejores puntuaciones"
          >

            {records.map((record, index) => {

              const position = index + 1;

              const level =
                getGameLevelByScore(record.score);

              const animalsCaptured =
                Math.floor(
                  record.score / POINTS_PER_FOOD
                );

              return (

                <article
                  key={record.id}
                  className={`ranking-card ${
                    position <= 3
                      ? `ranking-position-${position}`
                      : ""
                  }`}
                >

                  {/* Posición */}

                  <div
                    className="ranking-position"
                    aria-label={`Posición ${position}`}
                  >

                    {position === 1 ? (

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M8 21h8 M12 17v4" />
                        <path d="M7 4h10v7a5 5 0 0 1-10 0Z" />
                        <path d="M7 6H3v2a4 4 0 0 0 4 4" />
                        <path d="M17 6h4v2a4 4 0 0 1-4 4" />
                      </svg>

                    ) : position <= 3 ? (

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="15" r="5" />
                        <path d="M8 11L4 3h5l3 7" />
                        <path d="M16 11l4-8h-5l-3 7" />
                      </svg>

                    ) : (

                      <span>
                        {String(position).padStart(2, "0")}
                      </span>

                    )}

                  </div>

                  {/* Información del jugador */}

                  <div className="ranking-player">

                    <span className="ranking-player-name">
                      {record.playerName}
                    </span>

                    <span className="ranking-player-date">
                      {formatHighScoreDate(record)}
                    </span>

                    <span className="ranking-player-animals">
                      {animalsCaptured}{" "}
                      {animalsCaptured === 1
                        ? "animal capturado"
                        : "animales capturados"}
                    </span>

                  </div>

                  {/* Puntuación */}

                  <div className="ranking-score">

                    <div className="ranking-score-number">

                      <span className="ranking-score-value">
                        {formatHighScore(record.score)}
                      </span>

                      <span className="ranking-score-unit">
                        PTS
                      </span>

                    </div>

                    <span className="ranking-score-level">
                      Nivel {String(level.level).padStart(2, "0")}
                    </span>

                  </div>

                </article>

              );

            })}

          </section>

        )}

      {/* Mensaje informativo */}

      <div className="ranking-information">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5 M12 7h.01" />
        </svg>

        <p>
          Supera las mejores puntuaciones y
          consigue un lugar en el salón de la fama.
        </p>

      </div>

      {/* Pie de página */}

      <footer className="game-footer">

        © {new Date().getFullYear()} Camilus Corp

        {" · "}

        Snake Game

      </footer>

    </main>

  );

}

export default HighScores;