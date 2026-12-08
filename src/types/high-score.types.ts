import type { Timestamp } from "firebase/firestore";

import type { GameMode } from "./game.types";

// ========================================
// RÉCORD ALMACENADO
// ========================================

export interface HighScore {
  id: string;
  playerName: string;
  gameMode: GameMode;
  score: number;
  userId: string;
  createdAt: Timestamp;
}

// ========================================
// SOLICITUD DE REGISTRO
// ========================================

export interface CreateHighScoreRequest {
  playerName: string;
  gameMode: GameMode;
  score: number;
}

// ========================================
// RESULTADO DE VALIDACIÓN
// ========================================

export interface HighScoreQualification {
  qualifies: boolean;
  position: number | null;
  isNewRecord: boolean;
}

// ========================================
// RESULTADO DEL REGISTRO
// ========================================

export interface SaveHighScoreResult {
  saved: boolean;
  id: string | null;
  message: string;
}


export type HighScoreDialogStatus =
  | "idle"
  | "checking"
  | "qualified"
  | "not-qualified"
  | "saved"
  | "skipped"
  | "error";