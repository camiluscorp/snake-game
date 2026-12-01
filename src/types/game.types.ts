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