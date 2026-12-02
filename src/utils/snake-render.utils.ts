import { BOARD_SIZE } from "../constants/game.constants";

import type {
  Position,
  GameMode,
} from "../types/game.types";

// Obtener la distancia real entre dos coordenadas.

export function getWrappedDelta(
  delta: number
): number {

  if (delta > BOARD_SIZE / 2) {
    return delta - BOARD_SIZE;
  }

  if (delta < -BOARD_SIZE / 2) {
    return delta + BOARD_SIZE;
  }

  return delta;

}

// Generar posiciones continuas para dibujar
// correctamente el cuerpo de la serpiente.

export function unwrapSnake(
  snake: Position[],
  mode: GameMode
): Position[] {

  if (mode === "classic" || snake.length === 0) {
    return snake;
  }

  const positions: Position[] = [
    { ...snake[0] },
  ];

  for (let index = 1; index < snake.length; index++) {

    const previous = snake[index - 1];

    const current = snake[index];

    const previousUnwrapped = positions[index - 1];

    const deltaX = getWrappedDelta(
      current.x - previous.x
    );

    const deltaY = getWrappedDelta(
      current.y - previous.y
    );

    positions.push({
      x: previousUnwrapped.x + deltaX,
      y: previousUnwrapped.y + deltaY,
    });

  }

  return positions;

}

// Obtener los desplazamientos necesarios para
// representar la serpiente dentro del tablero.

export function getRenderOffsets(
  positions: Position[],
  mode: GameMode
): Position[] {

  if (mode === "classic" || positions.length === 0) {
    return [{ x: 0, y: 0 }];
  }

  const minX = Math.min(
    ...positions.map((position) => position.x)
  );

  const maxX = Math.max(
    ...positions.map((position) => position.x)
  );

  const minY = Math.min(
    ...positions.map((position) => position.y)
  );

  const maxY = Math.max(
    ...positions.map((position) => position.y)
  );

  const offsets: Position[] = [];

  const startX = Math.ceil(
    (-1 - maxX) / BOARD_SIZE
  );

  const endX = Math.floor(
    (BOARD_SIZE - minX) / BOARD_SIZE
  );

  const startY = Math.ceil(
    (-1 - maxY) / BOARD_SIZE
  );

  const endY = Math.floor(
    (BOARD_SIZE - minY) / BOARD_SIZE
  );

  for (let y = startY; y <= endY; y++) {

    for (let x = startX; x <= endX; x++) {

      offsets.push({
        x: x * BOARD_SIZE,
        y: y * BOARD_SIZE,
      });

    }

  }

  return offsets;

}