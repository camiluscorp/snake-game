import { useId } from "react";

import BoardBoundary from "./BoardBoundary";

import {
  BOARD_SIZE,
  POINTS_PER_FOOD,
} from "../constants/game.constants";

import { FOOD_TYPES } from "../constants/food.constants";

import type {
  Position,
  GameMode,
} from "../types/game.types";

import Snake from "./Snake";
import Food from "./Food";

interface GameBoardProps {
  snake: Position[];
  food: Position | null;
  score: number;
  mode?: GameMode;
}

// ========================================
// DIMENSIONES DEL TABLERO
// ========================================

const CELL_SIZE = 24;
const SVG_SIZE = BOARD_SIZE * CELL_SIZE;

// Márgenes exteriores según la modalidad.

const WALL_PADDING = 32;
const PORTAL_PADDING = 24;

function GameBoard({
  snake,
  food,
  score,
  mode = "classic",
}: GameBoardProps) {

  const patternId = useId();
  const clipId = useId();

  // ========================================
  // MARGEN EXTERIOR SEGÚN LA MODALIDAD
  // ========================================

  const padding =
    mode === "classic"
      ? WALL_PADDING
      : PORTAL_PADDING;

  const viewBoxSize = SVG_SIZE + padding * 2;

  // ========================================
  // DETERMINAR EL SIGUIENTE ANIMAL
  // ========================================

  const foodIndex =
    Math.floor(score / POINTS_PER_FOOD) %
    FOOD_TYPES.length;

  const foodType = FOOD_TYPES[foodIndex].type;

  return (

    <svg
      className={`game-board-svg ${
        mode === "wrap"
          ? "game-board-wrap"
          : "game-board-classic"
      }`}
      viewBox={`${-padding} ${-padding} ${viewBoxSize} ${viewBoxSize}`}
      role="img"
      aria-label={
        mode === "classic"
          ? "Tablero Snake con pared de ladrillos"
          : "Tablero Snake sin límites"
      }
    >

      <defs>

        {/* Patrón del césped */}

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

        {/* Limitar los elementos gráficos
            al área interna del tablero */}

        <clipPath id={clipId}>

          <rect
            x={0}
            y={0}
            width={SVG_SIZE}
            height={SVG_SIZE}
          />

        </clipPath>

      </defs>

      {/* ========================================
          FONDO DEL TABLERO
      ======================================== */}

      <rect
        x={0}
        y={0}
        width={SVG_SIZE}
        height={SVG_SIZE}
        fill={`url(#${patternId})`}
      />

      {/* ========================================
          LÍMITES GRÁFICOS DEL TABLERO
      ======================================== */}

      <BoardBoundary
        mode={mode}
        boardSize={SVG_SIZE}
        cellSize={CELL_SIZE}
      />

      {/* ========================================
          ELEMENTOS DENTRO DEL TABLERO
      ======================================== */}

      <g clipPath={`url(#${clipId})`}>

        {/* Decoración del césped */}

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
                d="
                  M 0 0 Q -4 -6 -7 -9
                  M 0 0 Q 0 -9 3 -13
                  M 0 0 Q 4 -5 8 -7
                "
                fill="none"
                stroke="#A1BF93"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

            </g>

          );

        })}

        {/* Animal disponible */}

        {food && (

          <Food
            position={food}
            cellSize={CELL_SIZE}
            type={foodType}
          />

        )}

        {/* Serpiente */}

        <Snake
          snake={snake}
          cellSize={CELL_SIZE}
          mode={mode}
        />

      </g>

    </svg>

  );

}

export default GameBoard;