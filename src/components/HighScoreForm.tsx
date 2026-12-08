import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useHighScores } from "../hooks/useHighScores";
import { isValidPlayerName } from "../utils/high-score.utils";
import { MIN_PLAYER_NAME_LENGTH, MAX_PLAYER_NAME_LENGTH } from "../constants/high-score.constants";
import type { GameMode } from "../types/game.types";

interface HighScoreFormProps {
  score: number;
  mode: GameMode;
  onSavingChange: (saving: boolean) => void;
  onSaved: () => void;
}

function HighScoreForm({ score, mode, onSavingChange, onSaved }: HighScoreFormProps) {
  const [playerName, setPlayerName] = useState("");
  const { saving, error, registerHighScore, clearError } = useHighScores();
  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !isValidPlayerName(playerName)) return;
    submitting.current = true;
    onSavingChange(true);
    try {
      const result = await registerHighScore({ playerName: playerName.trim(), gameMode: mode, score });
      if (result.saved) onSaved();
    } finally {
      submitting.current = false;
      onSavingChange(false);
    }
  }

  return (
    <form className="high-score-form" onSubmit={handleSubmit}>
      <div className="high-score-field">
        <label htmlFor="high-score-player-name">Nombre del jugador</label>
        <input id="high-score-player-name" className="high-score-input" type="text"
          value={playerName} placeholder="Escribe tu nombre..." autoComplete="nickname"
          minLength={MIN_PLAYER_NAME_LENGTH} maxLength={MAX_PLAYER_NAME_LENGTH}
          disabled={saving} required
          onChange={(event) => { setPlayerName(event.target.value); clearError(); }}
          onKeyDown={(event) => event.stopPropagation()} />
        <div className="high-score-field-info">
          <span>Entre {MIN_PLAYER_NAME_LENGTH} y {MAX_PLAYER_NAME_LENGTH} caracteres</span>
          <span>{playerName.length}/{MAX_PLAYER_NAME_LENGTH}</span>
        </div>
      </div>
      {error && <div className="high-score-error" role="alert">{error}</div>}
      <button type="submit" className="game-button button-success" disabled={saving || !isValidPlayerName(playerName)}>
        {saving ? <><span className="high-score-spinner" /> Guardando...</> : "✓ Guardar mi récord"}
      </button>
    </form>
  );
}

export default HighScoreForm;
