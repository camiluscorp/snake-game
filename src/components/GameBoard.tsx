import { useId } from "react";

import {
  BOARD_SIZE,
  POINTS_PER_FOOD,
} from "../constants/game.constants";

import { FOOD_TYPES } from "../constants/food.constants";

import type { Position } from "../types/game.types";

import Snake from "./Snake";
import Food from "./Food";

interface GameBoardProps {
  snake: Position[];
  food: Position | null;
  score: number;
}

const CELL_SIZE = 24;
const SVG_SIZE = BOARD_SIZE * CELL_SIZE;

function GameBoard({
  snake,
  food,
  score,
}: GameBoardProps) {

  const patternId = useId();

  // Determinar el animal según la puntuación actual.
  const foodIndex =
    Math.floor(score / POINTS_PER_FOOD) %
    FOOD_TYPES.length;

  const foodType = FOOD_TYPES[foodIndex].type;

  return (
    <svg
      className="game-board-svg"
      viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
      role="img"
      aria-label="Tablero del juego Snake"
    >

      <defs>

        {/* Patrón de césped */}

        <pattern
          id={patternId}
          width={CELL_SIZE * 2}
          height={CELL_SIZE * 2}
          patternUnits="userSpaceOnUse"
        >
          <rect
            width={CELL_SIZE * 2}
            height={CELL_SIZE * 2}
            fill="#E7F0DF"
          />

          <rect
            width={CELL_SIZE}
            height={CELL_SIZE}
            fill="#F1F6EA"
          />

          <rect
            x={CELL_SIZE}
            y={CELL_SIZE}
            width={CELL_SIZE}
            height={CELL_SIZE}
            fill="#F1F6EA"
          />

        </pattern>

      </defs>

      {/* Fondo del escenario */}

      <rect
        width={SVG_SIZE}
        height={SVG_SIZE}
        fill={`url(#${patternId})`}
      />

      {/* Decoraciones de césped */}

      {Array.from({ length: 18 }, (_, index) => {

        const x =
          12 + ((index * 73) % (SVG_SIZE - 24));

        const y =
          12 + ((index * 113) % (SVG_SIZE - 24));

        return (
          <g
            key={index}
            transform={`translate(${x} ${y})`}
            opacity="0.55"
          >
            <path
              d="M 0 0 Q -4 -6 -7 -9
                 M 0 0 Q 0 -9 3 -13
                 M 0 0 Q 4 -5 8 -7"
              fill="none"
              stroke="#A1BF93"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Animal disponible para capturar */}

      {food && (
        <Food
          position={food}
          cellSize={CELL_SIZE}
          type={foodType}
        />
      )}

      {/* Serpiente animada */}

      <Snake
        snake={snake}
        cellSize={CELL_SIZE}
      />

    </svg>
  );
}

export default GameBoard;