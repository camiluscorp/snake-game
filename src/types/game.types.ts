export interface Position {
  x: number;
  y: number;
}

export type Direction = Position;

export type GameStatus =
  | "idle"
  | "playing"
  | "paused"
  | "gameover"
  | "won";

// Modalidades disponibles.

export type GameMode =
  | "classic"
  | "wrap";

// Pantallas disponibles.

export type GameScreen =
  | "menu"
  | "game"
  | "high-scores";

// Definición de una modalidad.

export interface GameModeDefinition {
  id: GameMode;
  name: string;
  subtitle: string;
  description: string;
  hasWalls: boolean;
}