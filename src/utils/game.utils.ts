import { BOARD_SIZE } from "../constants/game.constants";
import type { Position } from "../types/game.types";

export function generateFood(
  snake: Position[]
): Position | null {
  const availablePositions: Position[] = [];

  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const isOccupied = snake.some(
        (segment) => segment.x === x && segment.y === y
      );

      if (!isOccupied) {
        availablePositions.push({ x, y });
      }
    }
  }

  if (availablePositions.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(
    Math.random() * availablePositions.length
  );

  return availablePositions[randomIndex];
}

export function isSamePosition(
  first: Position,
  second: Position
): boolean {
  return first.x === second.x && first.y === second.y;
}

export function isWallCollision(
  position: Position
): boolean {
  return (
    position.x < 0 ||
    position.x >= BOARD_SIZE ||
    position.y < 0 ||
    position.y >= BOARD_SIZE
  );
}

export function isSelfCollision(
  position: Position,
  snake: Position[]
): boolean {
  return snake.some(
    (segment) => isSamePosition(segment, position)
  );
}