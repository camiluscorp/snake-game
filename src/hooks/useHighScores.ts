import {
  useState,
  useCallback,
  useRef,
} from "react";

import type { GameMode } from "../types/game.types";

import type {
  HighScore,
  CreateHighScoreRequest,
  SaveHighScoreResult,
} from "../types/high-score.types";

import {
  getHighScores,
  saveHighScore,
} from "../service/high-score.service";

// ========================================
// HOOK DE RÉCORDS
// ========================================

export function useHighScores() {

  const [records, setRecords] = useState<HighScore[]>([]);

  const [loading, setLoading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const savingRef = useRef(false);

  const requestIdRef = useRef(0);

  // ========================================
  // CONSULTAR RÉCORDS
  // ========================================

  const loadHighScores = useCallback(
    async (gameMode: GameMode): Promise<HighScore[]> => {

      const requestId = ++requestIdRef.current;

      setLoading(true);
      setError(null);
      setRecords([]);

      try {

        const result = await getHighScores(gameMode);

        if (requestId === requestIdRef.current) {
          setRecords(result);
        }

        return result;

      } catch (err) {

        console.error("Error al consultar récords:", err);

        if (requestId === requestIdRef.current) {

          setError(
            "No fue posible consultar los récords."
          );

        }

        throw err;

      } finally {

        if (requestId === requestIdRef.current) {
          setLoading(false);
        }

      }

    },
    []
  );

  // ========================================
  // REGISTRAR RÉCORD
  // ========================================

  const registerHighScore = useCallback(
    async (
      request: CreateHighScoreRequest
    ): Promise<SaveHighScoreResult> => {

      if (savingRef.current) {

        return {
          saved: false,
          id: null,
          message: "El récord se está registrando.",
        };

      }

      savingRef.current = true;

      setSaving(true);
      setError(null);

      try {

        const result = await saveHighScore(request);

        if (!result.saved) {
          setError(result.message);
        }

        return result;

      } catch (err) {

        console.error("Error al registrar récord:", err);

        const message =
          "No fue posible registrar el récord.";

        setError(message);

        return {
          saved: false,
          id: null,
          message,
        };

      } finally {

        savingRef.current = false;

        setSaving(false);

      }

    },
    []
  );

  // ========================================
  // LIMPIAR ERRORES
  // ========================================

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    records,
    loading,
    saving,
    error,
    loadHighScores,
    registerHighScore,
    clearError,
  };

}