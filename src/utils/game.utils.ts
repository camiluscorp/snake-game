import { BOARD_SIZE } from "../constants/game.constants";

import type {
  Position,
} from "../types/game.types";

// Generar alimento en una posición disponible.

export function generateFood(
  snake: Position[]
): Position | null {

  const availablePositions: Position[] = [];

  for (let y = 0; y < BOARD_SIZE; y++) {

    for (let x = 0; x < BOARD_SIZE; x++) {

      const position: Position = { x, y };

      const isOccupied = snake.some(
        (segment) => isSamePosition(segment, position)
      );

      if (!isOccupied) {
        availablePositions.push(position);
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

// Comparar dos posiciones.

export function isSamePosition(
  first: Position,
  second: Position
): boolean {

  return (
    first.x === second.x &&
    first.y === second.y
  );

}

// Detectar una colisión contra las paredes.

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

// Detectar una colisión contra el propio cuerpo.

export function isSelfCollision(
  position: Position,
  snake: Position[]
): boolean {

  return snake.some(
    (segment) => isSamePosition(segment, position)
  );

}

// Recalcular la posición cuando la serpiente
// atraviesa los límites del tablero.

export function wrapPosition(
  position: Position
): Position {

  return {
    x: (
      (position.x % BOARD_SIZE) + BOARD_SIZE
    ) % BOARD_SIZE,

    y: (
      (position.y % BOARD_SIZE) + BOARD_SIZE
    ) % BOARD_SIZE,
  };

}