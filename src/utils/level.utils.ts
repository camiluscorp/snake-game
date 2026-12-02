import { GAME_LEVELS } from
  "../constants/level.constants";

import {
  INITIAL_SPEED,
  MIN_SPEED,
  SPEED_INCREMENT,
  POINTS_PER_FOOD,
} from "../constants/game.constants";

// ========================================
// OBTENER NIVEL POR INTERVALO
// ========================================

export function getGameLevel(interval: number) {

  return [...GAME_LEVELS]
    .reverse()
    .find((item) => interval <= item.interval)
    ?? GAME_LEVELS[0];

}

// ========================================
// OBTENER NIVEL POR PUNTUACIÓN
// ========================================

export function getGameLevelByScore(score: number) {

  const animalsCaptured =
    Math.floor(score / POINTS_PER_FOOD);

  const interval = Math.max(
    MIN_SPEED,
    INITIAL_SPEED -
      animalsCaptured * SPEED_INCREMENT
  );

  return getGameLevel(interval);

}