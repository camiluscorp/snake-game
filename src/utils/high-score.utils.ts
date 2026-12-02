import {
  MAX_HIGH_SCORES,
  MIN_HIGH_SCORE,
  MAX_HIGH_SCORE,
  MIN_PLAYER_NAME_LENGTH,
  MAX_PLAYER_NAME_LENGTH,
} from "../constants/high-score.constants";

import { POINTS_PER_FOOD } from "../constants/game.constants";

import type {
  HighScore,
  HighScoreQualification,
} from "../types/high-score.types";

// ========================================
// VALIDAR NOMBRE DEL JUGADOR
// ========================================

export function isValidPlayerName(name: string): boolean {

  const normalizedName = name.trim();

  return (
    normalizedName.length >= MIN_PLAYER_NAME_LENGTH &&
    normalizedName.length <= MAX_PLAYER_NAME_LENGTH
  );

}

// ========================================
// VALIDAR PUNTUACIÓN
// ========================================

export function isValidHighScore(score: number): boolean {

  return (
    Number.isInteger(score) &&
    score >= MIN_HIGH_SCORE &&
    score <= MAX_HIGH_SCORE &&
    score % POINTS_PER_FOOD === 0
  );

}

// ========================================
// VALIDAR INGRESO AL RANKING
// ========================================

export function getHighScoreQualification(
  score: number,
  records: HighScore[]
): HighScoreQualification {

  const notQualified: HighScoreQualification = {
    qualifies: false,
    position: null,
    isNewRecord: false,
  };

  if (!isValidHighScore(score)) {
    return notQualified;
  }

  const sortedRecords = [...records]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_HIGH_SCORES);

  const betterOrEqualRecords = sortedRecords.filter(
    (record) => record.score >= score
  ).length;

  const position = betterOrEqualRecords + 1;

  if (position > MAX_HIGH_SCORES) {
    return notQualified;
  }

  return {
    qualifies: true,
    position,
    isNewRecord: position === 1,
  };

}

// ========================================
// FORMATEAR PUNTUACIÓN
// ========================================

export function formatHighScore(score: number): string {

  return String(score).padStart(4, "0");

}

// ========================================
// FORMATEAR FECHA
// ========================================

export function formatHighScoreDate(
  record: HighScore
): string {

  return new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "America/Guayaquil",
  }).format(record.createdAt.toDate());

}