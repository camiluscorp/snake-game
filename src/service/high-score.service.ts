import {
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocsFromServer,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../config/firebase.config";

import { authenticatePlayer } from "./auth.service";

import {
  HIGH_SCORES_COLLECTION,
  MAX_HIGH_SCORES,
} from "../constants/high-score.constants";

import type { GameMode } from "../types/game.types";

import type {
  HighScore,
  CreateHighScoreRequest,
  SaveHighScoreResult,
} from "../types/high-score.types";

import {
  isValidPlayerName,
  isValidHighScore,
  getHighScoreQualification,
} from "../utils/high-score.utils";

// ========================================
// REFERENCIA A LA COLECCIÓN
// ========================================

const highScoresCollection = collection(
  db,
  HIGH_SCORES_COLLECTION
);

// ========================================
// OBTENER LOS 5 MEJORES RÉCORDS
// ========================================

export async function getHighScores(
  gameMode: GameMode
): Promise<HighScore[]> {

  const highScoresQuery = query(
    highScoresCollection,
    where("gameMode", "==", gameMode),
    orderBy("score", "desc"),
    orderBy("createdAt", "asc"),
    limit(MAX_HIGH_SCORES)
  );

  const snapshot = await getDocsFromServer(
    highScoresQuery
  );

  return snapshot.docs.map((document) => ({
    ...(document.data() as Omit<HighScore, "id">),
    id: document.id,
  }));

}

// ========================================
// REGISTRAR UN NUEVO RÉCORD
// ========================================

export async function saveHighScore(
  request: CreateHighScoreRequest
): Promise<SaveHighScoreResult> {

  const playerName = request.playerName.trim();

  // Validar nombre.

  if (!isValidPlayerName(playerName)) {

    return {
      saved: false,
      id: null,
      message: "El nombre debe tener entre 3 y 20 caracteres.",
    };

  }

  // Validar puntuación.

  if (!isValidHighScore(request.score)) {

    return {
      saved: false,
      id: null,
      message: "La puntuación ingresada no es válida.",
    };

  }

  // Validar modalidad.

  if (
    request.gameMode !== "classic" &&
    request.gameMode !== "wrap"
  ) {

    return {
      saved: false,
      id: null,
      message: "La modalidad del juego no es válida.",
    };

  }

  // Autenticar al jugador.

  const user = await authenticatePlayer();

  // Consultar nuevamente los récords actuales.

  const records = await getHighScores(
    request.gameMode
  );

  const qualification = getHighScoreQualification(
    request.score,
    records
  );

  // Verificar que todavía clasifique.

  if (!qualification.qualifies) {

    return {
      saved: false,
      id: null,
      message: "La puntuación ya no clasifica al Top 5.",
    };

  }

  // Registrar en Firebase.

  const documentReference = await addDoc(
    highScoresCollection,
    {
      playerName,
      gameMode: request.gameMode,
      score: request.score,
      userId: user.uid,
      createdAt: serverTimestamp(),
    }
  );

  return {
    saved: true,
    id: documentReference.id,
    message: "Récord registrado correctamente.",
  };

}